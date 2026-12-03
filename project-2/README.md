# Digital Skill Gap Analyzer (Offline-First Full-Stack Web Application)

A complete, offline-first career-readiness and technical skill assessment platform designed for students and fresh graduates. Evaluates technical proficiency through interactive assessments, identifies career-specific skill gaps, calculates weighted career readiness scores, recommends curated resources, and generates prerequisite-ordered learning roadmaps.

## Technology Stack
- **Frontend:** React 18, Vite, Bootstrap 5 (Local), Bootstrap Icons (Local), Chart.js, React Router v6
- **Backend:** Node.js, Express.js, REST API Architecture
- **Database:** SQLite (`better-sqlite3` with WAL mode & Foreign Keys enabled)
- **Security:** `bcryptjs`, `express-session` + `connect-sqlite3`, CSRF Protection, Prepared Statements, Rate Limiting

## Quick Start (Offline Setup)
1. **Install dependencies (while online):**
   ```bash
   npm run install:all
   ```
2. **Configure environment:**
   ```bash
   cp .env.example server/.env
   ```
3. **Initialize & Seed SQLite Database:**
   ```bash
   npm run db:init
   ```
4. **Build React Frontend for Offline Hosting:**
   ```bash
   npm run build
   ```
5. **Start Application (Works 100% Offline):**
   ```bash
   npm start
   ```
   Open `http://localhost:5000` in your browser.
