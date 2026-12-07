from datetime import datetime, timezone, timedelta
from fastapi import APIRouter, Depends, HTTPException, Request
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.db import get_db
from app.models import Rider, Application, ApplicationStatusHistory, Associate
from app.schemas.public import ApplicationCreateRequest
from app.services.references import generate_unique_reference
from app.services.sms import get_sms_provider
from app.services.email import get_email_provider
from app.security.turnstile import verify_turnstile_token

router = APIRouter(prefix="/applications", tags=["public-applications"])


@router.post("")
async def submit_application(
    req: ApplicationCreateRequest,
    request: Request,
    db: AsyncSession = Depends(get_db),
):
    # Verify Turnstile bot protection
    ip = request.client.host if request.client else None
    if not await verify_turnstile_token(req.turnstile_token or "", ip):
        raise HTTPException(status_code=400, detail="Security verification failed")

    # Check for existing rider by phone
    rider_stmt = select(Rider).where(Rider.phone == req.phone, Rider.deleted_at.is_(None))
    res = await db.execute(rider_stmt)
    rider = res.scalar_one_or_none()

    # 30-day duplicate guard
    if rider:
        cutoff = datetime.now(timezone.utc) - timedelta(days=30)
        dup_stmt = select(Application).where(
            Application.rider_id == rider.id,
            Application.preferred_area == req.preferred_area,
            Application.created_at >= cutoff,
        )
        dup_res = await db.execute(dup_stmt)
        dup_app = dup_res.scalar_one_or_none()
        if dup_app:
            return {
                "reference": dup_app.reference,
                "is_duplicate": True,
                "message": "Existing active application found.",
            }

    if not rider:
        rider = Rider(
            name=req.name,
            phone=req.phone,
            city="Hyderabad",
            vehicle=req.vehicle,
            has_licence=req.has_licence,
            has_smartphone=req.has_smartphone,
            is_18_plus=req.is_18_plus,
            tags=[req.vehicle.capitalize()] if req.vehicle != "none" else [],
            preferred_language="te",
        )
        db.add(rider)
        await db.flush()

    # Referral associate lookup if code provided
    associate_id = None
    if req.referral_code:
        assoc_stmt = select(Associate).where(Associate.code == req.referral_code)
        assoc_res = await db.execute(assoc_stmt)
        assoc = assoc_res.scalar_one_or_none()
        if assoc:
            associate_id = assoc.id

    # Generate SN-###### reference
    ref = await generate_unique_reference(db, Application, Application.reference, prefix="SN-", digits=6)

    application = Application(
        reference=ref,
        rider_id=rider.id,
        preferred_area=req.preferred_area,
        experience=req.experience,
        extra_info=req.extra_info,
        source=req.source,
        referral_associate_id=associate_id,
        status="New Application",
    )
    db.add(application)
    await db.flush()

    # Initial history entry
    hist = ApplicationStatusHistory(
        application_id=application.id,
        from_status="None",
        to_status="New Application",
        note="Application submitted through online portal.",
    )
    db.add(hist)
    await db.commit()

    # Outbound notifications
    sms_prov = get_sms_provider()
    await sms_prov.send_sms(
        phone=req.phone,
        text=f"Namaskaram {req.name}, ShopNex has received your delivery application {ref} for {req.preferred_area}. Our coordinator will contact you shortly.",
    )

    email_prov = get_email_provider()
    await email_prov.send_email(
        to="shopnexhyd@gmail.com",
        subject=f"New Delivery Application: {ref} - {req.name} ({req.preferred_area})",
        html_body=f"<p>Candidate: {req.name}<br>Phone: +91 {req.phone}<br>Area: {req.preferred_area}<br>Vehicle: {req.vehicle}</p>",
    )

    return {
        "reference": ref,
        "is_duplicate": False,
        "message": "Application submitted successfully.",
    }
