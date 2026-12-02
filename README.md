# TechPulse — Corporate Technology Blog Platform & CMS

> A production-grade MERN stack technology publication platform built with Google Stitch AI design system tokens, automated publication scheduling, real-time technology news discovery, and comprehensive editorial studio.

---

## Key Features

### Public Portal
- **Authoritative Editorial Design System:** Paired Newsreader serif display typography and Inter UI prose based on `DESIGN.md`.
- **Chronological Feed & Curated Dispatches:** Lead essay, Trending Architectural Analysis triad, Detailed/Compact view toggle, and Editor's Picks.
- **Deep-Dive Article Experience:** Real-time top reading progress bar, drop-cap introductions, syntax-highlighted Python code blocks with one-click copy, empirical latency tables, operational fallback checklists, interactive sticky Table of Contents outline, and previous/next story navigation.
- **Real-Time Search & Category Filters:** Search publications by keywords, CVEs, authors, and system domains with instant result counts and empty states.
- **Dynamic SEO & Social Meta:** Open Graph metadata, dynamically generated XML sitemap (`/sitemap.xml`), and `robots.txt`.

### Admin CMS Studio
- **Secure Authentication:** JWT session tokens, bcrypt password hashing, and role-based route protection.
- **Editorial Dashboard:** Live database telemetry cards, publication status distribution (Published, Draft, Scheduled), view counts, and audit trails.
- **WYSIWYG / Markdown Publication Editor:** H1, H2, H3 headings, bold/italic formatting, blockquotes, code blocks, lists, links, tables, featured image uploader, and canonical slug generator.
- **Three-Tier Publication Engine:** Save drafts, publish immediately, or schedule publications with interactive datetime picker. Backend background cron job automatically publishes scheduled posts when target timestamps are reached.
- **Real-Time Internet Tech News Ingestion:** Integrated RSS crawler monitoring Google News Technology, AWS Architecture, GitHub Engineering, and Microsoft Developer feeds. Allows previewing canonical sources, saving/rejecting items, and converting external research into editorial draft articles with attribution.
- **Taxonomy & Contributor Management:** Complete CRUD management for topic categories, tags, and contributing research fellows.

---

## Getting Started

### Prerequisites
- Node.js (v18+)
- npm (v9+)
- MongoDB (Local or MongoDB Atlas)

### Quick Start (Development)

1. **Install Dependencies:**
   ```bash
   cd server && npm install
   cd ../client && npm install
   ```

2. **Configure Environment:**
   ```bash
   cp server/.env.example server/.env
   ```

3. **Seed Database:**
   ```bash
   cd server && node scripts/seed.js
   ```

4. **Run Application:**
   ```bash
   # Terminal 1: Backend Express Server
   cd server && npm run dev
   # Server runs on http://localhost:5000

   # Terminal 2: Frontend Vite Client
   cd client && npm run dev
   # Client runs on http://localhost:5173
   ```

### Default Admin Credentials
- **Email:** `admin@techpulse.io`
- **Password:** `AdminPassword123!`
- **CMS URL:** `http://localhost:5173/admin/login`
"# Blog" 
"# Blog" 
"# softrateblog" 
