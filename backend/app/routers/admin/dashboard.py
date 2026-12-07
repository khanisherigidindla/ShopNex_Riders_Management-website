from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func
from app.db import get_db
from app.models import Rider, Application, Location, Associate, SupportTicket, AuditLog
from app.security.deps import require_superadmin
from app.models import Admin

router = APIRouter(prefix="/admin/stats", tags=["admin-stats"])


@router.get("")
async def get_dashboard_stats(
    admin: Admin = Depends(require_superadmin),
    db: AsyncSession = Depends(get_db),
):
    # Total riders
    r_total_stmt = select(func.count(Rider.id)).where(Rider.deleted_at.is_(None))
    r_total = (await db.execute(r_total_stmt)).scalar_one()

    # Active & disabled
    r_act_stmt = select(func.count(Rider.id)).where(Rider.deleted_at.is_(None), Rider.is_active.is_(True))
    r_act = (await db.execute(r_act_stmt)).scalar_one()

    # Open areas
    loc_open_stmt = select(func.count(Location.id)).where(Location.deleted_at.is_(None), Location.status == "open")
    loc_open = (await db.execute(loc_open_stmt)).scalar_one()

    # Pending associates
    assoc_stmt = select(func.count(Associate.id)).where(Associate.deleted_at.is_(None), Associate.status == "pending")
    assoc_pending = (await db.execute(assoc_stmt)).scalar_one()

    # Open tickets
    tick_stmt = select(func.count(SupportTicket.id)).where(SupportTicket.status != "Resolved")
    tick_open = (await db.execute(tick_stmt)).scalar_one()

    # Status breakdown
    st_stmt = select(Application.status, func.count(Application.id)).group_by(Application.status)
    st_res = await db.execute(st_stmt)
    status_counts = dict(st_res.all())

    # Recent audit logs
    audit_stmt = select(AuditLog).order_by(AuditLog.created_at.desc()).limit(10)
    audit_res = await db.execute(audit_stmt)
    recent_logs = audit_res.scalars().all()

    return {
        "total_riders": r_total,
        "active_riders": r_act,
        "disabled_riders": r_total - r_act,
        "open_areas": loc_open,
        "pending_associates": assoc_pending,
        "open_tickets": tick_open,
        "status_breakdown": status_counts,
        "recent_logs": [
            {
                "id": l.id,
                "action": l.action,
                "entity": l.entity,
                "entity_id": l.entity_id,
                "admin_name": l.admin_name,
                "created_at": l.created_at.isoformat() if l.created_at else None,
            }
            for l in recent_logs
        ],
    }
