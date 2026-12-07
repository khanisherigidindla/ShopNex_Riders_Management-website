from typing import Optional, List
from pydantic import BaseModel, EmailStr, Field


class AdminLoginRequest(BaseModel):
    email: EmailStr
    password: str = Field(..., min_length=1)


class Admin2faRequest(BaseModel):
    email: EmailStr
    code: str = Field(..., min_length=6, max_length=12)


class AdminSetupRequest(BaseModel):
    token: str
    password: str = Field(..., min_length=10)
    totp_code: str = Field(..., min_length=6, max_length=6)


class AdminChangePasswordRequest(BaseModel):
    old_password: str
    new_password: str = Field(..., min_length=10)


class OtpRequest(BaseModel):
    phone: str = Field(..., pattern=r"^[6-9]\d{9}$")
    purpose: str = "rider_login"


class OtpVerify(BaseModel):
    phone: str = Field(..., pattern=r"^[6-9]\d{9}$")
    code: str = Field(..., min_length=6, max_length=6)


class SessionInfo(BaseModel):
    id: str
    ip: Optional[str]
    user_agent: Optional[str]
    created_at: str
    last_seen_at: str
    is_current: bool = False
