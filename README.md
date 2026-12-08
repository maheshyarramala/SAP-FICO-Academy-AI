# SAP FICO Academy AI

A personal, beginner-first, English-only SAP S/4HANA Finance (FI) and Controlling (CO) learning web app.

## Current status

- Phase 0: architecture and curriculum baseline complete.
- Phase 1: React + TypeScript + Vite foundation merged to `main`.
- Phase 2: Accounting and SAP & ERP Foundations merged to `main`.
- Phase 3: SAP Financial Accounting (FI) content implemented directly on `main`; automated checks passed. Manual browser and content review remain outstanding.
- Phase 4: SAP Controlling (CO) and advanced S/4HANA content implemented directly on `main`; TypeScript, ESLint and production build passed in GitHub Actions. Manual browser and content review remain outstanding.
- Phase 5: SAP Configuration Academy implemented directly on `main`; automated checks passed. Manual review remains outstanding.
- Phase 6: End-to-End Business Processes implemented directly on `main`; TypeScript, ESLint and production build passed. Manual review remains outstanding.
- Phase 7: Practical Scenario Lab implemented directly on `main`; TypeScript, ESLint and production build passed. Manual review remains outstanding.
- Phase 8: AI Tutor UI and server-side Gemini Worker adapter implemented on `main`; frontend TypeScript, ESLint and production build passed in GitHub Actions run `48075106684`. Live activation still requires Cloudflare/Gemini configuration and end-to-end validation.
- Phase 9: YouTube Academy UI, topic tracks, local saved/watched/notes and server-side YouTube Data API Worker implemented on `main`; TypeScript, ESLint and production build passed in GitHub Actions run `48076374539`. API-powered search requires Cloudflare/Google API configuration and end-to-end validation.
- Phase 10: Interview Preparation Academy implemented on `main` with an initial 18-question bank, three levels, seven domains, practice/mock sessions, written answers, keyword-coverage feedback and local progress. Automated checks and manual review are pending.

## Available learning content

**68 English lessons across eight modules:**

- Accounting Fundamentals — 6 lessons.
- SAP & ERP Foundations — 5 lessons.
- SAP Financial Accounting (FI) — 9 lessons covering GL, AP, AR, Asset Accounting, Bank Accounting, India GST/TDS concepts, period-end/year-end close, ledgers/parallel accounting and document splitting.
- SAP Controlling (CO) — 9 lessons covering CO structure, cost centres, activity types, allocations, internal orders, profit centres, product costing, production variances/WIP, CO-PA/Margin Analysis and FI–CO integration.
- S/4HANA Advanced Finance — 2 lessons covering Material Ledger/actual costing and embedded analytics/CDS reporting.
- SAP Configuration Academy — 13 lessons: six On-Premise/Private Cloud lessons, four Public Cloud lessons and three cross-edition consultant lessons.
- End-to-End Business Processes — 10 lessons covering P2P, O2C, R2R, A2R, Bank-to-Book, FI-MM, FI-SD, FI-CO, period/year-end close and an integrated case study.\n- S/4HANA Finance Configuration & Project Delivery — 14 source-informed lessons covering project preparation, fit-gap, global settings, G/L, AP, AR, assets, banking, CO, profitability, product costing, Group Reporting, migration, testing and go-live. The source is a 2019 SAP PRESS guide; lessons are original summaries and remain review-needed until checked against a target release.

Lessons include objectives, English explanations, examples, exercises, quizzes with explanations, key takeaways and further reading. SAP content is marked draft or review-needed and includes edition/release caveats. Configuration and process lessons are draft educational material: the app does not connect to SAP, execute IMG/CBC configuration or post live transactions.

## Source-informed content\n\nThe additional configuration/project-delivery lessons are informed by Stoil Jotev, *Configuring SAP S/4HANA Finance* (SAP PRESS / Rheinwerk, 2019; https://www.sap-press.com/4857). The academy uses original explanations and exercises with chapter/page references; it does not reproduce the book. Because the source predates current S/4HANA releases, configuration paths, apps, Public Cloud activities and tax details must be verified for the target system.\n\n## Learning features

- Learning path and searchable lesson catalogue.
- English-only interface and lesson content.
- Lesson completion and dashboard progress.
- Bookmarks and personal notes.
- Quiz attempts and saved best scores.
- Practical Scenario Lab with six interactive business cases, answer feedback and locally saved best scores.
- AI Tutor interface with English/Telugu modes, six tutoring styles and relevant lesson retrieval; live answers require a separately deployed secure backend.
- YouTube Academy with topic discovery, curated learning tracks, video/playlist search, embedded playback, saved items, watched status and personal notes. API search requires a separately deployed secure backend; direct YouTube search remains available.
- Interview Preparation Academy with 18 initial authored questions, three difficulty levels, seven domains, practice/mock sessions, suggested answers, follow-up questions, keyword-coverage feedback and local attempt history. Scoring is not AI or semantic assessment; see Phase Status for limitations.
- Career Center with a local job application tracker, follow-up dates, CSV export, job-description skill matching and a user-entered resume draft builder. No job scraping, automatic applications or fabricated resume content; see Phase Status for limitations.
- Phase 12: release hardening adds guarded browser storage, validated external job links, static-host SPA routing, baseline security headers, static release checks in CI and a Cloudflare Pages/Netlify deployment guide. Manual browser/accessibility/live-service validation, a dependency lockfile and actual hosting deployment remain outstanding.
- Core lessons and local progress work without login or an AI key. The optional AI Tutor requires a separately configured server-side Gemini key and Cloudflare Worker.

## Technology and local setup

- React + TypeScript + Vite
- React Router
- Tailwind CSS and responsive custom UI
- Browser localStorage for learning records
- GitHub Actions for type-check, lint and production build

Requirements: Node.js 22 or newer and npm.

```bash
npm install
npm run dev
```

Validation commands:

```bash
npm run typecheck
npm run lint
npm run build
```

## Learning data and privacy

Lesson content is bundled with the app. Language preference, completion, bookmarks, notes, quiz scores and Scenario Lab best scores are stored in this browser's local storage. Clearing browser site data can remove this information. It does not sync across devices yet. Do not store passwords, API secrets or sensitive information in lesson notes.

## Content accuracy and tax disclaimer

Accounting examples are simplified for learning. SAP capabilities, configuration activities, apps, tables and postings can vary by edition, release, localisation and configuration. Verify implementation details in SAP Help for the exact system in use.

India GST/TDS lessons use hypothetical figures to explain accounting concepts. They are not tax/legal advice and do not establish current tax rates, thresholds or applicability. Confirm live transactions with official government guidance and a qualified tax professional.

The app is a learning companion, not a connected SAP tenant or a source of live postings.

## Roadmap

See [YouTube Academy Setup Guide](docs/YOUTUBE_ACADEMY_SETUP.md), [AI Tutor Deployment Guide](docs/AI_TUTOR_DEPLOYMENT.md), [Implementation Plan](docs/IMPLEMENTATION_PLAN.md), [Curriculum Map](docs/CURRICULUM_MAP.md), [Architecture](docs/ARCHITECTURE.md), [Security](docs/SECURITY.md) and [Phase Status](docs/PHASE_STATUS.md).
