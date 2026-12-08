# Implementation Plan

## Phase 0 — Audit and planning
- [x] Confirm repository identity, visibility, default branch, and initial state.
- [x] Confirm repository is empty; no existing application code or commits.
- [x] Establish architecture, curriculum map, schema proposal, security and free-tier notes.

## Phase 1 — Foundation and premium UI
- [x] React + TypeScript + Vite foundation and strict checks.
- [x] Responsive dashboard, navigation and theme.
- [x] GitHub Actions CI; main-branch checks passed.

## Phase 2 — Accounting and SAP fundamentals
- [x] Add the initial six-lesson accounting fundamentals release.
- [x] Add bilingual English/Telugu lesson reader and language preference.
- [x] Add lesson completion, bookmarks, notes and quiz score persistence.
- [x] Add learning path, practice page, dashboard progress and lesson search.
- [x] Add an introductory five-lesson SAP & ERP foundations release.
- [ ] Expand SAP & ERP content with edition-specific configuration and process detail.
- [ ] Expand accounting curriculum to the full planned scope.
- [ ] Add export/restore for local learning records.
- [ ] Validate accessibility, mobile flows, persistence and CI before merge.

## Phase 3 — Complete SAP FI
- [x] Add nine bilingual FI lessons: General Ledger, AP, AR, Asset Accounting, Bank Accounting, India GST/TDS concepts, period/year-end close, ledgers/parallel accounting, and document splitting/profit-centre reporting.
- [x] Include process explanations, illustrative accounting entries, exercises, quizzes, troubleshooting, source links and edition/release caveats.
- [ ] Add guided configuration activities with separate Public Cloud and Private/On-Premise tracks.
- [ ] Add browser-level regression tests and a manual bilingual/mobile review.

## Phase 4 — CO and S/4HANA
- [x] Add nine bilingual CO lessons covering organisational structure, cost centres, activity types, allocations, internal orders, profit centres, product costing, WIP/variances, CO-PA/Margin Analysis and FI–CO integration.
- [x] Add two bilingual advanced S/4HANA lessons covering Material Ledger/actual costing and embedded analytics/CDS reporting.
- [x] Integrate all eleven lessons into the shared learning catalogue, learning path, search and existing progress features.
- [x] Update curriculum map, README and phase status.
- [ ] Complete technical-source review and Telugu terminology review.
- [ ] Run TypeScript, lint and production build; smoke-test all 31 lessons and persistence.

## Phase 5 — Configuration Academy
- [x] Add six On-Premise / Private Cloud lessons: IMG/SPRO lifecycle, enterprise structure, FI foundations, AP/AR, assets/banks/India localisation and CO configuration.
- [x] Add four Public Cloud lessons: CBC/workspaces, scope and organisational structure, configuration activities/roles, transports and extensibility.
- [x] Add three cross-edition consultant lessons: fit-to-standard, FI/CO blueprint and integration, testing/cutover/production support.
- [x] Add English/Telugu explanations, exercises, bilingual quizzes, edition caveats and SAP Help/Learning references.
- [x] Integrate the 13 lessons into the shared catalogue, learning path, search and existing learning features.
- [x] Update README, curriculum map and phase status.
- [ ] Pass TypeScript, lint and production build in GitHub Actions.
- [ ] Complete manual UI, source, Telugu and hands-on tenant review.

## Phase 6 — End-to-end business processes
- [x] Add ten bilingual lessons for P2P, O2C, R2R, A2R and Bank-to-Book.
- [x] Add FI-MM, FI-SD and FI-CO integration, month/year-end close and integrated case study.
- [x] Include process steps, illustrative accounting impact, controls, reconciliation, exception handling, exercises and bilingual quizzes.
- [x] Integrate lessons into the shared catalogue, learning path, search and local progress features.
- [ ] Pass TypeScript, lint and production build in GitHub Actions.
- [ ] Complete manual UI, SAP source, Telugu and hands-on tenant review.

## Phase 7 — Practical Scenario Lab
- [x] Add six interactive cases: vendor invoice/payment, customer billing/receipt, asset depreciation, bank reconciliation, goods receipt/GR/IR and FI-CO allocation/period close.
- [x] Add bilingual case briefs and accounting-impact summaries, three MCQs per case, immediate feedback and explanations.
- [x] Add score calculation, retry flow and best-score persistence in browser localStorage.
- [x] Integrate Scenario Lab navigation and responsive styling.
- [ ] Pass TypeScript, ESLint and production build.
- [ ] Complete desktop/mobile and Telugu manual smoke tests.

## Phase 8 — AI Tutor
- [x] Add bilingual tutor page with six modes: simple/deep explanation, journal entries, configuration, troubleshooting and interview preparation.
- [x] Retrieve up to four matching Academy lessons and attach related lesson links to each answer.
- [x] Add server-side Gemini Worker adapter with secret-only API key, exact-origin CORS, request limits and required per-IP rate limiter.
- [x] Document deployment, privacy, cost and validation steps; no provider secret is stored in the repository.
- [ ] Deploy/configure the Worker, Gemini secret, rate limiter and frontend endpoint.
- [ ] Run CI and manual English/Telugu, security and response-quality tests.

## Phase 9 — YouTube Academy
- [x] Add responsive YouTube Academy page with topic discovery and six curated learning tracks.
- [x] Add video and playlist search UI, YouTube privacy-enhanced embedded playback and direct YouTube search fallback.
- [x] Add local saved-video library, watched state and per-video notes.
- [x] Add server-side YouTube Data API Worker with API-key secret, exact-origin CORS, request validation, required per-IP rate limit, eight-result cap and six-hour query cache.
- [x] Document API setup, quota, privacy and validation.
- [ ] Deploy/configure YouTube API key, Worker rate limiter, allowed origin and frontend endpoint.
- [ ] Run CI and real API, embed, mobile, accessibility and persistence tests.

## Phase 10 — Interview preparation
- [x] Add an initial authored interview question bank across Beginner, Intermediate and Advanced levels and seven SAP FICO domains.
- [x] Add topic/level filters, practice and mock interview sessions, written answers, suggested answers and follow-up questions.
- [x] Add transparent keyword-coverage feedback, attempt history and weak-topic revision suggestions.
- [x] Add English/Telugu prompts and local browser persistence; no external AI service required.
- [ ] Expand and expert-review the question bank toward the planned inventory; validate all answers against current SAP Help/release guidance.
- [ ] Pass TypeScript, ESLint and production build; complete manual desktop/mobile and bilingual review.

## Phase 11 — Career Center
- [x] Add local job application tracker with edit/delete, stage filters, notes, follow-up dates and CSV export.
- [x] Add job-description text matching against a starter SAP FICO skill catalogue with learner self-assessment.
- [x] Add user-entered resume draft builder and plain-text export; no fabricated candidate history.
- [x] Persist career data locally; no job scraping, automatic applications, cloud sync or AI dependency.
- [ ] Pass TypeScript, ESLint and production build; complete manual CRUD, export, responsive and persistence tests.
- [ ] Consider scheduled reminders and formatted DOCX/PDF export only after separate requirements and privacy review.

## Phase 12 — QA, security and deployment
- [x] Add guarded local browser storage access for learning, scenario, YouTube, interview and career data.
- [x] Validate user-entered Career Center job URLs before opening external links.
- [x] Add static-host SPA route fallback and baseline security headers for Cloudflare Pages/Netlify.
- [x] Add Cloudflare Pages/Netlify deployment instructions, optional Worker setup notes and a manual release checklist.
- [x] Add static release checks to GitHub Actions for core routes, environment-secret guardrails and required deployment files.
- [ ] Pass the full current CI run: type-check, ESLint, static release checks and production build.
- [ ] Perform manual browser, mobile, accessibility, persistence, export and deployed-header checks.
- [ ] Commit a reproducible package lockfile and review dependency advisories before formal production release.
- [ ] Deploy only after owner configures hosting, domain/DNS and any optional Worker services.
- [ ] Complete expert SAP content and Telugu review.

## Release gate for every phase

1. Scope and acceptance criteria recorded.
2. Existing work audited before modification.
3. Implementation on a feature branch.
4. Type-check, lint, tests and production build pass.
5. Manual smoke test and limitations documented.
6. Phase status and pending work updated.
7. Merge to `main` only after review and all required checks pass.
