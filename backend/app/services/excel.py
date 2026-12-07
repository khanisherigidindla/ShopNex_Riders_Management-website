import io
import re
from datetime import datetime, timezone
from typing import List, Dict, Any, Tuple
import openpyxl
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.models import Rider, Application
from app.services.references import generate_unique_reference

PHONE_REGEX = re.compile(r"^[6-9]\d{9}$")


def export_riders_xlsx(riders: List[Rider], applications_map: Dict[str, Application]) -> bytes:
    wb = openpyxl.Workbook()
    ws = wb.active
    ws.title = "ShopNex Riders"

    headers = [
        "Reference",
        "Full Name",
        "Phone",
        "City",
        "Preferred Area",
        "Vehicle",
        "Has Licence",
        "Has Smartphone",
        "18+",
        "Status",
        "Active",
        "Tags",
        "Applied Date",
    ]

    header_font = Font(name="Calibri", size=11, bold=True, color="FFFFFF")
    header_fill = PatternFill(start_color="5B3DF5", end_color="5B3DF5", fill_type="solid")
    center_align = Alignment(horizontal="center", vertical="center")
    border_thin = Border(
        left=Side(style="thin", color="E2E8F0"),
        right=Side(style="thin", color="E2E8F0"),
        top=Side(style="thin", color="E2E8F0"),
        bottom=Side(style="thin", color="E2E8F0"),
    )

    ws.append(headers)
    for cell in ws[1]:
        cell.font = header_font
        cell.fill = header_fill
        cell.alignment = center_align

    for r in riders:
        app = applications_map.get(r.id)
        ref = app.reference if app else "—"
        area = app.preferred_area if app else "—"
        status = app.status if app else "—"
        applied_at = app.created_at.strftime("%Y-%m-%d %H:%M") if app and app.created_at else r.created_at.strftime("%Y-%m-%d %H:%M")

        row = [
            ref,
            r.name,
            r.phone,
            r.city,
            area,
            r.vehicle.capitalize() if r.vehicle else "None",
            "Yes" if r.has_licence else "No",
            "Yes" if r.has_smartphone else "No",
            "Yes" if r.is_18_plus else "No",
            status,
            "Active" if r.is_active else "Disabled",
            ", ".join(r.tags) if r.tags else "",
            applied_at,
        ]
        ws.append(row)

    # Style data rows and auto-fit columns
    for row in ws.iter_rows(min_row=2):
        for cell in row:
            cell.border = border_thin
            cell.alignment = Alignment(vertical="center")

    for col in ws.columns:
        max_len = max(len(str(cell.value or "")) for cell in col)
        col_letter = openpyxl.utils.get_column_letter(col[0].column)
        ws.column_dimensions[col_letter].width = max(max_len + 3, 12)

    buf = io.BytesIO()
    wb.save(buf)
    return buf.getvalue()


def generate_import_template_xlsx() -> bytes:
    wb = openpyxl.Workbook()
    ws = wb.active
    ws.title = "Import Template"

    headers = [
        "Full Name *",
        "Phone (10 digits) *",
        "Preferred Area *",
        "Vehicle (Bike/Scooter/Bicycle/None/Car) *",
        "Has Licence (Yes/No)",
        "Has Smartphone (Yes/No)",
        "Experience (None/6m/1y/2y+)",
        "Tags (comma separated)",
    ]

    header_font = Font(name="Calibri", size=11, bold=True, color="FFFFFF")
    header_fill = PatternFill(start_color="5B3DF5", end_color="5B3DF5", fill_type="solid")
    ws.append(headers)
    for cell in ws[1]:
        cell.font = header_font
        cell.fill = header_fill

    # Sample rows
    ws.append(["Ravi Kumar", "9876543210", "Uppal", "Bike", "Yes", "Yes", "1 year delivery", "Night Shift, Has Bike"])
    ws.append(["Suresh Babu", "9848022334", "Kukatpally", "Scooter", "Yes", "Yes", "6 months", "Immediate Joiner"])

    for col in ws.columns:
        col_letter = openpyxl.utils.get_column_letter(col[0].column)
        ws.column_dimensions[col_letter].width = 24

    buf = io.BytesIO()
    wb.save(buf)
    return buf.getvalue()


async def preview_import_riders_xlsx(content: bytes, db: AsyncSession) -> Dict[str, Any]:
    wb = openpyxl.load_workbook(io.BytesIO(content), data_only=True)
    ws = wb.active

    rows = list(ws.iter_rows(values_only=True))
    if not rows or len(rows) < 2:
        return {
            "total_rows": 0,
            "valid_rows": [],
            "duplicate_rows": [],
            "invalid_rows": [],
            "can_commit": False,
        }

    valid_rows = []
    duplicate_rows = []
    invalid_rows = []
    seen_phones = set()

    for idx, row in enumerate(rows[1:], start=2):
        if not any(row):
            continue  # skip completely blank rows

        name = str(row[0] or "").strip()
        raw_phone = str(row[1] or "").replace(" ", "").replace("+91", "").replace("-", "").strip()
        area = str(row[2] or "").strip()
        vehicle = str(row[3] or "none").strip().lower()
        has_licence = str(row[4] or "no").strip().lower() in ("yes", "y", "true", "1")
        has_smartphone = str(row[5] or "yes").strip().lower() in ("yes", "y", "true", "1")
        experience = str(row[6] or "").strip()
        tags_raw = str(row[7] or "").strip()
        tags = [t.strip() for t in tags_raw.split(",") if t.strip()]

        errors = []
        if not name:
            errors.append("Name is required")
        if not PHONE_REGEX.match(raw_phone):
            errors.append("Invalid phone number (must be 10 digits starting 6-9)")
        if not area:
            errors.append("Area is required")

        if errors:
            invalid_rows.append({
                "row_number": idx,
                "name": name,
                "phone": raw_phone,
                "errors": errors,
            })
            continue

        if raw_phone in seen_phones:
            duplicate_rows.append({
                "row_number": idx,
                "name": name,
                "phone": raw_phone,
                "reason": "Duplicate phone number in spreadsheet",
            })
            continue

        # Check DB for existing phone
        stmt = select(Rider).where(Rider.phone == raw_phone)
        res = await db.execute(stmt)
        if res.scalar_one_or_none():
            duplicate_rows.append({
                "row_number": idx,
                "name": name,
                "phone": raw_phone,
                "reason": "Rider already exists in database with this phone",
            })
            continue

        seen_phones.add(raw_phone)
        valid_rows.append({
            "row_number": idx,
            "name": name,
            "phone": raw_phone,
            "area": area,
            "vehicle": vehicle if vehicle in ("bike", "scooter", "bicycle", "car", "none", "other") else "bike",
            "has_licence": has_licence,
            "has_smartphone": has_smartphone,
            "experience": experience,
            "tags": tags,
        })

    return {
        "total_rows": len(valid_rows) + len(duplicate_rows) + len(invalid_rows),
        "valid_count": len(valid_rows),
        "duplicate_count": len(duplicate_rows),
        "invalid_count": len(invalid_rows),
        "valid_rows": valid_rows,
        "duplicate_rows": duplicate_rows,
        "invalid_rows": invalid_rows,
        "can_commit": len(valid_rows) > 0,
    }


async def commit_import_riders(valid_rows: List[Dict[str, Any]], admin_id: str, db: AsyncSession) -> int:
    count = 0
    for item in valid_rows:
        rider = Rider(
            name=item["name"],
            phone=item["phone"],
            city="Hyderabad",
            vehicle=item["vehicle"],
            has_licence=item["has_licence"],
            has_smartphone=item["has_smartphone"],
            is_18_plus=True,
            tags=item["tags"],
            created_by_admin_id=admin_id,
        )
        db.add(rider)
        await db.flush()

        ref = await generate_unique_reference(db, Application, Application.reference, prefix="SN-", digits=6)
        app = Application(
            reference=ref,
            rider_id=rider.id,
            preferred_area=item["area"],
            experience=item.get("experience", ""),
            source="website",
            status="New Application",
        )
        db.add(app)
        count += 1

    await db.commit()
    return count
