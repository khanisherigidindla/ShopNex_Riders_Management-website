from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.db import get_db
from app.models import Rider, Associate, Application, ApplicationStatusHistory, SupportTicket, Message, MessageRecipient
from app.security.deps import require_rider, require_associate, get_current_session
from app.models import Session

router = APIRouter(prefix="/me", tags=["portal-me"])


@router.get("")
async def get_my_profile(
    session: Session = Depends(get_current_session),
    db: AsyncSession = Depends(get_db),
):
    if not session:
        raise HTTPException(status_code=401, detail="Authentication required")

    if session.subject_type == "rider":
        stmt = select(Rider).where(Rider.id == session.subject_id, Rider.deleted_at.is_(None))
        res = await db.execute(stmt)
        rider = res.scalar_one_or_none()
        if not rider:
            raise HTTPException(status_code=404, detail="Rider profile not found")
        return {
            "type": "rider",
            "id": rider.id,
            "name": rider.name,
            "phone": rider.phone,
            "email": rider.email,
            "city": rider.city,
            "vehicle": rider.vehicle,
            "has_licence": rider.has_licence,
            "has_smartphone": rider.has_smartphone,
            "preferred_language": rider.preferred_language,
        }
    elif session.subject_type == "associate":
        stmt = select(Associate).where(Associate.id == session.subject_id, Associate.deleted_at.is_(None))
        res = await db.execute(stmt)
        assoc = res.scalar_one_or_none()
        if not assoc:
            raise HTTPException(status_code=404, detail="Associate profile not found")
        return {
            "type": "associate",
            "id": assoc.id,
            "code": assoc.code,
            "name": assoc.name,
            "phone": assoc.phone,
            "email": assoc.email,
            "role": assoc.role,
            "city": assoc.city,
            "status": assoc.status,
        }
    raise HTTPException(status_code=403, detail="Unauthorized")


@router.get("/applications")
async def get_my_applications(
    rider: Rider = Depends(require_rider),
    db: AsyncSession = Depends(get_db),
):
    stmt = (
        select(Application)
        .where(Application.rider_id == rider.id)
        .order_by(Application.created_at.desc())
    )
    res = await db.execute(stmt)
    apps = res.scalars().all()

    result = []
    for app in apps:
        hist_stmt = (
            select(ApplicationStatusHistory)
            .where(ApplicationStatusHistory.application_id == app.id)
            .order_by(ApplicationStatusHistory.created_at.asc())
        )
        h_res = await db.execute(hist_stmt)
        history = h_res.scalars().all()

        result.append({
            "id": app.id,
            "reference": app.reference,
            "preferred_area": app.preferred_area,
            "status": app.status,
            "created_at": app.created_at.isoformat() if app.created_at else None,
            "history": [
                {
                    "from_status": h.from_status,
                    "to_status": h.to_status,
                    "note": h.note,
                    "created_at": h.created_at.isoformat() if h.created_at else None,
                }
                for h in history
            ],
        })
    return result


@router.get("/messages")
async def get_my_messages(
    rider: Rider = Depends(require_rider),
    db: AsyncSession = Depends(get_db),
):
    stmt = (
        select(MessageRecipient, Message)
        .join(Message, Message.id == MessageRecipient.message_id)
        .where(MessageRecipient.rider_id == rider.id)
        .order_by(MessageRecipient.sent_at.desc())
    )
    res = await db.execute(stmt)
    rows = res.all()

    return [
        {
            "id": r.id,
            "channel": m.channel,
            "body": m.body_te if rider.preferred_language == "te" else m.body_en,
            "sent_at": r.sent_at.isoformat() if r.sent_at else None,
        }
        for r, m in rows
    ]


@router.get("/tickets")
async def get_my_tickets(
    rider: Rider = Depends(require_rider),
    db: AsyncSession = Depends(get_db),
):
    stmt = (
        select(SupportTicket)
        .where(SupportTicket.rider_id == rider.id)
        .order_by(SupportTicket.created_at.desc())
    )
    res = await db.execute(stmt)
    tickets = res.scalars().all()
    return [
        {
            "id": t.id,
            "reference": t.reference,
            "category": t.category,
            "message": t.message,
            "status": t.status,
            "resolution_note": t.resolution_note,
            "created_at": t.created_at.isoformat() if t.created_at else None,
        }
        for t in tickets
    ]
