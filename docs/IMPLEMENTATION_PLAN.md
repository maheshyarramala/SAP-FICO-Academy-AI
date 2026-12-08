# Implementation Plan

## Phase 0 — Audit and planning
- [x] Confirm repository identity, visibility, default branch, and initial state.
- [x] Confirm repository is empty; no existing application code or commits.
- [x] Establish architecture, curriculum map, schema proposal, security and free-tier notes.
- [ ] Review Phase 0 documents and approve Phase 1 scope.

## Phase 1 — Foundation and premium UI
- Create React + TypeScript + Vite application with strict lint/type-check/build.
- Add routing, responsive navigation, theme tokens, accessible UI primitives.
- Create dashboard shell, course catalogue shell, settings, and local persistence foundation.
- Add error boundaries, empty/loading states, README setup instructions, and CI.
- No AI keys or backend credentials required.

## Phase 2 — Accounting and SAP fundamentals
- [x] Deliver 11 bilingual beginner accounting and SAP/ERP foundation lessons (6 accounting, 5 SAP).
- [x] Add lesson reader, course library, roadmap, bilingual display, search, progress, bookmarks and notes.
- [x] Add foundational quizzes with explanations, saved best scores and practice review.
- [ ] Add browser E2E coverage and complete a manual responsive smoke test.
- [ ] Review and merge only after CI passes.

## Phase 3 — Complete SAP FI
- General Ledger, AP, AR, Asset Accounting, Bank Accounting, tax concepts for India.
- Include process flows, accounting entries, configuration context, integrations, and edition labels.

## Phase 4 — CO and S/4HANA
- Cost/profit centers, internal orders, product costing, Margin Analysis/CO-PA.
- Universal Journal, Business Partner, ledgers, document splitting, Material Ledger, analytics, migration and release-specific concepts.

## Phase 5 — Configuration Academy
- On-Premise/Private Cloud IMG/SPRO learning where applicable.
- Public Cloud configuration activities, CBC/ configuration environment and supported apps where applicable.
- Guided configuration exercises, dependencies, validation and troubleshooting.

## Phase 6 — End-to-end business processes
- Procure-to-Pay, Order-to-Cash, Record-to-Report, Acquire-to-Retire, Bank-to-Book.
- FI-MM, FI-SD, FI-CO integration and period/year-end closing.

## Phase 7 — Practical Scenario Lab
- Simulated vendor/customer invoices and payments, GL, assets, depreciation, bank reconciliation, valuation, CO postings, intercompany and closing.
- Explain expected accounting impact and score the learner's reasoning.
- Explicitly state that this is a simulation, not a connected SAP tenant.

## Phase 8 — AI Tutor
- Provider abstraction, secure proxy, optional BYOK, retrieval from verified course content.
- Explain simply/in depth, Telugu support, examples, journal entries, configuration, troubleshooting and JD analysis.
- Useful non-AI fallback and usage/error handling.

## Phase 9 — YouTube Academy
- API-backed metadata search, embedded playback, topic filters, curated playlists, notes and watch progress.
- Quota-aware caching and direct-search fallback.

## Phase 10 — Interview preparation
- Topic/level-based question bank, mock interviews, answer feedback, scoring and revision plans.
- No fabricated question-bank counts; content targets are tracked as authored/verified inventory.

## Phase 11 — Career Center
- Job tracker, reminders, follow-ups, JD skill-gap analysis and resume builder.
- CSV export; no scraping or automatic applications; never invent candidate experience.

## Phase 12 — QA, security and deployment
- Unit, integration, browser E2E, accessibility and responsive checks.
- Security review, secret scan, backup/restore, offline tests, free-host deployment guide.
- Merge only when checks pass and no unresolved critical issue remains.

## Release gate for every phase

1. Scope and acceptance criteria recorded.
2. Existing work audited before modification.
3. Implementation on a feature branch.
4. Type-check, lint, tests and production build pass.
5. Manual smoke test and limitations documented.
6. Phase status and pending work updated.
7. Merge to `main` only after review and all required checks pass.
