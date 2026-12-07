from datetime import datetime, timezone, timedelta
from fastapi import APIRouter, Depends, HTTPException, Response, Request, status
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.db import get_db
from app.models import Admin, Session, AdminSetupToken
from app.schemas.auth import AdminLoginRequest, Admin2faRequest, AdminSetupRequest
from app.security.password import verify_password, hash_password
from app.security.totp import verify_totp_code, verify_and_consume_backup_code
from app.security.session import (
    generate_session_token,
    hash_token,
    generate_csrf_token,
    set_session_cookie,
    clear_session_cookie,
)
from app.security.deps import require_superadmin
from app.services.audit import record_audit
from app.config import settings

router = APIRouter(prefix="/admin/auth", tags=["auth-admin"])


@router.post("/login")
async def admin_login(
    req: AdminLoginRequest,
    response: Response,
    request: Request,
    db: AsyncSession = Depends(get_db),
):
    stmt = select(Admin).where(Admin.email == req.email.lower().strip())
    res = await db.execute(stmt)
    admin = res.scalar_one_or_none()

    if not admin or not admin.is_active:
        raise HTTPException(status_code=401, detail="Invalid admin credentials.")

    now = datetime.now(timezone.utc)
    if admin.locked_until and admin.locked_until > now:
        raise HTTPException(status_code=429, detail="Account locked due to failed attempts. Try again later.")

    if not verify_password(req.password, admin.password_hash):
        admin.failed_attempts += 1
        if admin.failed_attempts >= settings.ADMIN_MAX_FAILED_ATTEMPTS:
            admin.locked_until = now + timedelta(minutes=settings.ADMIN_LOCKOUT_MINUTES)
        await db.commit()
        raise HTTPException(status_code=401, detail="Invalid admin credentials.")

    # Reset failed attempts
    admin.failed_attempts = 0
    admin.locked_until = None
    admin.last_login_at = now
    await db.commit()

    # Create Super Admin session
    token = generate_session_token()
    thash = hash_token(token)
    csrf = generate_csrf_token()

    sess = Session(
        subject_type="admin",
        subject_id=admin.id,
        token_hash=thash,
        csrf_token=csrf,
        ip=request.client.host if request.client else None,
        user_agent=request.headers.get("user-agent"),
        expires_at=now + timedelta(hours=settings.ADMIN_SESSION_HOURS),
    )
    db.add(sess)
    await db.commit()

    set_session_cookie(response, token, max_age_seconds=settings.ADMIN_SESSION_HOURS * 3600)

    await record_audit(
        db=db,
        action="SUPER_ADMIN_LOGIN",
        entity="admin",
        entity_id=admin.id,
        admin_id=admin.id,
        admin_name=admin.name,
        ip=request.client.host if request.client else None,
    )

    return {
        "success": True,
        "token": token,
        "admin": {
            "id": admin.id,
            "name": admin.name,
            "email": admin.email,
            "totp_enabled": admin.totp_enabled,
        },
    }


@router.get("/me")
async def get_current_admin(admin: Admin = Depends(require_superadmin)):
    return {
        "id": admin.id,
        "name": admin.name,
        "email": admin.email,
        "totp_enabled": admin.totp_enabled,
        "is_active": admin.is_active,
        "created_at": admin.created_at.isoformat() if admin.created_at else None,
    }


@router.post("/logout")
async def admin_logout(
    response: Response,
    request: Request,
    db: AsyncSession = Depends(get_db),
):
    clear_session_cookie(response)
    return {"success": True, "message": "Signed out from Super Admin console."}
