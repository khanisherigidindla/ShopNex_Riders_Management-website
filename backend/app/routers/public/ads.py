from typing import Optional, List
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.db import get_db
from app.models import Ad

router = APIRouter(prefix="/ads", tags=["public-ads"])


@router.get("")
async def get_active_ads(
    page: Optional[str] = Query(None),
    db: AsyncSession = Depends(get_db),
):
    stmt = select(Ad).where(Ad.is_active.is_(True)).order_by(Ad.priority.desc())
    res = await db.execute(stmt)
    ads = res.scalars().all()

    # Filter for target page if provided
    result = []
    for ad in ads:
        pages = ad.pages or ["*"]
        if "*" in pages or (page and page in pages):
            result.append({
                "id": ad.id,
                "title_en": ad.title_en,
                "title_te": ad.title_te,
                "image_url": ad.image_url,
                "link_url": ad.link_url,
                "partner": ad.partner,
                "slots": ad.slots or [],
                "priority": ad.priority,
            })
    return result


@router.post("/{id}/impression")
async def record_impression(id: str, db: AsyncSession = Depends(get_db)):
    stmt = select(Ad).where(Ad.id == id)
    res = await db.execute(stmt)
    ad = res.scalar_one_or_none()
    if ad:
        ad.impressions += 1
        await db.commit()
    return {"success": True}


@router.post("/{id}/click")
async def record_click(id: str, db: AsyncSession = Depends(get_db)):
    stmt = select(Ad).where(Ad.id == id)
    res = await db.execute(stmt)
    ad = res.scalar_one_or_none()
    if ad:
        ad.clicks += 1
        await db.commit()
    return {"success": True}
