import secrets
import hashlib
from datetime import datetime, timezone, timedelta
from typing import Optional
from fastapi import Response
from app.config import settings

SESSION_COOKIE_NAME = "shopnex_session"
CSRF_HEADER_NAME = "X-CSRF-Token"


def generate_session_token() -> str:
    return secrets.token_urlsafe(32)


def hash_token(token: str) -> str:
    return hashlib.sha256(token.encode()).hexdigest()


def generate_csrf_token() -> str:
    return secrets.token_hex(32)


def set_session_cookie(
    response: Response,
    token: str,
    max_age_seconds: int = 8 * 3600,
) -> None:
    response.set_cookie(
        key=SESSION_COOKIE_NAME,
        value=token,
        max_age=max_age_seconds,
        httponly=True,
        secure=settings.is_production,
        samesite="lax",
        path="/",
    )


def clear_session_cookie(response: Response) -> None:
    response.delete_cookie(
        key=SESSION_COOKIE_NAME,
        httponly=True,
        secure=settings.is_production,
        samesite="lax",
        path="/",
    )
