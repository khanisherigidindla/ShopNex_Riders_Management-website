from typing import Optional, Any
from sqlalchemy.ext.asyncio import AsyncSession
from app.models import AuditLog


async def record_audit(
    db: AsyncSession,
    action: str,
    entity: str,
    entity_id: Optional[str] = None,
    admin_id: Optional[str] = None,
    admin_name: Optional[str] = None,
    before: Optional[Any] = None,
    after: Optional[Any] = None,
    ip: Optional[str] = None,
    user_agent: Optional[str] = None,
) -> AuditLog:
    log = AuditLog(
        action=action,
        entity=entity,
        entity_id=entity_id,
        admin_id=admin_id,
        admin_name=admin_name or ("Super Admin" if admin_id else None),
        before=before,
        after=after,
        ip=ip,
        user_agent=user_agent,
    )
    db.add(log)
    await db.commit()
    return log
