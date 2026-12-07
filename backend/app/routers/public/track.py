from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func
from app.db import get_db
from app.models import Application, ApplicationStatusHistory, Associate

router = APIRouter(prefix="/track", tags=["public-track"])


@router.get("/application/{ref}")
async def track_application(ref: str, db: AsyncSession = Depends(get_db)):
    clean_ref = ref.strip().upper()
    stmt = select(Application).where(Application.reference == clean_ref)
    res = await db.execute(stmt)
    app = res.scalar_one_or_none()
    if not app:
        raise HTTPException(status_code=404, detail="Application reference not found")

    # Fetch status history
    hist_stmt = (
        select(ApplicationStatusHistory)
        .where(ApplicationStatusHistory.application_id == app.id)
        .order_by(ApplicationStatusHistory.created_at.asc())
    )
    hist_res = await db.execute(hist_stmt)
    history = hist_res.scalars().all()

    # STRICTLY NO PII RETURNED: only reference, status, area, dates, and stage timeline!
    return {
        "found": True,
        "reference": app.reference,
        "status": app.status,
        "area": app.preferred_area,
        "created_at": app.created_at.isoformat() if app.created_at else None,
        "timeline": [
            {
                "id": h.id,
                "from_status": h.from_status,
                "to_status": h.to_status,
                "note": h.note,
                "created_at": h.created_at.isoformat() if h.created_at else None,
            }
            for h in history
        ],
    }


@router.get("/associate/{code}")
async def track_associate(code: str, db: AsyncSession = Depends(get_db)):
    clean_code = code.strip().upper()
    stmt = select(Associate).where(Associate.code == clean_code, Associate.deleted_at.is_(None))
    res = await db.execute(stmt)
    assoc = res.scalar_one_or_none()
    if not assoc:
        raise HTTPException(status_code=404, detail="Associate code not found")

    count_stmt = select(func.count(Application.id)).where(Application.referral_associate_id == assoc.id)
    count_res = await db.execute(count_stmt)
    ref_count = count_res.scalar_one()

    # Masked result, no phone/email leaked
    return {
        "found": True,
        "associate": {
            "code": assoc.code,
            "role": assoc.role,
            "status": assoc.status,
        },
        "referral_count": ref_count,
    }
