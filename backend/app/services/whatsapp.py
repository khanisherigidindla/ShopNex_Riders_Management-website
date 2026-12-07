import abc
import urllib.parse
import logging
import httpx
from typing import Optional
from app.config import settings

logger = logging.getLogger("shopnex.whatsapp")

WHATSAPP_NUMBER = "919866624735"


def generate_whatsapp_click_url(
    context: str = "general",
    lang: str = "en",
    area: str = "",
    ref: str = "",
    city: str = "",
    custom_text: str = "",
) -> str:
    if custom_text:
        msg = custom_text
    elif context == "area":
        if lang == "te":
            msg = f"నమస్కారం ShopNex, {area or 'హైదరాబాద్'}లో డెలివరీ ఉద్యోగానికి దరఖాస్తు చేయాలనుకుంటున్నాను."
        else:
            msg = f"Hi ShopNex, I want to apply for a delivery job in {area or 'Hyderabad'}."
    elif context == "support":
        if lang == "te":
            msg = f"నమస్కారం ShopNex, నా దరఖాస్తు {ref or ''} గురించి సహాయం కావాలి."
        else:
            msg = f"Hi ShopNex, I need help with my application {ref or ''}."
    elif context == "franchise":
        if lang == "te":
            msg = f"నమస్కారం ShopNex, {city or 'హైదరాబాద్'}లో ఫ్రాంచైజ్ పట్ల ఆసక్తి ఉంది."
        else:
            msg = f"Hi ShopNex, I'm interested in a franchise in {city or 'Hyderabad'}."
    else:
        if lang == "te":
            msg = "నమస్కారం ShopNex, నాకు ఒక సందేహం ఉంది."
        else:
            msg = "Hi ShopNex, I have a question."

    encoded = urllib.parse.quote(msg)
    return f"https://wa.me/{WHATSAPP_NUMBER}?text={encoded}"


class WhatsAppProvider(abc.ABC):
    @abc.abstractmethod
    async def send_message(self, phone: str, text: str, template_name: Optional[str] = None) -> bool:
        pass


class ConsoleWhatsAppProvider(WhatsAppProvider):
    async def send_message(self, phone: str, text: str, template_name: Optional[str] = None) -> bool:
        logger.info(f"[WHATSAPP CONSOLE] To: +91{phone} | Msg: {text}")
        print(f"\n=======================================================")
        print(f"💬 [DEV WHATSAPP] To: +91{phone}")
        print(f"📝 Text: {text}")
        print(f"=======================================================\n")
        return True


class CloudApiProvider(WhatsAppProvider):
    def __init__(self, phone_number_id: str, access_token: str):
        self.phone_number_id = phone_number_id
        self.access_token = access_token

    async def send_message(self, phone: str, text: str, template_name: Optional[str] = None) -> bool:
        try:
            url = f"https://graph.facebook.com/v19.0/{self.phone_number_id}/messages"
            headers = {
                "Authorization": f"Bearer {self.access_token}",
                "Content-Type": "application/json",
            }
            payload = {
                "messaging_product": "whatsapp",
                "recipient_type": "individual",
                "to": f"91{phone}",
                "type": "text",
                "text": {"preview_url": False, "body": text},
            }
            async with httpx.AsyncClient(timeout=10.0) as client:
                resp = await client.post(url, headers=headers, json=payload)
                return resp.status_code in (200, 201)
        except Exception as e:
            logger.error(f"WhatsApp Cloud API error: {e}")
            return False


def get_whatsapp_provider() -> WhatsAppProvider:
    if (
        settings.WHATSAPP_PROVIDER == "cloud_api"
        and settings.WHATSAPP_PHONE_NUMBER_ID
        and settings.WHATSAPP_ACCESS_TOKEN
    ):
        return CloudApiProvider(
            phone_number_id=settings.WHATSAPP_PHONE_NUMBER_ID,
            access_token=settings.WHATSAPP_ACCESS_TOKEN,
        )
    return ConsoleWhatsAppProvider()
