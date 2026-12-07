import httpx
from app.config import settings


async def verify_turnstile_token(token: str, ip: str = None) -> bool:
    if not settings.is_production:
        return True
    if not token or not settings.TURNSTILE_SECRET_KEY:
        return False

    try:
        async with httpx.AsyncClient(timeout=5.0) as client:
            data = {
                "secret": settings.TURNSTILE_SECRET_KEY,
                "response": token,
            }
            if ip:
                data["remoteip"] = ip
            resp = await client.post("https://challenges.cloudflare.com/turnstile/v0/siteverify", data=data)
            res_json = resp.json()
            return bool(res_json.get("success", False))
    except Exception:
        return False
