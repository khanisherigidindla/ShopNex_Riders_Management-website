from datetime import datetime, timezone
from typing import Dict, Any, List, Tuple
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, or_
from app.models import Rider, Application, Message, MessageRecipient
from app.services.sms import get_sms_provider
from app.services.whatsapp import get_whatsapp_provider


async def resolve_messaging_audience(
    audience: Dict[str, Any],
    db: AsyncSession,
) -> List[Tuple[Rider, Application]]:
    stmt = (
        select(Rider, Application)
        .join(Application, Application.rider_id == Rider.id)
        .where(Rider.deleted_at.is_(None), Rider.is_active.is_(True))
    )

    atype = audience.get("type", "all")
    if atype == "ids":
        rider_ids = audience.get("rider_ids", [])
        if not rider_ids:
            return []
        stmt = stmt.where(Rider.id.in_(rider_ids))
    elif atype == "filter":
        areas = audience.get("areas", [])
        if areas:
            stmt = stmt.where(
                or_(
                    Application.preferred_area.in_(areas),
                    Application.location_id.in_(areas),
                )
            )

        statuses = audience.get("statuses", [])
        if statuses:
            stmt = stmt.where(Application.status.in_(statuses))

        vehicles = audience.get("vehicles", [])
        if vehicles:
            stmt = stmt.where(Rider.vehicle.in_(vehicles))

    res = await db.execute(stmt)
    pairs = res.all()

    # Deduplicate by rider.id (use latest application)
    seen_rider_ids = set()
    result = []
    for r, app in pairs:
        # If tag filter specified, check in Python for JSON/Array compatibility
        tags_filter = audience.get("tags", [])
        if tags_filter:
            rider_tags = r.tags or []
            if not any(t in rider_tags for t in tags_filter):
                continue

        if r.id not in seen_rider_ids:
            seen_rider_ids.add(r.id)
            result.append((r, app))

    return result


def render_message_template(template: str, name: str, area: str, ref: str) -> str:
    rendered = template.replace("{name}", name or "Rider")
    rendered = rendered.replace("{area}", area or "Hyderabad")
    rendered = rendered.replace("{ref}", ref or "")
    return rendered


async def dispatch_message(
    message_id: str,
    db: AsyncSession,
) -> Dict[str, Any]:
    stmt = select(Message).where(Message.id == message_id)
    res = await db.execute(stmt)
    msg = res.scalar_one_or_none()
    if not msg:
        return {"status": "not_found", "sent_count": 0}

    pairs = await resolve_messaging_audience(msg.audience or {}, db)
    sms_prov = get_sms_provider()
    wa_prov = get_whatsapp_provider()

    sent_count = 0
    failed_count = 0

    for rider, app in pairs:
        lang = rider.preferred_language or "te"
        body_template = msg.body_te if lang == "te" else msg.body_en
        rendered_body = render_message_template(
            body_template,
            name=rider.name,
            area=app.preferred_area if app else "Hyderabad",
            ref=app.reference if app else "",
        )

        success = False
        err_msg = None
        try:
            if msg.channel == "whatsapp":
                success = await wa_prov.send_message(rider.phone, rendered_body)
            else:
                success = await sms_prov.send_sms(rider.phone, rendered_body)
        except Exception as e:
            err_msg = str(e)
            success = False

        recip = MessageRecipient(
            message_id=msg.id,
            rider_id=rider.id,
            phone=rider.phone,
            language=lang,
            status="sent" if success else "failed",
            error=err_msg,
            sent_at=datetime.now(timezone.utc),
        )
        db.add(recip)
        if success:
            sent_count += 1
        else:
            failed_count += 1

    msg.status = "sent"
    await db.commit()
    return {
        "status": "sent",
        "total_targets": len(pairs),
        "sent_count": sent_count,
        "failed_count": failed_count,
    }
