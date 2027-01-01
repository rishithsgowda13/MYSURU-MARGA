<div align="center">

# Mysuru Marga

**Mysuru heritage, local spots, interactive Leaflet map with routing, 7-language UI, and Gemini chat.**

[![React](https://img.shields.io/badge/React-19.2-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-7.2-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Supabase](https://img.shields.io/badge/Supabase-2.88-3ECF8E?logo=supabase&logoColor=white)](https://supabase.com/)
[![Leaflet](https://img.shields.io/badge/Leaflet-1.9-199900?logo=leaflet&logoColor=white)](https://leafletjs.com/)
[![License: Proprietary](https://img.shields.io/badge/License-Proprietary-red.svg)](./LICENSE)

</div>

## Problem & Solution

Visitors and locals looking up places in Mysuru often jump between scattered blogs, static lists, and separate map apps to find landmarks, artisan shops, food spots, and events.

**Mysuru Marga** puts heritage listings, interactive Leaflet maps with routing, a 7-language UI, partner/admin dashboards, and Gemini chat in one React web app.

## Key Features

- **Heritage Explorer:** Browse 29+ Mysuru landmarks, nature spots, temples, markets, and food places with category filters, search, and detail cards.
- **Interactive Maps & Routing:** Built with `leaflet`, `react-leaflet`, and `leaflet-routing-machine` for map pins and directions.
- **AI Chat (`api/chat.js`):** Gemini chat (`@google/generative-ai`) via the Vercel `/api/chat` proxy (`GEMINI_API_KEY`) or client-side `VITE_GEMINI_API_KEY`.
- **7-Language UI (`i18next`):** Translations for English (`en`), Hindi (`hi`), Kannada (`kn`), Tamil (`ta`), Telugu (`te`), Spanish (`es`), and French (`fr`).
- **Auth, Saved Spots & Dashboards:**
  - **Live Mode:** Connects to Supabase (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`) for authentication and data persistence.
  - **Offline / Demo Fallback:** When Supabase is not configured, demo accounts (User, Partner, Admin), saved places, and feedback fall back to browser `localStorage`.

## Architecture

```mermaid
flowchart LR
    U[User Browser] --> V[React 19 + Vite SPA]
    V --> I18N[i18next 7 Locales]
    V --> MAP[Leaflet + Routing Machine]
    V --> SB[Supabase Client]
    V -->|Optional Fallback| LS[localStorage Demo Mode]
    V -->|Serverless Proxy| API[/api/chat.js]
    API -->|GEMINI_API_KEY| GEM[Google Gemini 1.5 Flash]
```

## Project Structure

```text
Mysuru-Marga-Final/
├── api/
│   └── chat.js                 # Vercel serverless Gemini proxy
├── public/                     # 29 Mysuru spot images (.png, .jpg, .webp)
├── src/
│   ├── assets/                 # Logos and hero images
│   ├── locales/                # en, hi, kn, ta, te, es, fr translation JSONs
│   ├── App.jsx                 # Main app, views, dashboards & AI chat
│   ├── i18n.js                 # i18next configuration
│   ├── index.css               # Tailwind & theme styles
│   └── main.jsx                # React entry point & demo seed setup
├── .env.example                # Environment variable template
├── LICENSE                     # Proprietary License (All Rights Reserved)
├── SECURITY.md                 # Security policy
├── SUPABASE_RLS_POLICIES.md    # Row-Level Security policy reference
├── package.json
├── tailwind.config.js
├── vercel.json                 # Security headers & API rewrites
└── vite.config.js
```

## Local Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   ```bash
   cp .env.example .env
   ```
   Fill in `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, and `GEMINI_API_KEY` (or `VITE_GEMINI_API_KEY` for local client-side AI).

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

## Team / Contributors

Mysuru Marga was built collaboratively by:

- **Rishith S Gowda**: [@rishithsgowda13](https://github.com/rishithsgowda13)
- **Srinivas P**: [@srinivas2s](https://github.com/srinivas2s)
- **Riddhi Singh**: [@riddhisingh10](https://github.com/riddhisingh10)
- **Bharath Kumar A**: [@bharathkumar000](https://github.com/bharathkumar000)

*This repository holds the combined build of the project.*
