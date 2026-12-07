from typing import Optional, List
from pydantic import BaseModel, Field, EmailStr


class ApplicationCreateRequest(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    phone: str = Field(..., pattern=r"^[6-9]\d{9}$")
    preferred_area: str = Field(..., min_length=2, max_length=100)
    vehicle: str = Field("bike", max_length=50)
    has_licence: bool = False
    has_smartphone: bool = True
    is_18_plus: bool = True
    experience: Optional[str] = None
    extra_info: Optional[str] = None
    source: str = "website"
    referral_code: Optional[str] = None
    turnstile_token: Optional[str] = None


class AssociateSignupRequest(BaseModel):
    role: str = Field("recruitment", pattern=r"^(coordinator|recruitment)$")
    name: str = Field(..., min_length=2, max_length=100)
    phone: str = Field(..., pattern=r"^[6-9]\d{9}$")
    email: Optional[EmailStr] = None
    city: str = "Hyderabad"
    background: Optional[str] = None
    turnstile_token: Optional[str] = None


class FranchiseEnquiryRequest(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    phone: str = Field(..., min_length=10, max_length=15)
    email: Optional[EmailStr] = None
    city: str = "Hyderabad"
    preferred_location: str
    experience: str
    investment_range: str
    facility: str
    message: Optional[str] = None
    turnstile_token: Optional[str] = None


class SupportTicketRequest(BaseModel):
    category: str
    name: str
    phone: Optional[str] = None
    email: Optional[EmailStr] = None
    message: str
    turnstile_token: Optional[str] = None


class ContactMessageRequest(BaseModel):
    name: str
    email: Optional[EmailStr] = None
    phone: Optional[str] = None
    message: str
    turnstile_token: Optional[str] = None


class WaitlistRequest(BaseModel):
    location_id: str
    phone: str = Field(..., pattern=r"^[6-9]\d{9}$")
    turnstile_token: Optional[str] = None
