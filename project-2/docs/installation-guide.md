# Offline Installation & Setup Guide

## Prerequisites
- Node.js LTS (v18.x or v20.x recommended)
- npm (comes bundled with Node.js)

## Step 1: Install Packages (Requires Internet Once)
Run from the root directory:
```bash
npm run install:all
```
This downloads all frontend (React, Vite, Bootstrap 5, Bootstrap Icons, Chart.js) and backend (`express`, `better-sqlite3`, `bcryptjs`) dependencies locally into `node_modules/`.

## Step 2: Environment Setup
Copy `.env.example` to `server/.env` and update `SESSION_SECRET`.

## Step 3: Initialize Local SQLite Database
```bash
npm run db:init
```
This creates `server/data/skill_gap_analyzer.db`, runs `database/schema.sql`, and populates `database/seed.sql` with 5 career paths, 18 technical skills, 50+ assessment questions, and curated learning resources.

## Step 4: Build & Run Offline
Disconnect from the internet and run:
```bash
npm run build
npm start
```
Navigate to `http://localhost:5000`. All assets, charts, icons, and data load locally.
