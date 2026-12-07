import abc
import logging
import httpx
from typing import Optional
from app.config import settings

logger = logging.getLogger("shopnex.email")


class EmailProvider(abc.ABC):
    @abc.abstractmethod
    async def send_email(self, to: str, subject: str, html_body: str) -> bool:
        pass


class ConsoleEmailProvider(EmailProvider):
    async def send_email(self, to: str, subject: str, html_body: str) -> bool:
        logger.info(f"[EMAIL CONSOLE] To: {to} | Subject: {subject}")
        print(f"\n=======================================================")
        print(f"📧 [DEV EMAIL] To: {to}")
        print(f"📌 Subject: {subject}")
        print(f"✉️ Body: {html_body[:200]}...")
        print(f"=======================================================\n")
        return True


class ResendEmailProvider(EmailProvider):
    def __init__(self, api_key: str):
        self.api_key = api_key

    async def send_email(self, to: str, subject: str, html_body: str) -> bool:
        try:
            url = "https://api.resend.com/emails"
            headers = {
                "Authorization": f"Bearer {self.api_key}",
                "Content-Type": "application/json",
            }
            payload = {
                "from": "ShopNex <notifications@shopnex.in>",
                "to": [to],
                "subject": subject,
                "html": html_body,
            }
            async with httpx.AsyncClient(timeout=10.0) as client:
                resp = await client.post(url, headers=headers, json=payload)
                return resp.status_code in (200, 201)
        except Exception as e:
            logger.error(f"Resend error: {e}")
            return False


def get_email_provider() -> EmailProvider:
    if settings.EMAIL_PROVIDER == "resend" and settings.RESEND_API_KEY:
        return ResendEmailProvider(settings.RESEND_API_KEY)
    return ConsoleEmailProvider()
