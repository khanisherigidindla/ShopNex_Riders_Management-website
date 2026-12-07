# ShopNex v2 — Platform Overview & Client Guide

Welcome to **ShopNex v2**. This document provides an executive, plain-language overview of the ShopNex platform, explaining what the system does, who uses it, how it works, and how it empowers the business owner (Super Admin) to operate without technical assistance.

---

## 1. What is ShopNex?

**ShopNex** is a dedicated delivery-workforce recruitment and rider-management network based in Hyderabad, serving Andhra Pradesh and Telangana. 

ShopNex **does not** handle order deliveries directly. Instead, it bridges the gap between major last-mile delivery platforms (e-commerce, food delivery, quick-commerce, courier services) and local job seekers:
1. **Recruits and screens delivery riders** area-by-area in Hyderabad and regional hubs.
2. **Operates an Associate Network** of local Area Coordinators and Recruitment Associates who refer riders in their neighborhoods.
3. **Receives and qualifies franchise inquiries** from entrepreneurs wanting to launch workforce recruitment hubs.
4. **Supports riders throughout their career** with local assistance, safety training, and query resolution.

**Our Core Philosophy:** *"Trusted work, simple steps."* (విశ్వసనీయమైన పని, సులువైన మార్గం).

---

## 2. Who Uses the Platform?

| User | Primary Needs & Actions |
|---|---|
| **Rider / Job Applicant** | Browse open recruitment areas across Hyderabad, apply in under 2 minutes without confusing jargon, log in using mobile + OTP, check real-time application status, view announcements, and reach out for assistance in either Telugu or English. |
| **Area Coordinator & Associate** | Join the recruitment network, receive a dedicated Associate ID (`SNA-######`), download customized QR codes and referral links, track referral performance with privacy-masked applicant data. |
| **Franchise Prospect** | Review franchise criteria, submit business background and investment capacity, schedule evaluation discussions. |
| **Super Admin (Business Owner)** | Possesses 100% administrative authority: manage all rider applications, areas, associates, SMS/WhatsApp communications, promo ads, public content, website settings, and team access from a single secure console. |

---

## 3. Key Upgrades in ShopNex v2

Compared to the early prototype, ShopNex v2 is a fully modernized, secure, and production-ready system:

### 🔒 1. Ironclad Security & Total Privacy
- **Hidden Admin Console:** There are no admin links anywhere on the public website. The admin dashboard is hosted independently (e.g., `admin.shopnex.in` or via secure access) with multi-factor authentication (TOTP authenticator app like Google Authenticator).
- **Protected APIs:** Public forms are guarded against bots and abuse. All candidate phone numbers, names, and internal notes are encrypted and accessible exclusively to authenticated Super Admins.
- **Audit Trail:** Every status update, profile edit, data export, or deletion is permanently logged with timestamps and operator identity.

### 📱 2. Rider & Associate Self-Service Portal
- Riders no longer have to wonder what happened to their application. They can log in anytime using their phone number and a secure 6-digit OTP.
- **Rider Dashboard:** Features an interactive application status timeline (New → Contacted → Documents Pending → Platform Verification → Activated), direct WhatsApp/Call coordinator buttons, personal message inbox, and ticket management.
- **Associate Dashboard:** Gives recruiters their unique referral links, auto-generated printable QR codes, and performance summaries.

### 🌐 3. 100% Native Bilingual Support (English & Telugu)
- Designed specifically for Telugu-first users and mobile phones.
- All translations have been refined using polite, natural spoken Telugu (*వాడుక భాష*), fixing grammatical nuances from the prototype.
- Telugu typography is calibrated with comfortable line spacing so headings never wrap awkwardly on small smartphone screens.

### 🎨 4. Distinct "Royal Violet + Saffron" Brand Identity
- Moves away from generic corporate blue templates to a warm, energetic Indian palette:
  - **Royal Violet (`#5B3DF5`)**: Represents modern digital opportunity and stability.
  - **Saffron (`#FF8A00`)**: Evokes Indian warmth, drive, and trust.
- Fluid mobile navigation with bottom bars, one-touch WhatsApp triggers, and fast page loads on any 4G mobile connection.

### 📢 5. Direct SMS & WhatsApp Messaging Engine
- The Super Admin can communicate instantly with riders—either individually, by selected groups, or by filtering criteria (such as all riders in *Uppal* with *Bikes*).
- Supports DLT-compliant SMS templates (via MSG91) and WhatsApp Business API integration, with instant WhatsApp click-to-chat fallbacks.

### 💰 6. Built-in Promotional Ad Slots
- Extra revenue generation through admin-managed affiliate banners (e.g., Amazon, Meesho partner offers).
- Visitors can dismiss ads with a single tap (which remembers their preference for 24 hours). Ads never intrude on application forms or rider dashboards.

---

## 4. Business Information (Official & Unchanged)

The following core business details are initialized into the system database and can be updated anytime from the Admin Settings panel:
- **Brand:** ShopNex · Hyderabad
- **Phone:** +91 98666 24735
- **WhatsApp:** +91 98666 24735
- **Email:** shopnexhyd@gmail.com
- **Headquarters:** Hyderabad, Telangana, India
- **Announcement Banner:** *"Now recruiting in AP & TG – apply free!"*

### Pre-filled WhatsApp Support Messages
Whenever a candidate clicks a WhatsApp button, it automatically prepares a message in their selected language:
- **General Inquiry:** `"Hi ShopNex, I have a question."` / `"నమస్కారం ShopNex, నాకు ఒక సందేహం ఉంది."`
- **Area-Specific Application:** `"Hi ShopNex, I want to apply for a delivery job in {Area}."` / `"నమస్కారం ShopNex, {Area}లో డెలివరీ ఉద్యోగానికి దరఖాస్తు చేయాలనుకుంటున్నాను."`
- **Application Support:** `"Hi ShopNex, I need help with my application {SN-######}."` / `"నమస్కారం ShopNex, నా దరఖాస్తు {SN-######} గురించి సహాయం కావాలి."`
- **Franchise Inquiry:** `"Hi ShopNex, I'm interested in a franchise in {City}."` / `"నమస్కారం ShopNex, {City}లో ఫ్రాంచైజ్ పట్ల ఆసక్తి ఉంది."`

---

## 5. Super Admin Features at a Glance

The Super Admin console provides complete autonomy over business operations:
1. **Overview Dashboard:** Live counters of new applications today/this week, active riders, recruitment bottlenecks, and visual charts of applicant sources (WhatsApp, Instagram, QR Code, Associate referrals).
2. **Rider Management (Full Lifecycle):**
   - View, search, filter, and sort riders by area, vehicle, status, and custom tags (e.g., *"Night Shift"*, *"Immediate Joiner"*).
   - Manually register candidates who walk in or call directly.
   - Update candidate status with internal notes (recorded in the history timeline).
   - Enable or disable candidate access (e.g., if a candidate violates conduct).
   - Export filtered candidate lists to Microsoft Excel / CSV.
   - Bulk import candidate lists from spreadsheets with automated validation.
3. **Recruitment Areas:** Add new areas (e.g., *Madhapur*, *Kompally*), mark them as *Open*, *Paused*, or *Closed*, set rider capacity goals, and view subscriber waitlists. When a closed area reopens, candidates on the waitlist are automatically notified.
4. **Associate Network:** Approve or reject associate applications, monitor referral counts, and regenerate associate QR codes.
5. **Unified Inbox:** Review and resolve franchise inquiries, rider support tickets, and general contact messages with internal staff notes and outbound replies.
6. **Messaging Hub:** Draft and broadcast updates in English or Telugu. Riders also receive these messages directly in their personal web portal.
7. **Content CMS:** Edit public website text, FAQs, and safety cards directly without editing code.
8. **Settings & Security:** Manage website contact numbers, toggle SMS/WhatsApp channels, review active admin sessions, and invite secondary Super Admins.

---

## 6. How to Get Started

### For Development / Staging
Set `ENV=development` and configure credentials in a local `.env` copied from `.env.example`. The `.env` file is ignored by Git; do not commit passwords, OTPs, or provider keys. Create test accounts through the setup flow rather than using shared demo credentials.

### Handover to the Business Owner
Upon final deployment to your custom domain:
1. The developer executes a secure one-time command on the server generating an activation link.
2. The business owner opens the link, defines their confidential password, and connects their Google Authenticator app.
3. The owner receives 8 single-use emergency backup codes.
4. No developer or third party retains administrative access.

---
*ShopNex v2 — Built for reliability, transparency, and effortless scale.*
