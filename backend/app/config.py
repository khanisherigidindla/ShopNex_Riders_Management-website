import os
from typing import List
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )

    ENV: str = "development"
    OTP_TEST_MODE: bool = False
    OTP_TEST_CODE: str = ""

    # Database URL
    DATABASE_URL: str = "sqlite+aiosqlite:///./shopnex.db"

    # Secrets
    SESSION_SECRET: str = ""
    CSRF_SECRET: str = ""
    ENCRYPTION_KEY: str = ""

    # Super Admin Security
    ADMIN_SESSION_HOURS: int = 8
    ADMIN_LOCKOUT_MINUTES: int = 15
    ADMIN_MAX_FAILED_ATTEMPTS: int = 5
    ADMIN_IP_ALLOWLIST: str = ""

    # CORS
    CORS_ORIGINS: str = "http://localhost:5173,http://localhost:3000,http://127.0.0.1:5173"

    # Turnstile
    TURNSTILE_SECRET_KEY: str = ""

    # Providers
    SMS_PROVIDER: str = "console"
    MSG91_AUTH_KEY: str = ""
    MSG91_SENDER_ID: str = ""
    MSG91_DLT_TE_ID: str = ""
    MSG91_OTP_TEMPLATE_ID: str = ""

    WHATSAPP_PROVIDER: str = "console"
    WHATSAPP_PHONE_NUMBER_ID: str = ""
    WHATSAPP_ACCESS_TOKEN: str = ""

    EMAIL_PROVIDER: str = "console"
    RESEND_API_KEY: str = ""

    STORAGE_PROVIDER: str = "local"
    R2_ACCOUNT_ID: str = ""
    R2_ACCESS_KEY_ID: str = ""
    R2_SECRET_ACCESS_KEY: str = ""
    R2_BUCKET_NAME: str = ""
    R2_PUBLIC_URL: str = ""

    @property
    def cors_origins_list(self) -> List[str]:
        return [o.strip() for o in self.CORS_ORIGINS.split(",") if o.strip()]

    @property
    def admin_ip_allowlist(self) -> List[str]:
        return [ip.strip() for ip in self.ADMIN_IP_ALLOWLIST.split(",") if ip.strip()]

    @property
    def is_production(self) -> bool:
        return self.ENV.lower() == "production"


settings = Settings()
