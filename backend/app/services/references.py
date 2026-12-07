import random
from typing import Type
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select


async def generate_unique_reference(
    db: AsyncSession,
    model: Type,
    column_attr,
    prefix: str = "SN-",
    digits: int = 6,
    max_attempts: int = 10,
) -> str:
    for _ in range(max_attempts):
        num = random.randint(10 ** (digits - 1), (10 ** digits) - 1)
        ref = f"{prefix}{num}"
        stmt = select(model).where(column_attr == ref)
        res = await db.execute(stmt)
        if res.scalar_one_or_none() is None:
            return ref

    # Fallback to 8 digits if 6 digits have collision
    num = random.randint(10000000, 99999999)
    return f"{prefix}{num}"
