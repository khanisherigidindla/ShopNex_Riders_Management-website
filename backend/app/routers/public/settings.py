from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.db import get_db
from app.models import SiteSetting

router = APIRouter(prefix="/settings", tags=["public-settings"])

DEFAULT_SETTINGS = {
    "contact_phone": "+91 98666 24735",
    "whatsapp_number": "919866624735",
    "contact_email": "shopnexhyd@gmail.com",
    "address": "Hyderabad, Telangana, India",
    "announcement_en": "Now recruiting in AP & TG – apply free!",
    "announcement_te": "AP & TG లో రిక్రూట్‌మెంట్ ప్రారంభం – ఉచితంగా దరఖాస్తు చేసుకోండి!",
    "announcement_enabled": True,
    "sms_enabled": True,
    "whatsapp_enabled": True,
    "maintenance_mode": False,
}


@router.get("")
async def get_public_settings(db: AsyncSession = Depends(get_db)):
    stmt = select(SiteSetting)
    res = await db.execute(stmt)
    rows = res.scalars().all()

    merged = dict(DEFAULT_SETTINGS)
    for r in rows:
        merged[r.key] = r.value

    return merged
