from fastapi import APIRouter, Depends, HTTPException, Request
from sqlalchemy.ext.asyncio import AsyncSession
from app.db import get_db
from app.models import AreaWaitlist
from app.schemas.public import WaitlistRequest
from app.security.turnstile import verify_turnstile_token

router = APIRouter(prefix="/waitlist", tags=["public-waitlist"])


@router.post("")
async def join_waitlist(
    req: WaitlistRequest,
    request: Request,
    db: AsyncSession = Depends(get_db),
):
    ip = request.client.host if request.client else None
    if not await verify_turnstile_token(req.turnstile_token or "", ip):
        raise HTTPException(status_code=400, detail="Security verification failed")

    item = AreaWaitlist(
        location_id=req.location_id,
        phone=req.phone,
    )
    db.add(item)
    await db.commit()
    return {"success": True, "message": "Added to waitlist."}
