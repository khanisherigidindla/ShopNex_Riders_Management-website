from datetime import datetime, timezone
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.db import get_db
from app.models import Location, Admin
from app.schemas.admin import LocationCreateUpdateRequest
from app.security.deps import require_superadmin
from app.services.audit import record_audit

router = APIRouter(prefix="/admin/locations", tags=["admin-locations"])


@router.post("")
async def create_location(
    req: LocationCreateUpdateRequest,
    admin: Admin = Depends(require_superadmin),
    db: AsyncSession = Depends(get_db),
):
    loc = Location(
        name_en=req.name_en,
        name_te=req.name_te,
        city=req.city,
        status=req.status,
        note_en=req.note_en,
        note_te=req.note_te,
        image_url=req.image_url,
        capacity=req.capacity,
        sort_order=req.sort_order,
    )
    db.add(loc)
    await db.commit()

    await record_audit(db, "LOCATION_CREATE", "location", loc.id, admin.id, admin.name, after={"name": loc.name_en})
    return {"id": loc.id, "success": True}


@router.patch("/{id}")
async def update_location(
    id: str,
    req: LocationCreateUpdateRequest,
    admin: Admin = Depends(require_superadmin),
    db: AsyncSession = Depends(get_db),
):
    stmt = select(Location).where(Location.id == id)
    loc = (await db.execute(stmt)).scalar_one_or_none()
    if not loc:
        raise HTTPException(status_code=404, detail="Location not found")

    loc.name_en = req.name_en
    loc.name_te = req.name_te
    loc.city = req.city
    loc.status = req.status
    loc.note_en = req.note_en
    loc.note_te = req.note_te
    loc.capacity = req.capacity
    loc.sort_order = req.sort_order

    await db.commit()
    await record_audit(db, "LOCATION_UPDATE", "location", loc.id, admin.id, admin.name, after={"name": loc.name_en})
    return {"id": loc.id, "success": True}


@router.delete("/{id}")
async def delete_location(
    id: str,
    admin: Admin = Depends(require_superadmin),
    db: AsyncSession = Depends(get_db),
):
    stmt = select(Location).where(Location.id == id)
    loc = (await db.execute(stmt)).scalar_one_or_none()
    if not loc:
        raise HTTPException(status_code=404, detail="Location not found")

    loc.deleted_at = datetime.now(timezone.utc)
    await db.commit()

    await record_audit(db, "LOCATION_DELETE", "location", loc.id, admin.id, admin.name)
    return {"success": True}
