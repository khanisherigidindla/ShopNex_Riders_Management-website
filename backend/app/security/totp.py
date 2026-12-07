import io
import base64
import hashlib
import secrets
from typing import List, Tuple
import pyotp
import qrcode
from cryptography.fernet import Fernet
from app.config import settings


def _get_fernet() -> Fernet:
    # Derive a 32-byte urlsafe base64 key from settings.ENCRYPTION_KEY
    key_bytes = hashlib.sha256(settings.ENCRYPTION_KEY.encode()).digest()
    b64_key = base64.urlsafe_b64encode(key_bytes)
    return Fernet(b64_key)


def generate_totp_secret() -> str:
    return pyotp.random_base32()


def encrypt_totp_secret(secret: str) -> str:
    f = _get_fernet()
    return f.encrypt(secret.encode()).decode()


def decrypt_totp_secret(encrypted_secret: str) -> str:
    f = _get_fernet()
    return f.decrypt(encrypted_secret.encode()).decode()


def get_totp_uri(secret: str, email: str) -> str:
    totp = pyotp.TOTP(secret)
    return totp.provisioning_uri(name=email, issuer_name="ShopNex Admin")


def get_totp_qr_data_url(secret: str, email: str) -> str:
    uri = get_totp_uri(secret, email)
    qr = qrcode.QRCode(
        version=1,
        box_size=6,
        border=2,
    )
    qr.add_data(uri)
    qr.make(fit=True)
    img = qr.make_image(fill_color="#14121F", back_color="#FFFFFF")
    buf = io.BytesIO()
    img.save(buf, format="PNG")
    buf.seek(0)
    b64_img = base64.b64encode(buf.getvalue()).decode()
    return f"data:image/png;base64,{b64_img}"


def verify_totp_code(secret: str, code: str) -> bool:
    if not secret or not code:
        return False
    totp = pyotp.TOTP(secret)
    # Allow 1 time-step window for slight clock drifts
    return bool(totp.verify(code.strip(), valid_window=1))


def hash_backup_code(code: str) -> str:
    return hashlib.sha256(code.strip().upper().encode()).hexdigest()


def generate_backup_codes(count: int = 8) -> Tuple[List[str], List[str]]:
    plain_codes = []
    hashed_codes = []
    for _ in range(count):
        # 8-character uppercase alphanumeric (e.g. 7A9B-4D2F)
        raw = secrets.token_hex(4).upper()
        formatted = f"{raw[:4]}-{raw[4:]}"
        plain_codes.append(formatted)
        hashed_codes.append(hash_backup_code(formatted))
    return plain_codes, hashed_codes


def verify_and_consume_backup_code(plain_code: str, hashed_codes: List[str]) -> Tuple[bool, List[str]]:
    target_hash = hash_backup_code(plain_code)
    if target_hash in hashed_codes:
        new_hashes = [h for h in hashed_codes if h != target_hash]
        return True, new_hashes
    return False, hashed_codes
