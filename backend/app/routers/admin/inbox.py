from fastapi import APIRouter, Depends, HTTPException, Body
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.db import get_db
from app.models import SupportTicket, FranchiseEnquiry, ContactMessage, Admin
from app.security.deps import require_superadmin
from app.services.audit import record_audit

router = APIRouter(prefix="/admin/inbox", tags=["admin-inbox"])


@router.get("")
async def get_all_inbox(
    admin: Admin = Depends(require_superadmin),
    db: AsyncSession = Depends(get_db),
):
    t_stmt = select(SupportTicket).order_by(SupportTicket.created_at.desc())
    tickets = (await db.execute(t_stmt)).scalars().all()

    f_stmt = select(FranchiseEnquiry).order_by(FranchiseEnquiry.created_at.desc())
    franchise = (await db.execute(f_stmt)).scalars().all()

    c_stmt = select(ContactMessage).order_by(ContactMessage.created_at.desc())
    contacts = (await db.execute(c_stmt)).scalars().all()

    return {
        "tickets": [
            {
                "id": t.id,
                "reference": t.reference,
                "category": t.category,
                "name": t.name,
                "phone": t.phone,
                "email": t.email,
                "message": t.message,
                "status": t.status,
                "internal_notes": t.internal_notes,
                "resolution_note": t.resolution_note,
                "created_at": t.created_at.isoformat() if t.created_at else None,
            }
            for t in tickets
        ],
        "franchise": [
            {
                "id": f.id,
                "reference": f.reference,
                "name": f.name,
                "phone": f.phone,
                "email": f.email,
                "city": f.city,
                "preferred_location": f.preferred_location,
                "experience": f.experience,
                "investment_range": f.investment_range,
                "facility": f.facility,
                "message": f.message,
                "status": f.status,
                "internal_notes": f.internal_notes,
                "created_at": f.created_at.isoformat() if f.created_at else None,
            }
            for f in franchise
        ],
        "contacts": [
            {
                "id": c.id,
                "name": c.name,
                "email": c.email,
                "phone": c.phone,
                "message": c.message,
                "status": c.status,
                "internal_notes": c.internal_notes,
                "created_at": c.created_at.isoformat() if c.created_at else None,
            }
            for c in contacts
        ],
    }


@router.patch("/tickets/{id}")
async def update_ticket(
    id: str,
    payload: dict = Body(...),
    admin: Admin = Depends(require_superadmin),
    db: AsyncSession = Depends(get_db),
):
    stmt = select(SupportTicket).where(SupportTicket.id == id)
    t = (await db.execute(stmt)).scalar_one_or_none()
    if not t:
        raise HTTPException(status_code=404, detail="Ticket not found")

    if "status" in payload:
        t.status = payload["status"]
    if "internal_notes" in payload:
        t.internal_notes = payload["internal_notes"]
    if "resolution_note" in payload:
        t.resolution_note = payload["resolution_note"]

    await db.commit()
    await record_audit(db, "TICKET_UPDATE", "support_ticket", id, admin.id, admin.name, after=payload)
    return {"success": True}


@router.patch("/franchise/{id}")
async def update_franchise(
    id: str,
    payload: dict = Body(...),
    admin: Admin = Depends(require_superadmin),
    db: AsyncSession = Depends(get_db),
):
    stmt = select(FranchiseEnquiry).where(FranchiseEnquiry.id == id)
    f = (await db.execute(stmt)).scalar_one_or_none()
    if not f:
        raise HTTPException(status_code=404, detail="Franchise enquiry not found")

    if "status" in payload:
        f.status = payload["status"]
    if "internal_notes" in payload:
        f.internal_notes = payload["internal_notes"]

    await db.commit()
    await record_audit(db, "FRANCHISE_UPDATE", "franchise", id, admin.id, admin.name, after=payload)
    return {"success": True}
