import abc
import logging
import httpx
from typing import Optional
from app.config import settings

logger = logging.getLogger("shopnex.sms")


class SmsProvider(abc.ABC):
    @abc.abstractmethod
    async def send_otp(self, phone: str, otp: str) -> bool:
        pass

    @abc.abstractmethod
    async def send_sms(self, phone: str, text: str, template_id: Optional[str] = None) -> bool:
        pass


class ConsoleSmsProvider(SmsProvider):
    async def send_otp(self, phone: str, otp: str) -> bool:
        logger.info(f"[SMS CONSOLE OTP] To: +91{phone} | Code: {otp} | Expiry: 5 mins")
        print(f"\n=======================================================")
        print(f"📱 [DEV SMS OTP] To: +91{phone}")
        print(f"🔑 OTP: {otp} (Valid for 5 mins)")
        print(f"=======================================================\n")
        return True

    async def send_sms(self, phone: str, text: str, template_id: Optional[str] = None) -> bool:
        logger.info(f"[SMS CONSOLE] To: +91{phone} | Text: {text}")
        print(f"\n=======================================================")
        print(f"📱 [DEV SMS] To: +91{phone}")
        print(f"💬 Message: {text}")
        print(f"=======================================================\n")
        return True


class Msg91Provider(SmsProvider):
    def __init__(self, auth_key: str, sender_id: str, dlt_te_id: str = ""):
        self.auth_key = auth_key
        self.sender_id = sender_id
        self.dlt_te_id = dlt_te_id

    async def send_otp(self, phone: str, otp: str) -> bool:
        try:
            async with httpx.AsyncClient(timeout=10.0) as client:
                url = "https://control.msg91.com/api/v5/otp"
                headers = {"authkey": self.auth_key}
                params = {
                    "template_id": settings.MSG91_OTP_TEMPLATE_ID or "default_otp",
                    "mobile": f"91{phone}",
                    "otp": otp,
                }
                resp = await client.post(url, headers=headers, params=params)
                data = resp.json()
                return data.get("type") == "success"
        except Exception as e:
            logger.error(f"MSG91 send_otp error: {e}")
            return False

    async def send_sms(self, phone: str, text: str, template_id: Optional[str] = None) -> bool:
        try:
            async with httpx.AsyncClient(timeout=10.0) as client:
                url = "https://control.msg91.com/api/v5/flow/"
                headers = {
                    "authkey": self.auth_key,
                    "content-type": "application/json",
                }
                payload = {
                    "template_id": template_id or self.dlt_te_id,
                    "short_url": "0",
                    "recipients": [
                        {
                            "mobiles": f"91{phone}",
                            "message": text,
                        }
                    ],
                }
                resp = await client.post(url, headers=headers, json=payload)
                data = resp.json()
                return data.get("type") == "success"
        except Exception as e:
            logger.error(f"MSG91 send_sms error: {e}")
            return False


def get_sms_provider() -> SmsProvider:
    if settings.SMS_PROVIDER == "msg91" and settings.MSG91_AUTH_KEY:
        return Msg91Provider(
            auth_key=settings.MSG91_AUTH_KEY,
            sender_id=settings.MSG91_SENDER_ID,
            dlt_te_id=settings.MSG91_DLT_TE_ID,
        )
    return ConsoleSmsProvider()
