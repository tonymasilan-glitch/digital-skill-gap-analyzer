# System Architecture Documentation

## Overview
Digital Skill Gap Analyzer uses a three-tier offline-first architecture:
1. **Presentation Layer (`client/`):** React SPA compiled via Vite into static assets (`client/dist/`). Uses local Bootstrap 5 CSS/Icons and Chart.js without any external CDN dependencies.
2. **Application Layer (`server/`):** Express.js REST API handling authentication, session management, CSRF validation, assessment grading, skill-gap calculations, and roadmap generation. In production mode, Express also serves `client/dist/`.
3. **Persistence Layer (`server/data/skill_gap_analyzer.db`):** Embedded SQLite database accessed synchronously via `better-sqlite3` with `PRAGMA foreign_keys = ON` and `PRAGMA journal_mode = WAL`.
