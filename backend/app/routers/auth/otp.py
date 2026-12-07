import hashlib
import random
from datetime import datetime, timezone, timedelta
from fastapi import APIRouter, Depends, HTTPException, Response, Request, status
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.db import get_db
from app.models import Rider, Associate, OtpCode, Session
from app.schemas.auth import OtpRequest, OtpVerify
from app.security.session import (
    generate_session_token,
    hash_token,
    generate_csrf_token,
    set_session_cookie,
    clear_session_cookie,
)
from app.services.sms import get_sms_provider
from app.config import settings

router = APIRouter(prefix="/auth/otp", tags=["auth-otp"])


@router.post("/request")
async def request_otp(
    req: OtpRequest,
    request: Request,
    db: AsyncSession = Depends(get_db),
):
    if settings.OTP_TEST_MODE and not settings.OTP_TEST_CODE:
        raise HTTPException(status_code=503, detail="OTP test mode is enabled but OTP_TEST_CODE is not configured.")

    # Lookup rider or associate
    r_stmt = select(Rider).where(Rider.phone == req.phone, Rider.deleted_at.is_(None))
    r_res = await db.execute(r_stmt)
    rider = r_res.scalar_one_or_none()

    a_stmt = select(Associate).where(Associate.phone == req.phone, Associate.deleted_at.is_(None))
    a_res = await db.execute(a_stmt)
    associate = a_res.scalar_one_or_none()

    # If neither exists, for security return success anyway (does not leak existing numbers)
    if not rider and not associate:
        return {"success": True, "message": "If this number is registered, an OTP has been sent."}

    # If rider is disabled, check
    if rider and not rider.is_active:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Your account is disabled. Please contact ShopNex.",
        )

    code = settings.OTP_TEST_CODE if settings.OTP_TEST_MODE else f"{random.randint(100000, 999999)}"
    code_hash = hashlib.sha256(code.encode()).hexdigest()

    otp_record = OtpCode(
        phone=req.phone,
        code_hash=code_hash,
        purpose=req.purpose,
        expires_at=datetime.now(timezone.utc) + timedelta(minutes=5),
        ip=request.client.host if request.client else None,
    )
    db.add(otp_record)
    await db.commit()

    if not settings.OTP_TEST_MODE:
        sms_prov = get_sms_provider()
        await sms_prov.send_otp(req.phone, code)

    return {
        "success": True,
        "message": "OTP sent successfully. Valid for 5 minutes.",
    }


@router.post("/verify")
async def verify_otp(
    req: OtpVerify,
    response: Response,
    request: Request,
    db: AsyncSession = Depends(get_db),
):
    is_valid = settings.OTP_TEST_MODE and req.code == settings.OTP_TEST_CODE
    if not is_valid:
        now = datetime.now(timezone.utc)
        target_hash = hashlib.sha256(req.code.encode()).hexdigest()
        stmt = (
            select(OtpCode)
            .where(
                OtpCode.phone == req.phone,
                OtpCode.code_hash == target_hash,
                OtpCode.consumed_at.is_(None),
                OtpCode.expires_at > now,
            )
            .order_by(OtpCode.created_at.desc())
        )
        res = await db.execute(stmt)
        record = res.scalar_one_or_none()
        if record:
            record.consumed_at = now
            await db.commit()
            is_valid = True

    if not is_valid:
        raise HTTPException(status_code=400, detail="Invalid or expired OTP.")

    # Determine user type
    subject_type = "rider"
    subject_id = None
    user_data = None

    r_stmt = select(Rider).where(Rider.phone == req.phone, Rider.deleted_at.is_(None))
    r_res = await db.execute(r_stmt)
    rider = r_res.scalar_one_or_none()

    if rider:
        if not rider.is_active:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Your account is disabled. Please contact ShopNex.",
            )
        subject_type = "rider"
        subject_id = rider.id
        user_data = {
            "id": rider.id,
            "name": rider.name,
            "phone": rider.phone,
            "vehicle": rider.vehicle,
        }
    else:
        a_stmt = select(Associate).where(Associate.phone == req.phone, Associate.deleted_at.is_(None))
        a_res = await db.execute(a_stmt)
        associate = a_res.scalar_one_or_none()
        if associate:
            subject_type = "associate"
            subject_id = associate.id
            user_data = {
                "id": associate.id,
                "name": associate.name,
                "code": associate.code,
                "role": associate.role,
            }
        else:
            raise HTTPException(status_code=404, detail="User account not found.")

    # Create server session
    token = generate_session_token()
    thash = hash_token(token)
    csrf = generate_csrf_token()

    session_row = Session(
        subject_type=subject_type,
        subject_id=subject_id,
        token_hash=thash,
        csrf_token=csrf,
        ip=request.client.host if request.client else None,
        user_agent=request.headers.get("user-agent"),
        expires_at=datetime.now(timezone.utc) + timedelta(days=7),
    )
    db.add(session_row)
    await db.commit()

    set_session_cookie(response, token, max_age_seconds=7 * 86400)

    return {
        "success": True,
        "type": subject_type,
        "user": user_data,
        "token": token,
    }


@router.post("/logout")
async def logout(
    response: Response,
    request: Request,
    db: AsyncSession = Depends(get_db),
):
    clear_session_cookie(response)
    return {"success": True, "message": "Logged out successfully."}
