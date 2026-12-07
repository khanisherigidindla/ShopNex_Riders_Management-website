from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.db import get_db
from app.models import Application, ApplicationStatusHistory, Rider, Admin
from app.schemas.admin import ApplicationStatusUpdateRequest
from app.security.deps import require_superadmin
from app.services.audit import record_audit
from app.services.sms import get_sms_provider

router = APIRouter(prefix="/admin/applications", tags=["admin-applications"])


@router.patch("/{id}")
async def update_application_status(
    id: str,
    req: ApplicationStatusUpdateRequest,
    admin: Admin = Depends(require_superadmin),
    db: AsyncSession = Depends(get_db),
):
    stmt = select(Application).where(Application.id == id)
    app = (await db.execute(stmt)).scalar_one_or_none()
    if not app:
        raise HTTPException(status_code=404, detail="Application not found")

    from_status = app.status
    app.status = req.status

    hist = ApplicationStatusHistory(
        application_id=app.id,
        from_status=from_status,
        to_status=req.status,
        changed_by_admin_id=admin.id,
        note=req.note or f"Status changed from {from_status} to {req.status}",
    )
    db.add(hist)
    await db.commit()

    # Optional SMS to rider
    if req.send_sms:
        r_stmt = select(Rider).where(Rider.id == app.rider_id)
        rider = (await db.execute(r_stmt)).scalar_one_or_none()
        if rider:
            sms_prov = get_sms_provider()
            await sms_prov.send_sms(
                phone=rider.phone,
                text=f"Namaskaram {rider.name}, your ShopNex application {app.reference} status is now: {req.status}.",
            )

    await record_audit(
        db,
        "APPLICATION_STATUS_UPDATE",
        "application",
        app.id,
        admin.id,
        admin.name,
        before={"status": from_status},
        after={"status": req.status, "note": req.note},
    )

    return {"success": True, "status": app.status}
