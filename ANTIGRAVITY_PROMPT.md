# ShopNex v2 — End-to-End Build Prompt (for Antigravity)

> Copy this whole file into Antigravity as the task. It is self-contained: it explains the business, the existing website, everything learned so far, and exactly what to build. **Build the backend first, then the frontend.**

---

## 0. Project history (context from planning sessions)

- **Who:** Kanish, a freelance full-stack engineer, was asked (via a family contact) to take an existing ShopNex rider-recruitment website "to the next level", deploy it, and hand it to the real client.
- **Inputs given:** the live preview URL `https://shopnex-riders--5r391ixk.preview.emergentagent.com/` and 17 screenshots in `Templates/` (home, jobs, area page, apply form + success, associate, franchise, support, training, about, contact, FAQ, track, privacy, terms, "More" menu).
- **Audit done (with Claude):**
  - The live site was opened in a real Chromium browser on every page, at desktop 1366px and mobile 390px, in English and Telugu.
  - All 46 frontend source files served by the preview's Vite dev server were downloaded and read.
  - The public API (`/api/settings`, `/api/locations`) was queried.
  - Results are in §2–§3.
- **Decisions made by Kanish:**
  1. Stack: **React + TypeScript** frontend with animations (Framer Motion); **Python** backend (FastAPI).
  2. **Only one admin type: Super Admin**, with ALL features. There are no Admin/Staff/Coordinator roles.
  3. The admin login must **not be visible** on the public site, and must be secure.
  4. Riders log in with **mobile number + OTP**.
  5. Contact details stay **exactly the same** as the existing site.
  6. **Completely new UI and colours.** Do not reuse the old navy/sky-blue look.
  7. Must be **mobile-friendly and desktop-friendly**, very simple for low-literacy users.
  8. **Correct Telugu**: no spelling mistakes; there is a language toggle in the top bar.
  9. **Ads** (Amazon, Meesho, etc.): closable and clickable, managed by the Super Admin.
  10. The Super Admin can **message riders** (SMS / WhatsApp).
  11. Deploy to production and hand over with the Super Admin credentials created professionally.
- Earlier planning docs in this folder: `SHOPNEX_BUILD_PROMPT.md` (detailed spec, multi-role version). **This file supersedes it: Super Admin only.**

---

## 1. What ShopNex is

ShopNex is a **delivery-rider recruitment and rider-management business in Hyderabad (Andhra Pradesh & Telangana)**. It does **not** deliver orders. It recruits riders for last-mile delivery platforms, area by area, builds a referral network (Area Coordinators and Recruitment Associates), takes franchise enquiries, and supports riders.

**Users**
| User | What they do |
|---|---|
| **Rider / applicant** (often low-literacy, phone-only, Telugu-first) | Find an open area → apply in 2 minutes → log in by OTP → see status → get help |
| **Associate** (Area Coordinator or Recruitment Associate) | Sign up → get an Associate ID + referral link/QR → OTP login → see referrals |
| **Franchise prospect** | Send an enquiry |
| **Super Admin** (business owner; the only admin) | Controls everything |

**Theme:** *"Trusted work, simple steps."* It should feel warm, local, honest and energetic, with big buttons, few words and clear icons.

**Results wanted:**
1. Riders apply and track without confusion, in correct Telugu or English, on any phone.
2. The owner runs the whole business from one secure dashboard, without a developer.
3. Zero data leaks.
4. A premium new look with smooth animation, fast on cheap Android phones.
5. Extra revenue from ads.

### Fixed business details (DO NOT CHANGE)
| Item | Value |
|---|---|
| Brand | ShopNex · Hyderabad |
| Phone | +91 98666 24735 |
| WhatsApp | +91 98666 24735 |
| Email | shopnexhyd@gmail.com |
| Address | Hyderabad, Telangana, India |
| Announcement bar | "Now recruiting in AP & TG – apply free!" |

These values are seeded into DB settings and are **editable by the Super Admin**. Never hard-code them in components.

**WhatsApp click-to-chat:** `https://wa.me/919866624735?text=<urlencoded>` with a pre-filled message in the current language:
| Context | English | Telugu |
|---|---|---|
| General / Contact | Hi ShopNex, I have a question. | నమస్కారం ShopNex, నాకు ఒక సందేహం ఉంది. |
| Area page | Hi ShopNex, I want to apply for a delivery job in {Area}. | నమస్కారం ShopNex, {Area}లో డెలివరీ ఉద్యోగానికి దరఖాస్తు చేయాలనుకుంటున్నాను. |
| Support | Hi ShopNex, I need help with my application {SN-xxxxxx}. | నమస్కారం ShopNex, నా దరఖాస్తు {SN-xxxxxx} గురించి సహాయం కావాలి. |
| Franchise | Hi ShopNex, I'm interested in a franchise in {City}. | నమస్కారం ShopNex, {City}లో ఫ్రాంచైజ్ పట్ల ఆసక్తి ఉంది. |

---

## 2. The existing website (reference: keep the content, replace the design)

**Existing stack:** React + TS + Vite + Tailwind/shadcn + TanStack Query, and a FastAPI backend. It runs on a temporary Vite dev server. Navy `#0B1220`-ish background, sky-blue `#0EA5E9`-ish accents (**do not reuse**).

**Header:**
- An announcement bar.
- Logo "ShopNex / HYDERABAD".
- Nav: Delivery Jobs · Become an Associate · Franchise · Rider Support · Training & Safety · About Us · More ▾ (Contact Us, FAQ, Track Status, Privacy Policy, Terms & Conditions).
- An EN | తెలుగు toggle and an "Apply Now" button.

**Footer:**
- Brand blurb: "ShopNex connects delivery professionals with last-mile delivery opportunities in Hyderabad and beyond — with simple applications, honest information and local support."
- Trust note.
- Quick links and Company links.
- Address and email.
- © 2026, and an "Admin Dashboard" button (**remove in v2**).

### Pages and content to carry over
1. **Home `/`**
   - Badge "Delivery Workforce Network • Hyderabad".
   - H1 "Connecting People. Powering Deliveries. Creating Opportunities."
   - Sub: "ShopNex helps people discover delivery opportunities, join our recruitment network, and build new business opportunities through last-mile workforce coordination."
   - CTAs: Find Delivery Jobs / Franchise Enquiry.
   - Trust: Free to apply · 2-minute application · Help in English & Telugu.
   - "What do you want to do today?" with 4 cards (Find Delivery Jobs, Become a ShopNex Associate, Explore Franchise Opportunities, Rider Help & Support).
   - "How it works": 1 Choose your area, 2 Apply in 2 minutes ("No fees. No documents needed to apply."), 3 Our team contacts you.
   - "Recruitment areas" (live list).
   - "Why riders choose ShopNex": Genuine openings only / Simple for everyone / Local support.
   - CTA "Ready to get started?"
2. **Delivery Jobs `/jobs`:** search "Search your area (e.g. Uppal)...", filters All/Open/Paused/Closed, area cards (name, city, status pill, public note, "View & Apply", or a disabled "Status" button when paused).
3. **Area page `/jobs/:id`:**
   - Status box (open/paused/closed message), public note, "Share this recruitment page".
   - **Application form:** Full name*, Mobile*, Preferred working area*, Vehicle availability & type* (None / Bicycle / Bike-Motorcycle / Scooter / Car / Other), I am 18+*, I have a valid driving licence, I have a smartphone, Previous delivery experience, Additional information, Consent*.
   - Success: "Application received!" with the reference **SN-######**, "Track your application" and "Submit another application".
4. **Become an Associate `/associate`:**
   - Two role cards: **Area Coordinator** (identify workforce needs, connect job seekers, support recruitment) and **Recruitment Associate** (share approved referral link/QR, refer job seekers, track with Associate ID).
   - Form: role*, Full name*, Mobile*, Email, City (default Hyderabad), Background/occupation, Consent*.
   - Disclaimer: "Joining as an associate is not a job offer, employment, or a promise of income…"
   - Guidelines box.
   - Success gives **SNA-######** and a referral link `?ref=SNA-xxxxxx`.
5. **Franchise `/franchise`:**
   - 4 steps: Send enquiry → Team discussion → Evaluation → Decision.
   - Two disclaimers (no guarantee; independent of third-party platforms).
   - Form: Full name*, Mobile*, Email, City, Preferred city & location*, Business experience*, Investment range (Prefer not to say / Below ₹1 lakh / ₹1–5 lakh / ₹5–25 lakh / Above ₹25 lakh), Office/facility availability* (Own office / Rented office / Not available now / Planning to arrange), Message, Consent*.
   - Buttons: "Submit" and "Email ShopNex".
6. **Rider Support `/support`:**
   - WhatsApp us / Call us.
   - 6 categories: Registration guidance, Application follow-up, Onboarding assistance, General questions, Complaints, Feedback.
   - Form: Type*, Name*, Mobile, Email, Message*, Consent*.
   - Notes: platform-app issues go to the platform's support; you can also ask your local area coordinator.
7. **Training & Safety `/training`:**
   - Disclaimer (general guidance, not certification).
   - 8 cards: Road safety; Helmet & protective equipment; Traffic rules; Parcel handling; Customer communication; Professional behaviour; Basic delivery app guidance; Emergency awareness ("In an accident, call 108 and inform the ShopNex support team").
8. **About `/about`:**
   - Description.
   - Vision ("A trusted network where every person who wants a delivery opportunity can find one fairly and easily.")
   - Mission ("Make recruitment simple, support local workforce coordination, and stand by riders with honest guidance.")
   - Commitments: Transparency, Responsible recruitment, Rider support.
   - **ShopNex does:** recruit and coordinate the delivery workforce; support associates and coordinators; guide riders.
   - **ShopNex does not:** charge fees; guarantee jobs/income/activation; share platforms' confidential terms.
9. **Contact `/contact`:** dark contact card (address, Email ShopNex, Call us · +91 9866624735, WhatsApp us) and a "Send a message" form (Name*, Email, Mobile, Message*).
10. **FAQ `/faq`:** 10 accordion items, all of which must be kept:
    - fee to apply?
    - what do I need?
    - what happens next?
    - job guarantee?
    - Area Coordinator?
    - Recruitment Associate?
    - franchise?
    - app not working?
    - which areas?
    - bank details/OTP?
11. **Privacy `/privacy`:** What we collect / How we use it / Who can see it / Cookies & language / Data safety / Contact & deletion.
12. **Terms `/terms`:** About these terms / Applications / Franchise enquiries / No fees / Associates / Third-party platforms / Contact.
13. **Track `/track`:** "Track your application" (SN-######) and "Associate portal" (SNA-######).
14. **Admin `/admin` (existing):**
    - Header "ShopNex Admin — Recruitment control centre".
    - Tabs: Overview (KPIs: total applications, open locations, associates, open tickets; bars: applications by status, recruitment sources), Locations, Applications, Associates, Franchise, Support, Messages, Content & Settings.

**Existing statuses**
- Application: New Application → Contacted → Documents Pending → Platform Verification → Activated / Closed-Not Proceeding.
- Associate: Pending Review / Approved / Rejected.
- Support: New / In Progress / Resolved.
- Franchise: New / Contacted / In Discussion / Closed.

**Sources:** Website, Instagram, WhatsApp, QR Code, Associate Referral, Friend/Family, Other.

---

## 3. Problems found in the existing site (fix all)

**🔴 Security**
1. `/admin` is **open to anyone** (it shows "Open access — add login before launch").
2. Admin APIs (`/api/admin/stats`, `/api/applications`) return **rider names and phone numbers without authentication**.
3. An "Admin Dashboard" link sits in the public footer.
4. No rate limiting or CAPTCHA on forms.
5. Runs on a dev server: source is downloadable and the URL is temporary.

**🟠 Functional**
6. No rider login/accounts.
7. No rider add/edit/disable/delete, export, notes or bulk actions.
8. No admin users, 2FA or audit log.
9. No SMS/WhatsApp messaging or confirmations.
10. Test data is live ("Tier1 Smoke Area", "Tier1 Paused Area", test application SN-246445).
11. Meta tags are injected only by JS, so WhatsApp/Google previews are blank.
12. The footer says "never asks for OTPs on this website". Reword it for OTP login.

**🟡 UI**
13. "I have a valid driving licence" checkbox **duplicated** on the apply form.
14. Contact Submit and Track Check buttons look disabled.
15. Area names have no casing rule ("vidyanagar").
16. In Telugu, nav labels wrap onto 2 lines on desktop, and the announcement, area names and hero chip stay English.
17. The hero "Application status" card is static decoration.
18. 8 nav items is too many.
19. Generic template look.

**🔤 Telugu errors to fix**
| Current (wrong) | Correct |
|---|---|
| …అడ్మిన్ టీమ్ ధరఖాస్తు చేసి నిర్ధారిస్తుంది | …మా అడ్మిన్ టీమ్ తనిఖీ చేసి నిర్ధారిస్తుంది |
| ప్రారంభించడానికి సిద్ధారా? | ప్రారంభించడానికి సిద్ధంగా ఉన్నారా? |
| వ్యాపారవేత్త ఆ? | మీకు వ్యాపారం ఉందా? |
| రిక్రూట్‌మెంట్ ఓపెన్ ఆ లేదో | రిక్రూట్‌మెంట్ ఓపెన్‌గా ఉందో లేదో |
| ఫ్రాంఛైజీ (franchisee) | ఫ్రాంచైజ్ |
| సామాన్య ప్రశ్నలు (FAQ) | తరచుగా అడిగే ప్రశ్నలు |
| నిబంధనలు (Terms & Conditions) | నిబంధనలు & షరతులు |
| కాదు (No) | లేదు |
| మూసివేయి | మూసివేయండి |
| పాజ్‌డ్ / క్లోజ్‌డ్ | తాత్కాలికంగా ఆపబడింది / మూసివేయబడింది |
| మీ దరఖాస్తు ఏం జరిగిందో | మీ దరఖాస్తుకు ఏమైందో |
| …గంభీరంగా తీసుకుంటాము | …తీవ్రంగా పరిగణిస్తాము |

**Telugu glossary (use consistently):**
- దరఖాస్తు = application
- రైడర్ = rider
- ప్రాంతం = area
- స్థితి = status
- సహాయం = support/help
- ఫ్రాంచైజ్ = franchise

Keep the words ShopNex, WhatsApp and OTP in English. Use polite "-ండి" forms and simple spoken Telugu.

**100% of UI strings must exist in `te.json`.** Add a CI check that fails on missing keys. Admin-entered content has `_en` + `_te` fields.

---

## 4. Tech stack (use exactly this)

**Backend (`/backend`)**
- Python 3.12, **FastAPI**, Pydantic v2, **SQLAlchemy 2.0 (async)** + **Alembic**, **PostgreSQL 16** (asyncpg).
- Auth:
  - **Argon2id** (`argon2-cffi`) password hashing;
  - server-side sessions in an **httpOnly Secure SameSite=Lax cookie** + CSRF double-submit token;
  - **TOTP 2FA** (`pyotp`).
- `slowapi` rate limiting. **Cloudflare Turnstile** verification on public forms.
- SMS: **MSG91** (OTP + bulk; DLT templates), behind an `SmsProvider` interface with a `ConsoleSmsProvider` for dev.
- WhatsApp: **WhatsApp Business Cloud API** behind a `WhatsAppProvider` interface (+ console provider for dev). The fallback is click-to-chat links.
- Email: Resend (or SMTP) behind an interface.
- `openpyxl` for Excel import/export. Cloudflare R2 (S3 API via `boto3`) for images. Pillow to resize to WebP.
- pytest + httpx `AsyncClient`. Ruff + mypy.

**Frontend (`/frontend`)**
- **React 18 + TypeScript (strict) + Vite**, **Tailwind CSS** + **shadcn/ui** (Radix), **Framer Motion**.
- TanStack Query, TanStack Table, React Router v6, React Hook Form + Zod, **i18next** (`en.json`, `te.json`).
- Recharts, Sonner, Lucide icons, react-helmet-async, `vite-plugin-pwa`, and pre-rendering of public routes (e.g. `vite-react-ssg`).
- Vitest + Testing Library, Playwright. ESLint + Prettier.

**Infra**
- Docker Compose for local dev (postgres + api + web).
- Production: **Vercel** (web) · **Render/Railway** (API, Docker) · **Neon** (Postgres, daily backups) · Cloudflare DNS + R2 · Sentry · UptimeRobot · GitHub Actions CI.

---

## 5. Repository structure

```
shopnex/
├── README.md                 # what the project is, setup, deploy, handover
├── PROJECT_OVERVIEW.md       # plain-language description of ShopNex for the client
├── docker-compose.yml
├── .env.example
├── backend/
│   ├── pyproject.toml
│   ├── alembic/              # migrations
│   ├── app/
│   │   ├── main.py           # app factory, middleware, routers
│   │   ├── config.py         # pydantic-settings (ENV, DEMO_MODE, OTP_TEST_MODE…)
│   │   ├── db.py
│   │   ├── security/         # passwords, sessions, csrf, totp, rate_limit, turnstile, deps.py (require_superadmin, require_rider, require_associate)
│   │   ├── models/           # SQLAlchemy models
│   │   ├── schemas/          # Pydantic schemas (public vs admin variants)
│   │   ├── routers/
│   │   │   ├── public/       # settings, locations, applications, associates, franchise, support, contact, track, ads, waitlist
│   │   │   ├── auth/         # otp (rider/associate), admin login/2fa/logout/sessions
│   │   │   ├── me/           # rider + associate portal
│   │   │   └── admin/        # everything Super Admin
│   │   ├── services/         # sms, whatsapp, email, storage, excel, audit, references, messaging
│   │   ├── cli.py            # create-superadmin, reset-2fa, seed-demo
│   │   └── seed/             # demo data (refuses when ENV=production)
│   └── tests/
└── frontend/
    ├── index.html
    ├── src/
    │   ├── main.tsx, App.tsx, router.tsx
    │   ├── i18n/ (en.json, te.json, index.ts)
    │   ├── lib/ (api.ts, queryClient.ts, whatsapp.ts, validators.ts, utils.ts)
    │   ├── components/ui/      # shadcn
    │   ├── components/site/    # Header, LangToggle, BottomNav, StickyActions, Footer, AdSlot, AreaCard, StatusPill, Timeline…
    │   ├── components/admin/   # Sidebar, DataTable, KpiCard, Charts, Drawer…
    │   ├── pages/public/       # Home, Jobs, Area, Associate, Franchise, Support, Training, About, Contact, Faq, Privacy, Terms, Track, Login, NotFound
    │   ├── pages/portal/       # RiderDashboard, AssociateDashboard
    │   └── pages/admin/        # Login, TwoFactor, Setup, Dashboard, Riders, RiderDetail, Areas, Associates, Inbox, Messaging, Ads, Content, Settings, Account, AuditLog, Trash
    └── tests/e2e/
```

---

## 6. Access model: Super Admin only

**Roles in the system:**
- `superadmin`: the only admin type. **Full access to every feature.**
- `rider` and `associate`: portal users. OTP login, own data only.
- Public: no login.

There are **no** other admin roles.

**Hidden and secure admin**
- No admin link anywhere on the public site.
- In production the admin is served at **`https://admin.<domain>`**. The same SPA build routes by hostname; locally, use `/sa` behind an env flag.
- Add `noindex,nofollow`, a `robots.txt` disallow, and exclude it from the sitemap.
- Hiding is **not** the protection. Every `/api/admin/*` endpoint depends on `require_superadmin` (valid session + 2FA completed). Public endpoints return only public fields.
- Optional `ADMIN_IP_ALLOWLIST` env var.

**Creating the Super Admin (handover flow)**
1. Production has **no default admin and no signup**.
2. Run `python -m app.cli create-superadmin --email <owner email> --name "<owner name>"`. This prints a **one-time setup link** valid for 24h.
3. The owner opens the link → sets a password (min 10 chars, zxcvbn score ≥ 3) → scans the TOTP QR → confirms a code → receives **8 single-use backup codes** (shown once).
4. More Super Admins can be invited from **Admin → Account → Super Admins** (invite by email → setup link). Supports multiple owners and disabling one. The last active Super Admin can't be deleted.
5. `python -m app.cli reset-2fa --email …` is for emergency recovery (server access only).

**Login:** email + password → TOTP (or a backup code).
- 5 failures → 15-minute lockout + email alert.
- Sessions: 8h idle / 7d absolute.
- "Active sessions" list with revoke and "log out everywhere".
- New-device email alert.

**Rider / Associate OTP login (`/login`)**
- Mobile (+91, 10 digits, starts 6–9) → 6-digit OTP.
- OTP is hashed in the DB, expires in 5 min, single-use, max 5 attempts, 60s resend cooldown.
- Rate limits: max 3 sends per 10 min per phone and 10/hour per IP.
- Only phones of existing riders/associates receive an OTP. The response is identical either way, so it doesn't reveal which numbers exist.
- A disabled rider is blocked: "Your account is disabled. Please contact ShopNex."
- `OTP_TEST_MODE=true` (non-prod only) uses `OTP_TEST_CODE` from the local, ignored `.env` file instead of sending SMS.

---

## 7. Backend: build this FIRST

### 7.1 Data model (PostgreSQL)
- `admins` (id uuid, name, email unique citext, password_hash, totp_secret_enc, totp_enabled, backup_codes_hash text[], is_active, failed_attempts, locked_until, last_login_at, created_at, invited_by)
- `admin_setup_tokens` (id, admin_id, token_hash, expires_at, used_at)
- `sessions` (id, subject_type `admin|rider|associate`, subject_id, token_hash, csrf_token, ip, user_agent, created_at, last_seen_at, expires_at, revoked_at)
- `riders` (id, name, phone unique, email, city, vehicle enum, has_licence, has_smartphone, is_18_plus, tags text[], is_active, disabled_reason, preferred_language, created_by_admin_id null, created_at, updated_at, deleted_at)
- `applications` (id, reference unique `SN-######`, rider_id, location_id, preferred_area, experience, extra_info, source enum, referral_associate_id null, status enum, created_at, updated_at)
- `application_status_history` (id, application_id, from_status, to_status, changed_by_admin_id, note, created_at)
- `rider_notes` (id, rider_id, admin_id, body, created_at)
- `locations` (id, name_en, name_te, city, status `open|paused|closed`, note_en, note_te, image_url, capacity, sort_order, created_at, updated_at, deleted_at)
- `area_waitlist` (id, location_id, phone, created_at, notified_at)
- `associates` (id, code unique `SNA-######`, role `coordinator|recruitment`, name, phone unique, email, city, background, status `pending|approved|rejected`, is_active, created_at, updated_at, deleted_at)
- `franchise_enquiries` (id, reference `SNF-######`, name, phone, email, city, preferred_location, experience, investment_range, facility, message, status, internal_notes, created_at)
- `support_tickets` (id, reference `SNS-######`, category, name, phone, email, message, rider_id null, status, internal_notes, resolution_note, created_at)
- `contact_messages` (id, name, email, phone, message, status `new|read|replied`, internal_notes, created_at)
- `message_templates` (id, name, channel `sms|whatsapp`, body_en, body_te, provider_template_id, created_at)
- `messages` (id, channel, template_id, body_en, body_te, audience jsonb, scheduled_at, status, sent_by_admin_id, created_at)
- `message_recipients` (id, message_id, rider_id, phone, language, status `queued|sent|delivered|failed`, provider_message_id, error, sent_at, delivered_at)
- `ads` (id, title_en, title_te, image_url, link_url, partner, slots text[] `top_banner|jobs_feed|mobile_sheet`, pages text[], starts_at, ends_at, priority, is_active, impressions, clicks, created_at)
- `otp_codes` (id, phone, code_hash, purpose, attempts, expires_at, consumed_at, ip, created_at)
- `site_settings` (key pk, value jsonb, updated_by, updated_at). Seed: contact_phone, whatsapp_number, contact_email, address, announcement_en/te, announcement_enabled, social links, sms_enabled, whatsapp_enabled, maintenance_mode.
- `content_blocks` (key, locale, value, updated_by, updated_at). Holds all editable page copy, FAQ, training cards, testimonials and home stats.
- `audit_logs` (id, admin_id, action, entity, entity_id, before jsonb, after jsonb, ip, user_agent, created_at)

Indexes on phone, reference, status, location_id, created_at, deleted_at, and tags (GIN). References are generated with collision retry.

### 7.2 API endpoints
**Public:** `GET /api/settings` · `GET /api/content?locale=` · `GET /api/locations` · `GET /api/locations/{id}` · `POST /api/applications` · `POST /api/associates` · `POST /api/franchise-enquiries` · `POST /api/support-tickets` · `POST /api/contact-messages` · `GET /api/track/application/{ref}` (status timeline only, no PII) · `GET /api/track/associate/{code}` (masked counts) · `GET /api/ads?page=` · `POST /api/ads/{id}/impression|click` · `POST /api/waitlist`

**Rider/Associate auth:** `POST /api/auth/otp/request` · `POST /api/auth/otp/verify` · `POST /api/auth/logout` · `GET /api/me` · `PATCH /api/me` · `GET /api/me/applications` · `GET /api/me/messages` · `GET/POST /api/me/tickets` · `GET /api/me/referrals` (associate, masked)

**Super Admin auth:** `POST /api/admin/auth/login` · `POST /api/admin/auth/2fa` · `POST /api/admin/auth/setup` (token → password + TOTP) · `POST /api/admin/auth/logout` · `GET /api/admin/auth/me` · `GET/DELETE /api/admin/auth/sessions` · `POST /api/admin/auth/change-password`

**Super Admin (all require `require_superadmin`, all writes audit-logged):**
- Dashboard: `GET /api/admin/stats`, `GET /api/admin/stats/timeseries`
- Riders: `GET /api/admin/riders` (search, filters, sort, pagination), `POST`, `GET/PATCH/DELETE /{id}` (soft), `POST /{id}/disable`, `POST /{id}/enable`, `POST /{id}/restore`, `DELETE /{id}/permanent`, `GET/POST /{id}/notes`, `POST /bulk`, `GET /export.xlsx`, `POST /import` (preview + commit), `GET /import/template.xlsx`
- Applications: `GET`, `PATCH /{id}` (status + note → history)
- Locations: full CRUD + reorder
- Associates: list, approve/reject, disable, view referrals, regenerate QR, CRUD
- Franchise, Support, Contact: list, view, PATCH status/notes/resolution, delete
- Messaging: templates CRUD; `POST /api/admin/messages` (audience: rider_ids | filter {areas, statuses, tags, vehicle}); `POST /preview` (count + rendered sample); `GET` history and recipients with delivery status; provider webhooks `POST /api/webhooks/msg91`, `/api/webhooks/whatsapp`
- Ads: CRUD + image upload + stats
- Content: `GET/PUT /api/admin/content`
- Settings: `GET/PUT /api/admin/settings`
- Super Admins: invite, list, disable, delete (not the last one)
- Audit log: `GET /api/admin/audit` (filters)
- Trash: list and restore deleted riders/locations/associates
- Privacy: `POST /api/admin/privacy/erase` (by phone, permanent, audit-logged)
- Backup: `GET /api/admin/export/all.zip`

### 7.3 Backend rules
- Validation: Pydantic on all input. Phone normalised to 10 digits (`^[6-9]\d{9}$`). Names trimmed and title-cased for locations.
- Turnstile token required on all public POSTs (skipped in dev). Rate limits: public forms 5/min/IP; admin login 5/15 min.
- Duplicate apply guard: the same phone + location within 30 days returns the existing reference.
- On a new application: create/attach the rider by phone, store `?ref=` / `?src=`, send a confirmation SMS with the reference (if SMS is enabled), and email an alert to the Super Admin.
- Status change → history row + optional SMS to the rider.
- When an area changes from paused/closed to open → SMS everyone on its waitlist once.
- Security headers middleware: CSP, HSTS, X-Frame-Options DENY, nosniff, Referrer-Policy, Permissions-Policy. Strict CORS to the configured origins. No `/docs` in production.
- Audit service: `audit(admin, action, entity, id, before, after)` on every admin write and on exports.
- `seed-demo` refuses to run if `ENV=production`.
- **Tests (must pass):**
  - every admin endpoint returns 401 without a session and 401 when 2FA is incomplete;
  - OTP expiry, attempts and rate limits;
  - a disabled rider can't log in;
  - public endpoints never leak PII;
  - CRUD happy paths;
  - export and import;
  - messaging audience resolution.

---

## 8. Frontend: build SECOND

### 8.1 Design system (NEW — do not use the old navy/sky-blue)
Palette **"Royal Violet + Saffron"**:
| Token | Light | Dark |
|---|---|---|
| `--brand` | `#5B3DF5` | `#8B7BFF` |
| `--brand-soft` | `#EEEBFF` | `#1E1A3D` |
| `--accent` (saffron) | `#FF8A00` | `#FFA53D` |
| `--ink` | `#14121F` | `#F4F3FA` |
| `--muted` | `#5D5A70` | `#A9A6BC` |
| `--surface` | `#FFFFFF` | `#16141F` |
| `--canvas` | `#FAF8F5` | `#0C0B12` |
| `--success` | `#16A34A` | `#4ADE80` |
| `--warning` | `#D97706` | `#FBBF24` |
| `--danger` | `#DC2626` | `#F87171` |
| `--whatsapp` | `#25D366` | — |

- Define these as CSS variables, mapped into the Tailwind theme. Light is the default; dark follows the system. WCAG AA contrast everywhere.
- **Fonts:** Outfit (EN headings), Inter (EN body), Noto Sans Telugu (TE). Telugu gets line-height 1.7 and headings ~10% smaller so they never wrap badly.
- Shape: 20px card radius, pill buttons, soft layered shadows, glass header on scroll.
- Hero: a violet→saffron mesh gradient with a real rider photo and subtle grain.
- Icons: Lucide, **always with a text label**.

**Motion (Framer Motion)**
- 250ms route fade/slide; scroll reveals with 60ms stagger; hero words animate in.
- Buttons: hover lift + press scale 0.97. Submit → spinner → animated tick (+ light confetti on a successful application).
- Animated status timeline, count-up KPIs, skeleton loaders.
- Ads slide in after 3s and out on close.
- Respect `prefers-reduced-motion`.

**Responsive (test at 360, 390, 768, 1024, 1366, 1536):**
- **Mobile:**
  - A slim header (logo · EN|తెలుగు toggle · menu).
  - A **bottom nav** (Home · Jobs · Track · Help · Login).
  - A **sticky action bar** on area pages: [Apply] [Call] [WhatsApp].
  - Single-column forms with 48px+ tap targets, `inputmode="numeric"` for phone/OTP, `autocomplete="one-time-code"`.
  - No horizontal scroll, ever.
- **Desktop:** max 5 nav items (Jobs · Associate · Franchise · Help · About) + "More" (Training, Contact, FAQ, Track, Privacy, Terms) + the language toggle + a Login link + an "Apply Now" button.
- **PWA:** installable, with an offline fallback page.

### 8.2 Public site
All pages from §2 are rebuilt with the new design and the same content (pulled from `content_blocks` so the Super Admin can edit it).

**Changes**
- **Apply = a 3-step wizard with a progress bar:**
  1. Name, mobile, preferred area.
  2. Vehicle **icon tiles**, plus Yes/No toggles for licence, smartphone and 18+ (**each asked once**).
  3. Experience, "How did you hear?", consent.
- **Success screen:** big reference number + copy button, "Track", "Login", and "Share on WhatsApp".
- **Track:** shows an animated timeline only (no personal data).
- **Home hero card:** a working mini-tracker (enter SN → status).
- **Paused/closed areas:** a "Notify me when open" phone field (waitlist).
- **Footer trust note:** "Applying is free. ShopNex never asks for money or bank details. We send an OTP only when you log in — never share it with anyone, including ShopNex staff."
- **SEO:** pre-rendered pages, per-page and per-area title/description/OG image, `sitemap.xml`, `robots.txt`, JSON-LD (Organization + JobPosting per open area).

### 8.3 Ads (closable + clickable)
- `<AdSlot slot="top_banner|jobs_feed|mobile_sheet" />` fetches `/api/ads?page=`.
- Labelled "Ad"/"ప్రకటన". Close (×) hides that ad for 24h (localStorage, in try/catch).
- A click opens the link in a new tab with `rel="sponsored noopener noreferrer"` and records the click. Impressions are recorded once per view.
- **Never** rendered on apply/login/OTP screens, portal pages or the admin.
- Use official affiliate links only (Amazon Associates; Meesho etc. via networks such as EarnKaro/Cuelinks). Don't use partner logos without permission.

### 8.4 Rider / Associate portal
- `/login`: phone → OTP (6 boxes, auto-advance, paste support, resend timer).
- **Rider dashboard:**
  - greeting;
  - application cards with an animated status timeline;
  - area;
  - Call/WhatsApp ShopNex;
  - "Messages from ShopNex" inbox;
  - edit profile;
  - my tickets + new ticket;
  - apply to another area;
  - language;
  - logout.
- **Associate dashboard:**
  - Associate ID;
  - referral link with copy/share;
  - QR code (download PNG);
  - referral list with masked names/phones (e.g. "Ravi K. · ******4735") and status counts.

### 8.5 Super Admin console (everything in one role)
Layout: a collapsible **sidebar** on desktop; a **bottom tab bar + drawer** on mobile. Tables turn into **cards** below 768px, with swipe/quick actions (Call · WhatsApp · More).

Pages:
1. **Dashboard:**
   - KPIs: total riders, new today/this week, active, disabled, open areas, pending associates, open tickets, unread messages.
   - Charts: applications over time; by status/area/source; funnel.
   - Recent activity and quick actions (Add rider, Add area, Send message).
2. **Riders (full CRUD):**
   - A data table with search (name/phone/SN), filters (status, area, vehicle, source, tag, active/disabled, date range), sort, pagination, column picker, and saved filters.
   - **Add rider** (optional welcome SMS). **Rider detail page:** profile, applications + status timeline, change status (with note), tags, **internal notes**, messages sent, tickets, referral source, login history.
   - **Edit**, **Disable/Enable** (with reason; revokes sessions immediately), **Delete** (to Trash, restorable 30 days), **Permanent delete** (type the rider's name to confirm).
   - **Bulk actions:** status, tag, message, export, disable, delete.
   - **Export to Excel/CSV** (current filters). **Import from Excel** (template download → preview with errors and duplicates → confirm).
3. **Areas:** CRUD (name EN/TE, city, status, note EN/TE, cover image, capacity, order via drag-and-drop), rider counts per area, waitlist count, and a quick status toggle.
4. **Associates:** list, approve/reject, disable, edit, delete, referrals per associate, QR regenerate.
5. **Inbox:** tabs for Support tickets · Franchise enquiries · Contact messages, with status, internal notes, resolution note, and reply via SMS/WhatsApp/email or a click-to-chat link.
6. **Messaging:**
   - Compose → audience (single rider / selected / filter by area, status, tag, vehicle) → channel (SMS / WhatsApp) → template or custom text in EN/TE with `{name}` `{area}` `{ref}` → preview + recipient count → send now or schedule.
   - History with per-recipient delivery status.
   - Messages also appear in the rider's portal inbox.
   - Templates manager.
7. **Ads:** CRUD with image upload, slot/page targeting, schedule, priority and active toggle; impressions, clicks and CTR.
8. **Content:** edit all public page copy, FAQ, training cards, testimonials, home stats and the announcement, with EN and TE side by side and a live preview.
9. **Settings:** contact phone, WhatsApp, email, address, social links, SMS/WhatsApp on/off, maintenance mode.
10. **Account & Security:** change password, 2FA management, backup codes regenerate, active sessions, **Super Admins** (invite/disable).
11. **Audit log:** filterable, read-only.
12. **Trash & Privacy:** restore deleted items; erase a person's data by phone; full backup download.

Every admin page has loading skeletons, empty states with a call to action, error states, toasts, and confirm dialogs for destructive actions.

---

## 9. Quality and acceptance criteria

- [ ] `/api/admin/*` returns 401 without a Super Admin session with 2FA completed (tested).
- [ ] No admin link or route on the public domain. The admin subdomain is `noindex`.
- [ ] A rider can apply → get an SMS (or console log in dev) → log in with OTP → see status.
- [ ] The Super Admin can add, edit, disable (rider can no longer log in), delete, restore and permanently delete a rider; export and import Excel; message a filtered group; create an ad; edit content; change the contact numbers, which then update everywhere.
- [ ] Every string is in English and Telugu. The Telugu fixes from §3 are applied. A missing-key CI check passes. The client signs off the Telugu.
- [ ] Ads close (stay hidden 24h), click through, and are counted; never on forms, portal or admin.
- [ ] Lighthouse mobile ≥ 90 in all four categories. LCP < 2.5s on 4G. No horizontal scroll at 360px.
- [ ] Keyboard and screen-reader accessible; visible focus; labels on all inputs.
- [ ] Playwright e2e covers: apply wizard, OTP login, Super Admin login + 2FA, rider CRUD + disable, export, messaging, ad close/click, language switch.
- [ ] No dev server or source maps in production. Secrets only in env vars. Daily DB backups, with one restore tested.
- [ ] All test data removed before launch ("Tier1 Smoke Area", "Tier1 Paused Area", test applications).

---

## 10. Development / staging access

No shared demo passwords or OTPs are configured. Create accounts through the setup flow. If OTP test mode is explicitly enabled, set `OTP_TEST_CODE` in a local, ignored `.env` file; never commit its value. Keep `ENV=development` out of production deployments.

**Demo data:** 6 Hyderabad areas (Uppal, Vidyanagar, LB Nagar, Kukatpally, Gachibowli, Secunderabad), 40 fake riders using `900000xxxx` numbers, 5 tickets, 3 associates, 2 sample ads.

---

## 11. Deployment and handover

1. **Start early (it takes days to weeks):** domain purchase; MSG91 sender ID + **DLT entity and template registration** (needs the client's business documents); WhatsApp Business verification + message templates.
2. Domains: `shopnex.<tld>` (public) · `admin.shopnex.<tld>` (Super Admin) · `api.shopnex.<tld>` (API).
3. Deploy: Neon DB → Render API (run `alembic upgrade head`) → Vercel web → Cloudflare DNS → HTTPS → Sentry + UptimeRobot → backups.
4. Run `create-superadmin` with the owner's email → the owner sets their password and 2FA → enter settings → add real areas → confirm no test data.
5. Real-phone smoke test in both languages: apply, OTP, WhatsApp/Call links, admin CRUD, messaging, ads.
6. **Handover pack:**
   - `README.md` (setup, env, deploy, runbook: restore backup, reset 2FA, rotate keys);
   - `PROJECT_OVERVIEW.md` (plain-language description of ShopNex and the platform);
   - an admin user guide (PDF, EN + TE, with screenshots);
   - a short walkthrough video;
   - transfer of all accounts (domain, hosting, DB, SMS, WhatsApp) to the client.

---

## 12. Build order (follow strictly)

1. **Backend scaffold:** config, DB, Alembic, models, migrations, Docker Compose.
2. **Security core:** sessions, CSRF, Argon2, Super Admin login + TOTP + setup tokens + CLI, OTP auth, rate limits, Turnstile, security headers, audit service, plus tests.
3. **Backend features:** public APIs → admin riders/applications/areas/associates/inbox → settings/content → messaging (providers + console) → ads → export/import → seed-demo, plus tests.
4. **Frontend foundation:** Vite + TS + Tailwind theme tokens + shadcn + Framer Motion + i18n (full EN/TE with fixes) + API client + layout (header, language toggle, bottom nav, footer).
5. **Public pages** + apply wizard + track + ads + SEO pre-render + PWA.
6. **Rider/Associate portal.**
7. **Super Admin console** (all pages in §8.5).
8. Playwright e2e, Lighthouse/accessibility pass, security checklist.
9. Deploy staging (demo data) → client review → production → handover.

Write `PROJECT_OVERVIEW.md` first, describing what ShopNex is and what this platform does, in plain language for the client.
