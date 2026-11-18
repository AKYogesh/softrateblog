# TechPulse Technology Blog Platform — Production Deployment Guide

## 1. Overview
TechPulse is a production-grade full-stack MERN blogging platform featuring an authoritative corporate editorial design system, automated scheduled publishing, real-time external technology news discovery (via RSS feeds and APIs), and secure administrative CMS workflows.

---

## 2. Environment Variables Specification

Create `.env` in the `server/` directory:

```env
# Server Configuration
PORT=5000
NODE_ENV=production

# Database (MongoDB Atlas)
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/techpulse?retryWrites=true&w=majority

# Security & Authentication
JWT_SECRET=your_long_random_production_jwt_secret_key_here
JWT_EXPIRES_IN=7d

# Initial Admin Credentials (seeded on first boot if no admin exists)
DEFAULT_ADMIN_EMAIL=admin@techpulse.io
DEFAULT_ADMIN_PASSWORD=YourStrongPasswordHere!
DEFAULT_ADMIN_NAME=Executive Editorial Director

# Cloudinary Image Hosting (Optional - fallback is local disk storage /uploads)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# External Technology News Crawler
NEWS_REFRESH_INTERVAL=30
```

---

## 3. MongoDB Atlas Configuration
1. Log in to [MongoDB Atlas](https://www.mongodb.com/atlas).
2. Create a new cluster (M0 Free Tier or dedicated).
3. Under **Database Access**, create a user with read/write privileges.
4. Under **Network Access**, add IP `0.0.0.0/0` (or your production hosting IP).
5. Click **Connect** → **Drivers** → Node.js, copy the connection string, and set it as `MONGODB_URI`.

*Note: In local development, if no `MONGODB_URI` is provided, the platform automatically starts an embedded in-memory MongoDB runner so the platform works out of the box with zero external dependencies.*

---

## 4. Cloudinary Image Storage Configuration
1. Sign up for a free [Cloudinary](https://cloudinary.com/) account.
2. From your Cloudinary Dashboard, copy:
   - `CLOUDINARY_CLOUD_NAME`
   - `CLOUDINARY_API_KEY`
   - `CLOUDINARY_API_SECRET`
3. Add these to your server environment variables. When configured, image uploads are securely hosted on Cloudinary's global CDN; if unconfigured, files are stored safely in `server/uploads/`.

---

## 5. Deployment Options

### Option A: Unified Monolith (Render / Railway / Heroku / DigitalOcean)
In production, Express serves the built React static files from `client/dist/`.

1. **Build Step:**
   ```bash
   cd client && npm install && npm run build
   cd ../server && npm install
   ```
2. **Start Step:**
   ```bash
   node server/server.js
   ```
3. Set `NODE_ENV=production` and `MONGODB_URI`.

### Option B: Decoupled Deployment
- **Frontend (Vercel / Netlify):**
  - Root directory: `client`
  - Build command: `npm run build`
  - Output directory: `dist`
  - Set `VITE_API_URL` to your backend URL.
- **Backend (Render / Railway / AWS ECS):**
  - Root directory: `server`
  - Start command: `node server.js`
  - Ensure CORS origins match your frontend domain.

---

## 6. SEO, Sitemap & Verification
- **Dynamic XML Sitemap:** Automatically generated and updated at `/sitemap.xml`.
- **Search Engine Crawlers:** Managed via `/robots.txt`.
- **Structured Data:** Open Graph titles, descriptions, and schema tags are integrated into all published articles.
