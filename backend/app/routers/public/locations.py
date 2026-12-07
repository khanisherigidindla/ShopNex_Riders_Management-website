from typing import List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func
from app.db import get_db
from app.models import Location, Application

router = APIRouter(prefix="/locations", tags=["public-locations"])


@router.get("")
async def get_locations(db: AsyncSession = Depends(get_db)):
    stmt = (
        select(Location)
        .where(Location.deleted_at.is_(None))
        .order_by(Location.sort_order.asc(), Location.created_at.asc())
    )
    res = await db.execute(stmt)
    locations = res.scalars().all()

    # Get application counts per location
    count_stmt = (
        select(Application.preferred_area, func.count(Application.id))
        .group_by(Application.preferred_area)
    )
    count_res = await db.execute(count_stmt)
    counts = dict(count_res.all())

    return [
        {
            "id": loc.id,
            "name_en": loc.name_en,
            "name_te": loc.name_te,
            "city": loc.city,
            "status": loc.status,
            "note_en": loc.note_en,
            "note_te": loc.note_te,
            "image_url": loc.image_url,
            "capacity": loc.capacity,
            "sort_order": loc.sort_order,
            "applicant_count": counts.get(loc.name_en, 0),
            "created_at": loc.created_at.isoformat() if loc.created_at else None,
            "updated_at": loc.updated_at.isoformat() if loc.updated_at else None,
        }
        for loc in locations
    ]


@router.get("/{id}")
async def get_location_by_id(id: str, db: AsyncSession = Depends(get_db)):
    stmt = select(Location).where(Location.id == id, Location.deleted_at.is_(None))
    res = await db.execute(stmt)
    loc = res.scalar_one_or_none()
    if not loc:
        raise HTTPException(status_code=404, detail="Location not found")

    return {
        "id": loc.id,
        "name_en": loc.name_en,
        "name_te": loc.name_te,
        "city": loc.city,
        "status": loc.status,
        "note_en": loc.note_en,
        "note_te": loc.note_te,
        "image_url": loc.image_url,
        "capacity": loc.capacity,
        "created_at": loc.created_at.isoformat() if loc.created_at else None,
    }
