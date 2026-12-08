# Architecture — SAP FICO Academy AI

**Status:** Proposed baseline; validate during Phase 1 before locking dependencies.

## Product boundaries

This is a learning and career-support web application, not an SAP system. Scenario Lab exercises simulate business postings and process outcomes; they must never imply that they connect to or execute transactions in a live SAP tenant.

## High-level design

```text
React + TypeScript SPA
  ├── Learning experience (curriculum, lessons, search)
  ├── Practice (quizzes, flashcards, scenario simulator)
  ├── AI tutor / interview coach
  ├── YouTube Academy
  ├── Career Center / job tracker
  └── Settings, export, accessibility
        |
        ├── Local-first repository (IndexedDB)
        |     ├── notes, bookmarks, progress, attempts
        |     └── offline lesson cache and sync queue
        |
        └── Optional hosted services
              ├── Supabase Auth + PostgreSQL + RLS
              └── Edge functions / Cloudflare Worker
                    ├── AI provider proxy
                    └── YouTube metadata proxy (if needed)
```

## Frontend

- React, TypeScript, Vite; strict TypeScript.
- Tailwind CSS and accessible, keyboard-friendly UI components.
- React Router for route-level navigation.
- TanStack Query for remote request caching and invalidation.
- Feature-oriented modules; UI components must not own database or provider secrets.
- Responsive desktop-first layout that remains usable on mobile.
- Premium dark navy / electric-blue visual direction, with readable contrast and optional light theme.

## Data and offline-first behavior

- Content curriculum is versioned, structured data checked into the repository.
- IndexedDB stores local preferences, notes, bookmarks, lesson progress, quiz attempts, flashcards, and job tracker records.
- A repository/data-access layer isolates local storage from optional Supabase persistence.
- Sync is opt-in and conflict behavior must be explicit; never silently overwrite newer user data.
- Provide JSON export/import and CSV export for job applications.
- Supabase is optional for a single-user local deployment; no account is required to explore bundled public course content.

## AI provider abstraction

Define a provider interface rather than binding the app to one vendor. Initial adapter candidates may include Gemini and other providers whose current free-tier terms are verified at implementation time.

- AI calls must pass through a server/edge proxy when a secret key is used.
- BYOK keys must never appear in source code, browser bundles, URLs, logs, analytics, or Git history.
- If the user chooses local-only BYOK, explain that browser storage is not a secure vault against malicious extensions or compromised devices. Prefer server-side encrypted secret storage when a backend is configured.
- Free-tier models, quotas, geographic eligibility, and terms can change; display current configured limits instead of promising unlimited free use.
- The app remains useful without AI: lessons, reference material, quizzes, and saved notes must work independently.
- Tutor answers should use retrieved course/source material, cite links, label uncertainty, and distinguish verified facts from generated suggestions.

## Content architecture

Each course item should have stable IDs and fields for:
- module, topic, title, summary, prerequisites, objectives
- English content and Telugu explanation
- edition applicability: On-Premise, Private Cloud, Public Cloud, or shared
- release/version scope where known
- examples, journal entries, configuration steps, T-codes/Fiori apps, tables
- common errors, troubleshooting, practice, quiz references
- source references, source type, review date, verification status

Do not present one universal configuration path when deployment editions differ. Public Cloud content should focus on supported configuration activities and apps; On-Premise/Private Cloud may cover IMG/SPRO where applicable.

## YouTube integration

- Search official YouTube metadata via YouTube Data API v3 when an API key and quota are available.
- Playback uses the YouTube IFrame Player; do not download, strip ads, or re-host videos.
- Curated video records should store video ID, title, channel, published date, duration if available, topic, language, source URL, and last checked date.
- Prefer SAP official learning content and reputable educators; review relevance and accuracy manually.
- Search freshness does not equal technical correctness. Label curated vs automatically discovered results.
- Handle API quota exhaustion with cached curated links and direct YouTube search links.

## Career Center

Job tracker data is user-owned and private. No scraping or automated application submission. User manually saves jobs and records status, recruiter details, follow-ups, notes, and outcomes. JD analysis should identify skill gaps without fabricating experience.

## Observability and quality

- No sensitive prompt, API key, resume, or job-tracker data in telemetry.
- Add automated tests for data access, content rendering, progress, quiz scoring, exports, and security-sensitive boundaries.
- Add accessible labels, keyboard navigation, semantic headings, and visible focus states.
- Provide a clear error state for offline, quota, authentication, and provider failures.
