from typing import Optional
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func
from app.db import get_db
from app.models import Associate, Application, Admin
from app.schemas.admin import AssociateStatusUpdateRequest
from app.security.deps import require_superadmin
from app.services.audit import record_audit

router = APIRouter(prefix="/admin/associates", tags=["admin-associates"])


@router.get("")
async def list_associates(
    admin: Admin = Depends(require_superadmin),
    db: AsyncSession = Depends(get_db),
):
    stmt = select(Associate).where(Associate.deleted_at.is_(None)).order_by(Associate.created_at.desc())
    assocs = (await db.execute(stmt)).scalars().all()

    # Get referral counts
    ref_stmt = (
        select(Application.referral_associate_id, func.count(Application.id))
        .where(Application.referral_associate_id.is_not(None))
        .group_by(Application.referral_associate_id)
    )
    ref_res = await db.execute(ref_stmt)
    ref_counts = dict(ref_res.all())

    return [
        {
            "id": a.id,
            "code": a.code,
            "role": a.role,
            "name": a.name,
            "phone": a.phone,
            "email": a.email,
            "city": a.city,
            "background": a.background,
            "status": a.status,
            "is_active": a.is_active,
            "referral_count": ref_counts.get(a.id, 0),
            "created_at": a.created_at.isoformat() if a.created_at else None,
        }
        for a in assocs
    ]


@router.patch("/{id}/status")
async def update_associate_status(
    id: str,
    req: AssociateStatusUpdateRequest,
    admin: Admin = Depends(require_superadmin),
    db: AsyncSession = Depends(get_db),
):
    stmt = select(Associate).where(Associate.id == id)
    assoc = (await db.execute(stmt)).scalar_one_or_none()
    if not assoc:
        raise HTTPException(status_code=404, detail="Associate not found")

    assoc.status = req.status
    await db.commit()

    await record_audit(db, "ASSOCIATE_STATUS_UPDATE", "associate", id, admin.id, admin.name, after={"status": req.status})
    return {"success": True, "status": assoc.status}


@router.post("/{id}/toggle")
async def toggle_associate_active(
    id: str,
    admin: Admin = Depends(require_superadmin),
    db: AsyncSession = Depends(get_db),
):
    stmt = select(Associate).where(Associate.id == id)
    assoc = (await db.execute(stmt)).scalar_one_or_none()
    if not assoc:
        raise HTTPException(status_code=404, detail="Associate not found")

    assoc.is_active = not assoc.is_active
    await db.commit()

    await record_audit(db, "ASSOCIATE_TOGGLE_ACTIVE", "associate", id, admin.id, admin.name, after={"is_active": assoc.is_active})
    return {"success": True, "is_active": assoc.is_active}
