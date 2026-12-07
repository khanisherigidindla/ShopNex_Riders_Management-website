from datetime import datetime, timezone
from typing import Optional, List
from fastapi import APIRouter, Depends, HTTPException, Query, Response, UploadFile, File
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, or_, func
from app.db import get_db
from app.models import Rider, Application, ApplicationStatusHistory, RiderNote, Admin
from app.schemas.admin import (
    RiderCreateRequest,
    RiderUpdateRequest,
    RiderDisableRequest,
    AddNoteRequest,
    BulkActionRequest,
)
from app.security.deps import require_superadmin
from app.services.references import generate_unique_reference
from app.services.audit import record_audit
from app.services.excel import export_riders_xlsx, generate_import_template_xlsx, preview_import_riders_xlsx, commit_import_riders

router = APIRouter(prefix="/admin/riders", tags=["admin-riders"])


@router.get("")
async def list_riders(
    search: Optional[str] = Query(None),
    status: Optional[str] = Query(None),
    area: Optional[str] = Query(None),
    vehicle: Optional[str] = Query(None),
    active_only: bool = Query(False),
    page: int = Query(1, ge=1),
    page_size: int = Query(50, ge=1, le=100),
    admin: Admin = Depends(require_superadmin),
    db: AsyncSession = Depends(get_db),
):
    stmt = (
        select(Rider, Application)
        .outerjoin(Application, Application.rider_id == Rider.id)
        .where(Rider.deleted_at.is_(None))
    )

    if active_only:
        stmt = stmt.where(Rider.is_active.is_(True))

    if vehicle and vehicle != "all":
        stmt = stmt.where(Rider.vehicle == vehicle)

    if status and status != "all":
        stmt = stmt.where(Application.status == status)

    if area and area != "all":
        stmt = stmt.where(Application.preferred_area.ilike(f"%{area}%"))

    if search:
        s = f"%{search.strip()}%"
        stmt = stmt.where(
            or_(
                Rider.name.ilike(s),
                Rider.phone.ilike(s),
                Application.reference.ilike(s),
                Application.preferred_area.ilike(s),
            )
        )

    stmt = stmt.order_by(Rider.created_at.desc())
    res = await db.execute(stmt)
    pairs = res.all()

    # Deduplicate by rider.id
    seen = set()
    deduped = []
    for r, app in pairs:
        if r.id not in seen:
            seen.add(r.id)
            deduped.append((r, app))

    total = len(deduped)
    start = (page - 1) * page_size
    sliced = deduped[start : start + page_size]

    return {
        "total": total,
        "page": page,
        "page_size": page_size,
        "riders": [
            {
                "id": r.id,
                "name": r.name,
                "phone": r.phone,
                "email": r.email,
                "city": r.city,
                "vehicle": r.vehicle,
                "has_licence": r.has_licence,
                "has_smartphone": r.has_smartphone,
                "is_18_plus": r.is_18_plus,
                "tags": r.tags or [],
                "is_active": r.is_active,
                "created_at": r.created_at.isoformat() if r.created_at else None,
                "application": {
                    "id": app.id,
                    "reference": app.reference,
                    "preferred_area": app.preferred_area,
                    "status": app.status,
                }
                if app
                else None,
            }
            for r, app in sliced
        ],
    }


@router.get("/{id}")
async def get_rider_detail(
    id: str,
    admin: Admin = Depends(require_superadmin),
    db: AsyncSession = Depends(get_db),
):
    stmt = select(Rider).where(Rider.id == id)
    res = await db.execute(stmt)
    rider = res.scalar_one_or_none()
    if not rider:
        raise HTTPException(status_code=404, detail="Rider not found")

    app_stmt = select(Application).where(Application.rider_id == rider.id).order_by(Application.created_at.desc())
    app = (await db.execute(app_stmt)).scalar_one_or_none()

    history = []
    if app:
        h_stmt = select(ApplicationStatusHistory).where(ApplicationStatusHistory.application_id == app.id).order_by(ApplicationStatusHistory.created_at.asc())
        history = (await db.execute(h_stmt)).scalars().all()

    notes_stmt = select(RiderNote).where(RiderNote.rider_id == rider.id).order_by(RiderNote.created_at.desc())
    notes = (await db.execute(notes_stmt)).scalars().all()

    return {
        "rider": {
            "id": rider.id,
            "name": rider.name,
            "phone": rider.phone,
            "city": rider.city,
            "vehicle": rider.vehicle,
            "has_licence": rider.has_licence,
            "has_smartphone": rider.has_smartphone,
            "tags": rider.tags or [],
            "is_active": rider.is_active,
            "disabled_reason": rider.disabled_reason,
        },
        "application": {
            "id": app.id,
            "reference": app.reference,
            "preferred_area": app.preferred_area,
            "status": app.status,
            "history": [
                {
                    "from_status": h.from_status,
                    "to_status": h.to_status,
                    "note": h.note,
                    "created_at": h.created_at.isoformat() if h.created_at else None,
                }
                for h in history
            ],
        }
        if app
        else None,
        "notes": [
            {
                "id": n.id,
                "body": n.body,
                "admin_name": n.admin_name,
                "created_at": n.created_at.isoformat() if n.created_at else None,
            }
            for n in notes
        ],
    }


@router.post("")
async def create_rider_manually(
    req: RiderCreateRequest,
    admin: Admin = Depends(require_superadmin),
    db: AsyncSession = Depends(get_db),
):
    rider = Rider(
        name=req.name,
        phone=req.phone,
        email=req.email,
        city=req.city,
        vehicle=req.vehicle,
        has_licence=req.has_licence,
        has_smartphone=req.has_smartphone,
        is_18_plus=req.is_18_plus,
        tags=req.tags,
        created_by_admin_id=admin.id,
    )
    db.add(rider)
    await db.flush()

    ref = await generate_unique_reference(db, Application, Application.reference, prefix="SN-", digits=6)
    app = Application(
        reference=ref,
        rider_id=rider.id,
        preferred_area=req.preferred_area,
        experience=req.experience,
        source="admin_manual",
        status="New Application",
    )
    db.add(app)
    await db.commit()

    await record_audit(db, "RIDER_MANUAL_ADD", "rider", rider.id, admin.id, admin.name, after={"name": rider.name, "phone": rider.phone})

    return {"id": rider.id, "reference": ref, "message": "Rider created successfully."}


@router.post("/{id}/disable")
async def disable_rider(
    id: str,
    req: RiderDisableRequest,
    admin: Admin = Depends(require_superadmin),
    db: AsyncSession = Depends(get_db),
):
    stmt = select(Rider).where(Rider.id == id)
    rider = (await db.execute(stmt)).scalar_one_or_none()
    if not rider:
        raise HTTPException(status_code=404, detail="Rider not found")

    rider.is_active = False
    rider.disabled_reason = req.reason
    await db.commit()

    await record_audit(db, "RIDER_DISABLE", "rider", id, admin.id, admin.name, after={"reason": req.reason})
    return {"success": True, "message": "Rider disabled."}


@router.post("/{id}/enable")
async def enable_rider(
    id: str,
    admin: Admin = Depends(require_superadmin),
    db: AsyncSession = Depends(get_db),
):
    stmt = select(Rider).where(Rider.id == id)
    rider = (await db.execute(stmt)).scalar_one_or_none()
    if not rider:
        raise HTTPException(status_code=404, detail="Rider not found")

    rider.is_active = True
    rider.disabled_reason = None
    await db.commit()

    await record_audit(db, "RIDER_ENABLE", "rider", id, admin.id, admin.name)
    return {"success": True, "message": "Rider enabled."}


@router.delete("/{id}")
async def soft_delete_rider(
    id: str,
    admin: Admin = Depends(require_superadmin),
    db: AsyncSession = Depends(get_db),
):
    stmt = select(Rider).where(Rider.id == id)
    rider = (await db.execute(stmt)).scalar_one_or_none()
    if not rider:
        raise HTTPException(status_code=404, detail="Rider not found")

    rider.deleted_at = datetime.now(timezone.utc)
    await db.commit()

    await record_audit(db, "RIDER_SOFT_DELETE", "rider", id, admin.id, admin.name)
    return {"success": True, "message": "Moved to trash."}


@router.post("/{id}/restore")
async def restore_rider(
    id: str,
    admin: Admin = Depends(require_superadmin),
    db: AsyncSession = Depends(get_db),
):
    stmt = select(Rider).where(Rider.id == id)
    rider = (await db.execute(stmt)).scalar_one_or_none()
    if not rider:
        raise HTTPException(status_code=404, detail="Rider not found")

    rider.deleted_at = None
    await db.commit()

    await record_audit(db, "RIDER_RESTORE", "rider", id, admin.id, admin.name)
    return {"success": True, "message": "Rider restored."}


@router.delete("/{id}/permanent")
async def permanent_delete_rider(
    id: str,
    admin: Admin = Depends(require_superadmin),
    db: AsyncSession = Depends(get_db),
):
    stmt = select(Rider).where(Rider.id == id)
    rider = (await db.execute(stmt)).scalar_one_or_none()
    if not rider:
        raise HTTPException(status_code=404, detail="Rider not found")

    r_name = rider.name
    await db.delete(rider)
    await db.commit()

    await record_audit(db, "RIDER_PERMANENT_DELETE", "rider", id, admin.id, admin.name, before={"name": r_name})
    return {"success": True, "message": "Rider permanently deleted."}


@router.post("/{id}/notes")
async def add_rider_note(
    id: str,
    req: AddNoteRequest,
    admin: Admin = Depends(require_superadmin),
    db: AsyncSession = Depends(get_db),
):
    note = RiderNote(
        rider_id=id,
        admin_id=admin.id,
        admin_name=admin.name,
        body=req.body,
    )
    db.add(note)
    await db.commit()
    return {"success": True, "note_id": note.id}


@router.get("/export.xlsx")
async def export_riders_excel(
    admin: Admin = Depends(require_superadmin),
    db: AsyncSession = Depends(get_db),
):
    stmt = select(Rider).where(Rider.deleted_at.is_(None)).order_by(Rider.created_at.desc())
    riders = (await db.execute(stmt)).scalars().all()

    app_stmt = select(Application)
    apps = (await db.execute(app_stmt)).scalars().all()
    apps_map = {a.rider_id: a for a in apps}

    xlsx_bytes = export_riders_xlsx(riders, apps_map)
    await record_audit(db, "EXPORT_EXCEL", "riders", None, admin.id, admin.name)

    return Response(
        content=xlsx_bytes,
        media_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        headers={"Content-Disposition": f"attachment; filename=ShopNex_Riders_{datetime.now().strftime('%Y%m%d')}.xlsx"},
    )
