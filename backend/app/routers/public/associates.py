from fastapi import APIRouter, Depends, HTTPException, Request
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.db import get_db
from app.models import Associate
from app.schemas.public import AssociateSignupRequest
from app.services.references import generate_unique_reference
from app.security.turnstile import verify_turnstile_token

router = APIRouter(prefix="/associates", tags=["public-associates"])


@router.post("")
async def signup_associate(
    req: AssociateSignupRequest,
    request: Request,
    db: AsyncSession = Depends(get_db),
):
    ip = request.client.host if request.client else None
    if not await verify_turnstile_token(req.turnstile_token or "", ip):
        raise HTTPException(status_code=400, detail="Security verification failed")

    # Check phone
    stmt = select(Associate).where(Associate.phone == req.phone, Associate.deleted_at.is_(None))
    res = await db.execute(stmt)
    existing = res.scalar_one_or_none()
    if existing:
        return {
            "code": existing.code,
            "message": "Existing associate registration found.",
        }

    code = await generate_unique_reference(db, Associate, Associate.code, prefix="SNA-", digits=6)
    assoc = Associate(
        code=code,
        role=req.role,
        name=req.name,
        phone=req.phone,
        email=req.email,
        city=req.city,
        background=req.background,
        status="pending",
    )
    db.add(assoc)
    await db.commit()

    return {
        "code": code,
        "message": "Associate registration received. Welcome to ShopNex network!",
    }
