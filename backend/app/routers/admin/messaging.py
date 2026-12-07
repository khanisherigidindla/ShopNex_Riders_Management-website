from datetime import datetime, timezone
from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, Body
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.db import get_db
from app.models import Message, MessageRecipient, MessageTemplate, Admin
from app.schemas.admin import MessageComposeRequest
from app.security.deps import require_superadmin
from app.services.messaging import dispatch_message
from app.services.audit import record_audit

router = APIRouter(prefix="/admin/messages", tags=["admin-messaging"])


@router.get("")
async def get_messages(
    admin: Admin = Depends(require_superadmin),
    db: AsyncSession = Depends(get_db),
):
    stmt = select(Message).order_by(Message.created_at.desc())
    messages = (await db.execute(stmt)).scalars().all()

    result = []
    for m in messages:
        rec_stmt = select(MessageRecipient).where(MessageRecipient.message_id == m.id)
        recipients = (await db.execute(rec_stmt)).scalars().all()
        sent_count = sum(1 for r in recipients if r.status in ("sent", "delivered"))
        failed_count = sum(1 for r in recipients if r.status == "failed")
        delivered_count = sum(1 for r in recipients if r.status == "delivered")

        result.append({
            "id": m.id,
            "channel": m.channel,
            "body_en": m.body_en,
            "body_te": m.body_te,
            "audience": m.audience,
            "scheduled_at": m.scheduled_at.isoformat() if m.scheduled_at else None,
            "status": m.status,
            "created_at": m.created_at.isoformat() if m.created_at else None,
            "total_recipients": len(recipients),
            "sent_count": sent_count,
            "delivered_count": delivered_count,
            "failed_count": failed_count,
            "recipients_sample": [
                {
                    "phone": r.phone,
                    "language": r.language,
                    "status": r.status,
                    "sent_at": r.sent_at.isoformat() if r.sent_at else None,
                }
                for r in recipients[:10]
            ],
        })

    return result


@router.post("")
async def send_message(
    payload: MessageComposeRequest,
    admin: Admin = Depends(require_superadmin),
    db: AsyncSession = Depends(get_db),
):
    msg = Message(
        channel=payload.channel,
        template_id=payload.template_id,
        body_en=payload.body_en,
        body_te=payload.body_te,
        audience=payload.audience,
        status="sent",
        sent_by_admin_id=admin.id,
    )
    db.add(msg)
    await db.commit()
    await db.refresh(msg)

    # Dispatch to recipients
    dispatch_res = await dispatch_message(msg.id, db)

    await record_audit(
        db,
        "MESSAGE_BROADCAST",
        "message",
        msg.id,
        admin.id,
        admin.name,
        after={
            "channel": msg.channel,
            "sent": dispatch_res.get("sent_count", 0),
            "failed": dispatch_res.get("failed_count", 0),
        },
    )

    return {
        "success": True,
        "message_id": msg.id,
        "dispatched": dispatch_res,
    }


@router.get("/templates")
async def get_templates(
    admin: Admin = Depends(require_superadmin),
    db: AsyncSession = Depends(get_db),
):
    stmt = select(MessageTemplate).order_by(MessageTemplate.created_at.desc())
    templates = (await db.execute(stmt)).scalars().all()
    return [
        {
            "id": t.id,
            "name": t.name,
            "channel": t.channel,
            "body_en": t.body_en,
            "body_te": t.body_te,
            "created_at": t.created_at.isoformat() if t.created_at else None,
        }
        for t in templates
    ]


@router.post("/templates")
async def create_template(
    payload: dict = Body(...),
    admin: Admin = Depends(require_superadmin),
    db: AsyncSession = Depends(get_db),
):
    template = MessageTemplate(
        name=payload["name"],
        channel=payload.get("channel", "sms"),
        body_en=payload["body_en"],
        body_te=payload["body_te"],
        provider_template_id=payload.get("provider_template_id"),
    )
    db.add(template)
    await db.commit()
    await db.refresh(template)
    return {"id": template.id, "success": True}
