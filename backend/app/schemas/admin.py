from typing import Optional, List, Any
from pydantic import BaseModel, Field, EmailStr


class RiderCreateRequest(BaseModel):
    name: str
    phone: str = Field(..., pattern=r"^[6-9]\d{9}$")
    email: Optional[EmailStr] = None
    city: str = "Hyderabad"
    vehicle: str = "bike"
    has_licence: bool = False
    has_smartphone: bool = True
    is_18_plus: bool = True
    tags: List[str] = Field(default_factory=list)
    preferred_area: str = "Uppal"
    experience: Optional[str] = None


class RiderUpdateRequest(BaseModel):
    name: Optional[str] = None
    email: Optional[EmailStr] = None
    city: Optional[str] = None
    vehicle: Optional[str] = None
    has_licence: Optional[bool] = None
    has_smartphone: Optional[bool] = None
    is_18_plus: Optional[bool] = None
    tags: Optional[List[str]] = None


class ApplicationStatusUpdateRequest(BaseModel):
    status: str
    note: Optional[str] = None
    send_sms: bool = False


class RiderDisableRequest(BaseModel):
    reason: str


class AddNoteRequest(BaseModel):
    body: str


class BulkActionRequest(BaseModel):
    rider_ids: List[str]
    action: str  # status, tag, disable, delete
    status: Optional[str] = None
    tag: Optional[str] = None


class LocationCreateUpdateRequest(BaseModel):
    name_en: str
    name_te: str
    city: str = "Hyderabad"
    status: str = "open"
    note_en: Optional[str] = None
    note_te: Optional[str] = None
    image_url: Optional[str] = None
    capacity: int = 50
    sort_order: int = 0


class AssociateStatusUpdateRequest(BaseModel):
    status: str  # pending, approved, rejected


class MessageComposeRequest(BaseModel):
    channel: str = "sms"  # sms, whatsapp
    template_id: Optional[str] = None
    body_en: str
    body_te: str
    audience: dict = Field(default_factory=dict)
    scheduled_at: Optional[str] = None


class AdCreateUpdateRequest(BaseModel):
    title_en: str
    title_te: str
    image_url: Optional[str] = None
    link_url: str
    partner: str = "Amazon"
    slots: List[str] = Field(default_factory=lambda: ["top_banner"])
    pages: List[str] = Field(default_factory=lambda: ["*"])
    priority: int = 5
    is_active: bool = True


class SuperAdminInviteRequest(BaseModel):
    name: str
    email: EmailStr


class SettingsUpdateRequest(BaseModel):
    brand_name: Optional[str] = None
    brand_subtitle: Optional[str] = None
    phone: Optional[str] = None
    whatsapp: Optional[str] = None
    email: Optional[str] = None
    address: Optional[str] = None
    announcement_en: Optional[str] = None
    announcement_te: Optional[str] = None
    sms_notifications_enabled: Optional[bool] = None
    whatsapp_notifications_enabled: Optional[bool] = None
    maintenance_mode: Optional[bool] = None


class PrivacyEraseRequest(BaseModel):
    phone: str = Field(..., pattern=r"^[6-9]\d{9}$")

