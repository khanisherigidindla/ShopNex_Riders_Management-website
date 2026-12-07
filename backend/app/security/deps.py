from datetime import datetime, timezone
from typing import Optional
from fastapi import Request, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.db import get_db
from app.models import Session, Admin, Rider, Associate
from app.security.session import SESSION_COOKIE_NAME, hash_token
from app.config import settings


async def get_current_session(
    request: Request,
    db: AsyncSession = Depends(get_db),
) -> Optional[Session]:
    token = request.cookies.get(SESSION_COOKIE_NAME)
    if not token:
        # Fallback to Authorization header Bearer token
        auth_header = request.headers.get("Authorization")
        if auth_header and auth_header.startswith("Bearer "):
            token = auth_header[7:].strip()

    if not token:
        return None

    thash = hash_token(token)
    stmt = select(Session).where(
        Session.token_hash == thash,
        Session.revoked_at.is_(None),
    )
    res = await db.execute(stmt)
    sess = res.scalar_one_or_none()

    if not sess:
        return None

    now = datetime.now(timezone.utc)
    if sess.expires_at < now:
        sess.revoked_at = now
        await db.commit()
        return None

    # Update last_seen_at
    sess.last_seen_at = now
    await db.commit()
    return sess


async def require_session(
    session: Optional[Session] = Depends(get_current_session),
) -> Session:
    if not session:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Authentication required",
        )
    return session


async def require_superadmin(
    session: Session = Depends(require_session),
    db: AsyncSession = Depends(get_db),
) -> Admin:
    if session.subject_type != "admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Access restricted to Super Admin",
        )

    stmt = select(Admin).where(Admin.id == session.subject_id)
    res = await db.execute(stmt)
    admin = res.scalar_one_or_none()

    if not admin or not admin.is_active:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Super Admin account is inactive or deleted",
        )

    # In production, ensure TOTP was completed (flag can be checked or demo mode)
    return admin


async def require_rider(
    session: Session = Depends(require_session),
    db: AsyncSession = Depends(get_db),
) -> Rider:
    if session.subject_type != "rider":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Access restricted to riders",
        )

    stmt = select(Rider).where(Rider.id == session.subject_id, Rider.deleted_at.is_(None))
    res = await db.execute(stmt)
    rider = res.scalar_one_or_none()

    if not rider:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Rider profile not found",
        )

    if not rider.is_active:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Your account is disabled. Please contact ShopNex.",
        )

    return rider


async def require_associate(
    session: Session = Depends(require_session),
    db: AsyncSession = Depends(get_db),
) -> Associate:
    if session.subject_type != "associate":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Access restricted to associates",
        )

    stmt = select(Associate).where(Associate.id == session.subject_id, Associate.deleted_at.is_(None))
    res = await db.execute(stmt)
    associate = res.scalar_one_or_none()

    if not associate:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Associate profile not found",
        )

    if not associate.is_active:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Associate account is disabled. Please contact ShopNex.",
        )

    return associate
