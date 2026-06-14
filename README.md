# 🛡 JanDarpanAI
### Unified Governance Transparency Platform

> *"Making every government rupee visible, trackable, and accountable — to every citizen."*

Built by **Team Iron Ledger** for **Protothon 2K26** — Sahyadri College of Engineering & Management, Mangaluru | March 13–14, 2026

---

## 👥 Team Iron Ledger

| Name | Role |
|------|------|
| Ananya | Team Lead & Backend |
| Ashleen | UI/UX & Frontend |
| Aparna | Presentation & AI Logic |
| Anusha Maria | Research &  Frontend |

---

## 🚨 The Problem

Despite India spending lakhs of crores on welfare schemes every year:

- Citizens don't know which schemes they qualify for
- Applications disappear into bureaucratic black holes
- Fund leakage at ward/panchayat level goes undetected
- Digitally illiterate citizens are completely excluded
- No verifiable way to report service failures

**Result:** ₹1.5 lakh crore lost annually to fund leakage. Crores of eligible citizens never receive their benefits.

---

## 💡 Our Solution:

JanDarpan is a **5-module citizen-first governance platform** that brings transparency, accountability, and accessibility to public service delivery.

---

## ✨ Features:

### 🔍 Module 1 — Quick Eligibility Verification
- Enter basic details (age, income, category)
- AI matches against 9 Central + Karnataka State schemes in under 2 seconds
- Shows exact benefit amount, required documents, official portal link
- Covers PM Kisan, Ayushman Bharat, MGNREGA, NSP, PM Awas, Mudra Yojana and more

### 📍 Module 2 — Real-Time Application Tracking
- Enter Application ID to see live 4-stage status
- Shows which officer/office is handling the file
- Flags applications stuck beyond average processing time
- Suggests RTI filing if delay is excessive
- Sample IDs: `JD-2025-MNG-00142`, `JD-2025-MNG-00389`, `JD-2025-MNG-00517`

### 📊 Module 3 — Ward-Level Transparency Dashboard
- Real-time fund allocation vs utilisation for Mangaluru City Corporation wards
- **AI Anomaly Detection** computes 3 signals:
  - Utilisation > 97% → possible inflated billing
  - Duplicate contractor names → bid rigging alert
  - Low utilisation on large allocation → fund parking
- One-click Audit Review trigger with reference number generation
- Filter by All Wards or Flagged Only

### 📸 Module 4 — Service Failure Reporting
- Citizens report unresolved public works failures
- Photo upload with preview
- Auto GPS capture (latitude/longitude)
- Auto timestamp recording
- Generates unique ticket ID (RPT-MCC-2025-XXXXX)
- Immutable audit trail — officer cannot deny receipt

### 🎤 Module 5 — Voice-Based Multilingual Interface
- Real browser Web Speech API integration
- Supports English, ಕನ್ನಡ (Kannada), हिंदी (Hindi), தமிழ் (Tamil)
- Voice commands navigate to any module automatically
- Designed for rural and low-literacy citizens

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React.js, Vite, CSS-in-JS |
| Voice | Web Speech API (browser native) |
| AI/ML | Rule-based anomaly detection (JavaScript) |
| Location | Browser Geolocation API |
| Data | Simulated — based on data.gov.in scheme data |
| Deployment | Vercel (frontend) |

---

## 🚀 Getting Started

### Prerequisites
- Node.js v20+ 
- npm v8+

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/jandarpan.git
cd jandarpan

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

### Deploy to Vercel

```bash
npm install -g vercel
vercel
```

---

## 📁 Project Structure

```
jandarpan/
├── src/
│   ├── App.jsx          # Main application — all 5 modules
│   ├── main.jsx         # React entry point
│   └── index.css        # Global reset styles
├── public/
│   └── vite.svg
├── index.html
├── vite.config.js
├── package.json
└── README.md
```

---

## 🗂 Sample Data

> ⚠️ **Disclaimer:** All ward names, contractor names, fund figures, and application data shown in this demo are **simulated for demonstration purposes only**. Scheme data is based on publicly available information from official government portals. Any resemblance to real contractors, individuals, or organisations is purely coincidental.

### Sample Application IDs for Testing

| Application ID | Scheme | Status |
|----------------|--------|--------|
| JD-2025-MNG-00142 | PM Kisan Samman Nidhi | Approved — Funds Pending |
| JD-2025-MNG-00389 | Ayushman Bharat PMJAY | Stuck at District — 38 days |
| JD-2025-MNG-00517 | MGNREGA | Under Review |
| JD-2024-MNG-00891 | NSP OBC Scholarship | Completed ✅ |
| JD-2025-MNG-00623 | PM Awas Yojana | District Pending |

### Voice Commands

| Language | Say This | Action |
|----------|----------|--------|
| English | "Check eligibility" | Opens Eligibility Module |
| Kannada | "ಯೋಜನೆ ಚೆಕ್ ಮಾಡಿ" | Opens Eligibility Module |
| Hindi | "योजना जाँच करो" | Opens Eligibility Module |
| English | "Track my application" | Opens Tracker |
| Kannada | "ಅರ್ಜಿ ಟ್ರ್ಯಾಕ್" | Opens Tracker |
| English | "Show ward dashboard" | Opens Dashboard |
| English | "Report an issue" | Opens Reporter |

---

## 🔐 Legal & Compliance

JanDarpan is designed to be fully compliant with the **Digital Personal Data Protection Act, 2023 (DPDP Act)**:

- ✅ Consent-based data collection
- ✅ Data minimisation — only essential fields
- ✅ Purpose limitation — data used only for stated purpose
- ✅ No raw Aadhaar storage (simulated tokenisation)
- ✅ Right to erasure support
- ✅ Immutable audit logs with timestamps

---

## 🏗 Architecture Overview

```
┌─────────────────────────────────────────────┐
│                  CITIZEN                     │
│         Web / Mobile / Voice                 │
└──────────────────┬──────────────────────────┘
                   │
┌──────────────────▼──────────────────────────┐
│              JANDARPAN FRONTEND              │
│  React.js · Vite · Web Speech API           │
│  ┌──────────┐ ┌──────────┐ ┌─────────────┐  │
│  │Eligibility│ │ Tracking │ │  Dashboard  │  │
│  └──────────┘ └──────────┘ └─────────────┘  │
│  ┌──────────┐ ┌──────────┐                  │
│  │  Voice   │ │  Report  │                  │
│  └──────────┘ └──────────┘                  │
└──────────────────┬──────────────────────────┘
                   │
┌──────────────────▼──────────────────────────┐
│                 BACKEND (Planned)            │
│  Node.js · Express · FastAPI (Python)        │
│  ┌──────────────┐  ┌───────────────────────┐│
│  │ Eligibility  │  │   Anomaly Detection   ││
│  │   Engine     │  │   (ML Model)          ││
│  └──────────────┘  └───────────────────────┘│
│  ┌──────────────┐  ┌───────────────────────┐│
│  │  Audit Logger│  │  Application Manager  ││
│  └──────────────┘  └───────────────────────┘│
└──────────────────┬──────────────────────────┘
                   │
┌──────────────────▼──────────────────────────┐
│              DATA LAYER (Planned)            │
│  PostgreSQL · Firebase · Redis               │
│  ┌──────────────┐  ┌───────────────────────┐│
│  │ Scheme DB    │  │  Fund Allocation DB   ││
│  └──────────────┘  └───────────────────────┘│
└──────────────────┬──────────────────────────┘
                   │
┌──────────────────▼──────────────────────────┐
│           INTEGRATION LAYER (Planned)        │
│  data.gov.in · Aadhaar eKYC · DigiLocker    │
└─────────────────────────────────────────────┘
```

---

## 📊 Impact

| Metric | Value |
|--------|-------|
| Fund leakage addressable | ₹1.5 lakh crore/year |
| Eligibility check time | < 2 seconds |
| Schemes covered | 9 Central + State schemes |
| Languages supported | 4 (English, Kannada, Hindi, Tamil) |
| Rural inclusion target | 65% of India |
| DPDP Act compliance | 100% |

---

## 🔮 Future Roadmap

- [ ] Connect to live data.gov.in APIs
- [ ] Real Aadhaar eKYC integration
- [ ] Firebase real-time database backend
- [ ] WhatsApp bot interface for non-smartphone users
- [ ] Offline PWA mode for low connectivity areas
- [ ] ML-based anomaly detection (replacing rule-based)
- [ ] Officer dashboard with SLA tracking
- [ ] RTI auto-filing integration

---

## 🏆 Hackathon Details

| Detail | Info |
|--------|------|
| Event | Protothon 2K26 |
| Theme | Transparency in Public Service Delivery |
| Venue | Sahyadri College of Engineering & Management, Adyar, Mangaluru |
| Date | March 13–14, 2026 |
| Prize Pool | ₹60,000 |
| Organiser | Sahynex · SHINE Foundation · MeitY Startup Hub |

---

## 📄 License

This project was built for educational and hackathon purposes.

---

*Built with ❤️ by Team Iron Ledger — Protothon 2K26*
