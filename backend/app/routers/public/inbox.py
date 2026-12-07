from fastapi import APIRouter, Depends, HTTPException, Request
from sqlalchemy.ext.asyncio import AsyncSession
from app.db import get_db
from app.models import FranchiseEnquiry, SupportTicket, ContactMessage
from app.schemas.public import (
    FranchiseEnquiryRequest,
    SupportTicketRequest,
    ContactMessageRequest,
)
from app.services.references import generate_unique_reference
from app.security.turnstile import verify_turnstile_token

router = APIRouter(tags=["public-inbox"])


@router.post("/franchise-enquiries")
async def submit_franchise_enquiry(
    req: FranchiseEnquiryRequest,
    request: Request,
    db: AsyncSession = Depends(get_db),
):
    ip = request.client.host if request.client else None
    if not await verify_turnstile_token(req.turnstile_token or "", ip):
        raise HTTPException(status_code=400, detail="Security verification failed")

    ref = await generate_unique_reference(db, FranchiseEnquiry, FranchiseEnquiry.reference, prefix="SNF-", digits=6)
    fran = FranchiseEnquiry(
        reference=ref,
        name=req.name,
        phone=req.phone,
        email=req.email,
        city=req.city,
        preferred_location=req.preferred_location,
        experience=req.experience,
        investment_range=req.investment_range,
        facility=req.facility,
        message=req.message,
    )
    db.add(fran)
    await db.commit()
    return {"reference": ref, "message": "Franchise enquiry received."}


@router.post("/support-tickets")
async def submit_support_ticket(
    req: SupportTicketRequest,
    request: Request,
    db: AsyncSession = Depends(get_db),
):
    ip = request.client.host if request.client else None
    if not await verify_turnstile_token(req.turnstile_token or "", ip):
        raise HTTPException(status_code=400, detail="Security verification failed")

    ref = await generate_unique_reference(db, SupportTicket, SupportTicket.reference, prefix="SNS-", digits=6)
    ticket = SupportTicket(
        reference=ref,
        category=req.category,
        name=req.name,
        phone=req.phone,
        email=req.email,
        message=req.message,
    )
    db.add(ticket)
    await db.commit()
    return {"reference": ref, "message": "Support ticket created."}


@router.post("/contact-messages")
async def submit_contact_message(
    req: ContactMessageRequest,
    request: Request,
    db: AsyncSession = Depends(get_db),
):
    ip = request.client.host if request.client else None
    if not await verify_turnstile_token(req.turnstile_token or "", ip):
        raise HTTPException(status_code=400, detail="Security verification failed")

    msg = ContactMessage(
        name=req.name,
        email=req.email,
        phone=req.phone,
        message=req.message,
    )
    db.add(msg)
    await db.commit()
    return {"success": True, "message": "Message sent."}
