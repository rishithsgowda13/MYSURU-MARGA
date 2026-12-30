<div align="center">

# Mysuru Marga

**Explore the Soul of Mysuru — Heritage, Culture, Interactive Maps & AI Travel Companion**

[![React](https://img.shields.io/badge/React-19.2-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-7.2-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Supabase](https://img.shields.io/badge/Supabase-2.88-3ECF8E?logo=supabase&logoColor=white)](https://supabase.com/)
[![Leaflet](https://img.shields.io/badge/Leaflet-1.9-199900?logo=leaflet&logoColor=white)](https://leafletjs.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)

</div>

---

## Problem & Solution

Visitors and locals exploring Mysuru often rely on fragmented blogs, static directories, and disconnected map tools to find heritage landmarks, artisan workshops, authentic food spots, and seasonal events.

**Mysuru Marga** unifies discovery into a single responsive web application with curated heritage data, interactive routing maps, multilingual support, role-based partner/admin portals, and an AI travel guide.

---

## Key Features

- **Curated Heritage Explorer:** Browse 29+ Mysuru landmarks, nature spots, temples, markets, and culinary icons with category filters, search, and detailed history cards.
- **Interactive Maps & Routing:** Powered by `leaflet`, `react-leaflet`, and `leaflet-routing-machine` for location pins and turn-by-turn directions.
- **AI Heritage Guide & Trava AI:** Conversational assistant powered by Google Gemini (`@google/generative-ai`), supporting either a server-side Vercel `/api/chat` proxy (`GEMINI_API_KEY`) or client-side `VITE_GEMINI_API_KEY`.
- **Multilingual Support (`i18next`):** UI translations across 7 languages — English (`en`), Hindi (`hi`), Kannada (`kn`), Tamil (`ta`), Telugu (`te`), Spanish (`es`), and French (`fr`).
- **Auth, Saved Spots & Dashboards:**
  - **Live Mode:** Connects to Supabase (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`) for authentication and persistence.
  - **Offline / Demo Fallback:** When Supabase is not configured, demo accounts (User, Partner, Admin), saved places, and feedback gracefully fall back to browser `localStorage`.

---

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

---

## Project Structure

```text
Mysuru-Marga-Final/
├── api/
│   └── chat.js                 # Vercel serverless Gemini proxy
├── public/                     # 29 curated Mysuru spot images (.png, .jpg, .webp)
├── src/
│   ├── assets/                 # Branding logos and hero imagery
│   ├── locales/                # en, hi, kn, ta, te, es, fr translation JSONs
│   ├── App.jsx                 # Core application, views, dashboards & AI guide
│   ├── i18n.js                 # i18next configuration
│   ├── index.css               # Tailwind & theme styles
│   └── main.jsx                # React entry point & demo seed setup
├── .env.example                # Environment variable template
├── LICENSE                     # MIT License (Mysuru Marga Contributors)
├── SECURITY.md                 # Security guidelines
├── SUPABASE_RLS_POLICIES.md    # Row-Level Security policy reference
├── package.json
├── tailwind.config.js
├── vercel.json                 # Security headers & API rewrites
└── vite.config.js
```

---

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

---

## Team / Contributors

Mysuru Marga was built collaboratively by:

- **Rishith S Gowda** — [@rishithsgowda13](https://github.com/rishithsgowda13)
- **Srinivas P** — [@srinivas2s](https://github.com/srinivas2s)
- **Riddhi Singh** — [@riddhisingh10](https://github.com/riddhisingh10)
- **Bharath Kumar A** — [@bharathkumar000](https://github.com/bharathkumar000)

*This repository maintains the consolidated production build of the project.*
