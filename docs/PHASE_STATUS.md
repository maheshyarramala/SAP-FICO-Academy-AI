# Phase Status

## Product language decision — English only

**Decision (2026-12-08):** The learner-facing product is English-only. The EN/TE language switch and Telugu lesson display have been removed; the application always renders English. Legacy Telugu fields remain in source data for now and are not displayed. Their physical deletion is not claimed as complete.


Last updated: 2026-12-08

## Phase 0 — Planning and architecture

**Status: Complete.** Architecture, curriculum, data model, security and free-tier planning are committed to `main`.

## Phase 1 — Foundation and premium UI

**Status: Complete and merged to `main`.**

- React 19 + TypeScript + Vite foundation.
- Responsive navy/electric-blue dashboard and navigation.
- Strict TypeScript, ESLint and GitHub Actions CI.
- Main-branch CI passed dependency installation, type-check, lint and production build.

## Phase 2 — Accounting and SAP fundamentals

**Status: Merged to `main` in PR #2.**

- Six beginner Accounting Fundamentals lessons.
- Five SAP & ERP Foundations lessons.
- English and Telugu objectives, explanations, examples, exercises, key takeaways and quizzes.
- Learning path, lesson reader, search, completion, bookmarks, notes and quiz-score persistence.
- Browser localStorage only; no account or cross-device sync.

## Phase 3 — SAP Financial Accounting (FI)

**Status: Implemented directly on `main`; automated validation passed. Manual browser review remains outstanding.**

### Nine authored bilingual FI lessons

1. General Ledger Accounting in SAP S/4HANA.
2. Accounts Payable: supplier invoices and payments.
3. Accounts Receivable: customer billing and collections.
4. Asset Accounting: acquisition, depreciation and retirement.
5. Bank Accounting, house banks and bank reconciliation.
6. India tax fundamentals in SAP FI: GST and TDS.
7. Period-end and year-end closing in SAP FI.
8. Ledgers, currencies and parallel accounting in S/4HANA.
9. Document splitting, profit centres and financial reporting.

### Learning content included

- English and Telugu learning objectives and explanations.
- Worked accounting-entry illustrations with INR examples.
- Process walkthroughs, master-data concepts and key controls.
- Exercises and three-question quizzes with answer explanations.
- Common errors and troubleshooting guidance.
- SAP edition/release caveats and further-reading links.
- GST/TDS content is educational only; examples are hypothetical and are not legal/tax advice.

### Catalogue and application integration

- FI lessons are included in the shared lesson catalogue and learning path.
- Lesson counts, completion progress, search, practice, bookmarks and notes use the existing learning features.
- Fixed duplicate SAP foundation entries by using the unified catalogue once.
- FI lessons are marked draft pending detailed technical and English terminology review.

### Limitations and remaining work

- Configuration Academy is not yet implemented. Do not use this release as a step-by-step configuration manual.
- Public Cloud and Private Cloud/On-Premise configuration tracks are not yet separated into guided exercises.
- No connected SAP tenant, live posting, tax calculation engine, cloud sync, AI Tutor or YouTube integration.
- Browser localStorage is device/browser-specific.
- Manual browser, accessibility, responsive and Telugu terminology review remains outstanding.

### Validation gate

- [x] TypeScript type-check — passed in GitHub Actions run `48068223403`.
- [x] ESLint — passed in GitHub Actions run `48068223403`.
- [x] Production build — passed in GitHub Actions run `48068223403`.
- [ ] Manual smoke test of all 20 lessons, language toggle, quizzes, progress, bookmarks and notes.
- [ ] Review GST/TDS disclaimers, accounting examples and SAP edition/release terminology.

## Phase 4 — SAP Controlling (CO) and Advanced S/4HANA

**Status: Implemented directly on `main`; TypeScript, ESLint and production build passed. Manual browser, technical-source and Telugu terminology review remain outstanding.**

### Nine bilingual CO lessons

1. Introduction to SAP Controlling and its organisational structure.
2. Cost Centre Accounting: master data, planning and actual costs.
3. Activity Types, Statistical Key Figures and Cost Allocations.
4. Internal Orders: collecting, monitoring and settling costs.
5. Profit Centre Accounting and responsibility reporting.
6. Product Costing: cost estimates and cost components.
7. Production Variances, WIP and Settlement.
8. Profitability Analysis (CO-PA) and Margin Analysis.
9. FI–CO Integration and the Universal Journal.

### Two advanced S/4HANA lessons

10. Material Ledger and Actual Costing fundamentals.
11. S/4HANA Finance reporting and embedded analytics.

### Learning content and integration

- English and Telugu objectives, detailed explanations, examples and key takeaways.
- Practical INR calculations and business exercises.
- Three-question quizzes with bilingual answer explanations per lesson.
- Common controls, error analysis and troubleshooting guidance.
- Edition/release caveats and SAP Help / SAP Learning further-reading links.
- Integrated into the shared catalogue, learning path, search, bookmarks, notes, quizzes and progress tracking.
- Lesson catalogue now contains 31 lessons: 6 Accounting, 5 SAP Foundations, 9 FI, 9 CO and 2 S/4HANA Advanced.

### Important limitations

- All Phase 4 lessons are draft learning material, not verified implementation runbooks.
- No step-by-step IMG/SPRO or Public Cloud CBC configuration has been added; that is Phase 5.
- No connected SAP tenant, live postings, costing runs, allocation runs or analytics backend.
- Material Ledger and actual costing are explained separately; actual costing is not implied to be active in every customer system.
- CO-PA approaches, Margin Analysis, apps, CDS views and technical details vary by release and deployment edition.
- Manual browser, mobile, accessibility, technical-source and Telugu terminology review remains outstanding.

### Validation gate

- [x] TypeScript type-check — passed in GitHub Actions runs `48069194077`, `48069221159` and `48069249617`.
- [x] ESLint — passed in the same runs.
- [x] Production build — passed in the same runs.
- [ ] Smoke test all 31 lessons, module navigation, bilingual toggle, quizzes, progress, bookmarks and notes.
- [ ] Review CO calculations, accounting terminology, SAP edition/release caveats and source accuracy.

## Phase 5 — SAP Configuration Academy

**Status: Implemented directly on `main`; TypeScript, ESLint and production build passed in GitHub Actions run `48070285522`. Manual browser, hands-on SAP tenant, technical-source and Telugu terminology review remain outstanding.**

### Thirteen bilingual configuration lessons

**On-Premise / Private Cloud track — 6 lessons**
1. IMG, SPRO and the configuration lifecycle.
2. Enterprise Structure: company, company code and assignments.
3. FI foundations: chart of accounts, fiscal year, posting periods and document controls.
4. AP/AR subledger, reconciliation and payment controls.
5. Asset Accounting, banks and India localisation.
6. CO configuration: controlling area, cost centres, activity types and allocations.

**Public Cloud track — 4 lessons**
7. CBC, Project Experience and implementation workspaces.
8. Scope selection, country settings and organisational structure.
9. Finance configuration activities, roles and business configuration.
10. Configuration transports, extensibility and release-safe design.

**Cross-edition consultant skills — 3 lessons**
11. Fit-to-standard workshops, requirements and gap analysis.
12. FI/CO configuration blueprint, dependencies and integration.
13. Configuration testing, transports, cutover and production support.

### Learning content and integration

- English and Telugu objectives, explanations, examples, exercises and key takeaways.
- Two-question bilingual quizzes per lesson with answer explanations.
- Edition labels, release caveats and official SAP Help / SAP Learning further reading.
- Added as a sixth module in the shared course catalogue and learning path.
- Lessons participate in existing search, bookmarks, notes, quizzes and local progress tracking.
- Total catalogue: **44 lessons across six modules** — 6 Accounting, 5 SAP Foundations, 9 FI, 9 CO, 2 Advanced S/4HANA and 13 Configuration Academy.

### Important limitations

- All Phase 5 content is draft educational material, not a verified step-by-step configuration runbook.
- The app does not connect to SAP, execute SPRO/CBC activities, save configuration, create transports or post transactions.
- IMG paths, transaction codes, activity IDs and exact settings are intentionally not invented; they must be checked in the target release and tenant.
- Public Cloud activities, roles, transport capabilities and CBC flow vary by release, country and 2-system/3-system landscape.
- India GST/TDS and statutory requirements require current specialist validation; no tax rates or legal advice are supplied.
- Manual browser, mobile, accessibility, source-accuracy and Telugu terminology review remains outstanding. No hands-on SAP tenant validation has been performed.

### Validation gate

- [x] TypeScript type-check — passed.
- [x] ESLint — passed.
- [x] Production build — passed (GitHub Actions run `48070285522`).
- [ ] Smoke-test all 44 lessons, module navigation, language toggle, quizzes, progress, bookmarks and notes.
- [ ] Review configuration terminology, edition/release caveats and cited SAP sources.
- [ ] Hands-on exercises require an authorised SAP training tenant; none is connected to this app.


## Phase 6 — End-to-End Business Processes

**Status: Implemented directly on `main`; TypeScript, ESLint and production build passed in GitHub Actions run `48073613659`. Manual browser, source, Telugu terminology and hands-on SAP tenant review have not yet been performed.**

### Ten bilingual process lessons

1. Procure-to-Pay (P2P): purchase request, PO, goods receipt, GR/IR, invoice verification and supplier payment.
2. Order-to-Cash (O2C): sales order, delivery, goods issue, billing, receivables and incoming payment.
3. Record-to-Report (R2R): journals, reconciliations, adjustments, trial balance and financial statements.
4. Acquire-to-Retire (A2R): acquisition, capitalisation, depreciation, transfer and retirement.
5. Bank-to-Book: bank statements, matching, clearing and reconciliation.
6. FI-MM integration: material valuation, goods movements, GR/IR and invoice differences.
7. FI-SD integration: goods issue, billing, revenue, tax and customer receivables.
8. FI-CO integration: cost centres, internal orders, profit centres, allocations and settlement.
9. Month-end and year-end close: close calendar, valuations, reconciliations, review and carryforward.
10. Integrated distributor case study connecting purchasing, sales, FI, CO and close controls.

### Content and integration

- English and Telugu objectives, explanations, process steps, key takeaways and practical exercises.
- Two-question bilingual quizzes with answer explanations per lesson.
- Illustrative accounting impacts, reconciliation points, control checks and exception handling.
- Integrated into the shared lesson catalogue, learning path, search, bookmarks, notes, quizzes and local progress tracking.
- Catalogue now contains **54 lessons across seven modules**.

### Important limitations

- Lessons are draft educational material, not verified implementation runbooks or tenant-specific procedures.
- Journal entries are simplified illustrations; exact postings depend on account determination, valuation, country, ledger, release and configuration.
- No connected SAP tenant, live transaction posting, automatic process execution or tax calculation is provided.
- Public Cloud and On-Premise/Private Cloud user interfaces and process capabilities can differ by release and scope.
- SAP Help/Learning references are starting points; individual process statements and Telugu terminology still require expert review.

### Validation gate

- [x] TypeScript type-check — passed in GitHub Actions run `48073613659`.
- [x] ESLint — passed in GitHub Actions run `48073613659`.
- [x] Production build — passed in GitHub Actions run `48073613659`.
- [ ] Smoke-test all 54 lessons, module navigation, language toggle, quizzes, progress, bookmarks and notes.
- [ ] Review accounting examples, process variants, SAP edition/release caveats and Telugu terminology.
- [ ] Hands-on validation in an authorised SAP training tenant; none is connected to this app.

## Next phases

- Phase 4: Controlling (CO) and additional S/4HANA advanced concepts — implemented.
- Phase 5: Edition-specific Configuration Academy — implemented; manual review pending.
- Phase 6: End-to-End Business Processes — automated checks passed; manual review pending.
- Later phases: Practical Scenario Lab, AI Tutor, YouTube Academy, interview preparation, Career Center and production QA.



## Phase 7 — Practical Scenario Lab

**Status: Implemented directly on `main`; TypeScript, ESLint and production build passed in GitHub Actions run `48073613659`. Manual browser and English editorial review remain outstanding.**

### Interactive learning cases

- Vendor invoice and supplier payment: expense/payable recognition and clearing.
- Customer billing and partial receipt: receivables, incoming cash and open balance.
- Asset acquisition and straight-line depreciation: capitalisation and annual allocation.
- Bank statement reconciliation: bank fee posting and unmatched receipt investigation.
- Goods receipt and GR/IR: inventory valuation and invoice timing differences.
- Cost centre allocation and period close: allocation calculation and close controls.

Each case includes a bilingual business brief, three multiple-choice decision questions, immediate answer feedback, explanations, an illustrative accounting impact summary, score and local best-score persistence. The new route is available from Scenario Lab in the Learn navigation.

### Limitations

- This is a deterministic educational quiz/simulation, not a SAP emulator or connected SAP tenant.
- It does not create journal documents, run SAP configuration, calculate tax, or execute postings.
- Examples are simplified and exact SAP accounting depends on configuration, valuation, country and release.
- Scenario results are stored only in this browser's localStorage.

### Validation gate

- [x] TypeScript type-check — passed in GitHub Actions run `48073613659`.
- [x] ESLint — passed in GitHub Actions run `48073613659`.
- [x] Production build — passed in GitHub Actions run `48073613659`.
- [ ] Manually test all six cases, answer feedback, scoring, restart, persistence and English/Telugu display on desktop and mobile.


## Phase 8 — AI Tutor

**Status: Frontend and server-side provider adapter implemented directly on `main`; TypeScript, ESLint and production build passed in GitHub Actions run `48075106684`. Live AI activation requires external Cloudflare/Gemini setup; deployment and end-to-end tests remain pending.**

### Implemented

- Added an AI Tutor page connected to the existing Grow navigation.
- English and Telugu modes with six learning styles: simple explanation, detailed explanation, journal entries, configuration guidance, troubleshooting and interview preparation.
- Local curriculum retrieval selects up to four relevant lessons from the 54-lesson catalogue and supplies concise lesson context to the tutor request.
- Displays related Academy lesson links with each response; chat state is held in component memory only and is not persisted to localStorage.
- Added a server-side Cloudflare Worker Gemini adapter. Provider credentials are read from a Worker secret, never from React/Vite code.
- Worker includes exact-origin CORS checks, JSON/body/question limits, a required per-IP rate-limiter binding, configurable model and safe-response instructions against invented SAP transaction codes, Fiori IDs, IMG paths and release-specific claims.
- Added `docs/AI_TUTOR_DEPLOYMENT.md` with setup, deployment, privacy and validation steps; `.env.example` contains only the public endpoint variable.

### Important setup and limitations

- The Worker is source code only; it has not been deployed. No Gemini API key has been supplied or committed.
- Live AI requests remain disabled until a Cloudflare Worker, Gemini server-side secret, rate-limiter binding and frontend `VITE_AI_TUTOR_ENDPOINT` are configured.
- The Worker sends the user's question, up to four relevant lesson excerpts and a short recent chat history to Google Gemini. Do not submit sensitive or confidential information.
- Rate limiting is per IP, not user authentication. Provider quotas and costs depend on Google's current terms; no unlimited/free usage is promised.
- The tutor is not connected to SAP and cannot inspect or post to a live tenant. It must label draft curriculum and uncertainty; official SAP Help remains authoritative.

### Validation gate

- [x] TypeScript type-check, ESLint and production build — passed in GitHub Actions run `48075106684`.
- [ ] Deploy and configure Cloudflare Worker, Gemini secret, exact allowed origin and rate limiter.
- [ ] Test English/Telugu, all six modes, retrieval, source links, CORS, size limits, rate limiting and provider errors.
- [ ] Verify API key is absent from client bundle, source maps, browser storage and Git history.
- [ ] Review answer quality against official SAP Help and release-specific sources.


## Phase 9 — YouTube Academy

**Status: Academy UI, curriculum topic tracks, local learning records and server-side YouTube Data API Worker source implemented directly on `main`; TypeScript, ESLint and production build passed in GitHub Actions run `48076374539`. Live API deployment/testing remain pending.**

### Implemented

- Added YouTube Academy at `/videos` using the existing navigation entry.
- Added topic discovery for accounting, S/4HANA, GL, AP/AR, Asset Accounting, Bank Accounting, CO, configuration, integrated processes and interview preparation.
- Added six structured learning tracks that guide topic searches.
- Added video and playlist search UI, responsive result cards and privacy-enhanced YouTube embed playback.
- Added saved video library, mark-watched state and per-video notes in browser localStorage.
- Added direct YouTube Search fallback when the optional API endpoint is not configured.
- Added a Cloudflare Worker adapter that keeps the YouTube Data API key server-side, checks exact-origin CORS, validates requests, requires per-IP rate limiting, limits results to eight and caches query/type results for six hours.
- Added Worker configuration template, frontend endpoint variable and setup/quota/privacy guide.

### Limitations and setup

- The Worker source is committed but not deployed. API-powered search requires a Google Cloud project with YouTube Data API v3 enabled, a server-side `YOUTUBE_API_KEY` secret, Cloudflare rate-limiter binding, exact allowed origin and frontend `VITE_YOUTUBE_API_ENDPOINT`.
- Without the endpoint, direct YouTube search opens externally; in-app results and embeds require API setup.
- Search quota is consumed by YouTube Data API. Six-hour caching and per-IP rate limiting reduce repeat calls but do not guarantee unlimited use. Review Google's current quota and terms.
- Third-party video availability, accuracy and embed permissions are controlled by publishers. No downloading, scraping or rehosting is implemented.
- Saved items, watched IDs and notes are local to this browser and do not sync across devices.

### Validation gate

- [x] TypeScript, ESLint and production build — passed in GitHub Actions run `48076374539`.
- [ ] Deploy Worker and test real video/playlist search and playback.
- [ ] Test saved items across searches, watched state, notes and refresh persistence.
- [ ] Test mobile layout, Telugu labels, accessibility, API quota/rate-limit errors and direct-search fallback.
- [ ] Verify the API key is absent from browser bundles, source maps, browser storage and Git history.

## Phase 10 — Interview Preparation Academy

**Status: Implemented directly on `main`; automated validation is pending.** The new page is connected at `/interviews` through the existing Interview Prep navigation item.

### Current release

- 18 authored questions across Beginner, Intermediate and Advanced levels.
- Seven domains: Accounting, SAP FI, SAP CO, Configuration, Integration, Project & Support, and Scenario.
- Practice-all and five-question mock interview sessions, filtered by level and domain.
- Written answer submission with a transparent 0–10 keyword-coverage rubric, matched/missed concept feedback, suggested answer and follow-up question.
- Attempt history, average score, strong-answer count and weakest-domain revision suggestions.
- English/Telugu question prompts and suggested answers; technical SAP/accounting terms remain in English.
- Attempts persist in browser localStorage only; no login, cloud sync, AI service or API key is required.

### Scoring and content limitations

- Scoring checks for listed English keywords/phrases. It does not understand meaning, grammar, equivalent wording or answer quality; Telugu-only prose can be under-scored. Users should retain key SAP/accounting terms in English when practising.
- This is a guided revision signal, not AI assessment, a hiring score or a substitute for interviewer feedback.
- The 18 questions are an initial authored bank, not completion of the longer roadmap inventory. No 500/200 question-bank target is claimed as complete.
- Suggested answers are educational drafts. Validate edition/release-specific behaviour against SAP Help and the target system.
- Progress remains in the current browser/device and can be cleared from the page.

### Validation gate

- [ ] TypeScript type-check.
- [ ] ESLint.
- [ ] Production build.
- [ ] Manual desktop/mobile, English/Telugu and local persistence smoke test.
- [ ] Functional review of question selection, mock session completion and scoring edge cases.

## Phase 11 — Career Center

**Status: Implemented directly on `main`; TypeScript, ESLint and production build passed in GitHub Actions run `48081042435`.** Career Center is connected to the existing navigation route `/career`.

### Current release

- Job application tracker: create, edit, delete, search and filter opportunities across Saved, Applied, Assessment, Interview, Offer and Rejected stages.
- Job records include company, role, location, optional posting URL, applied date, follow-up date and notes.
- Follow-up due count is calculated when the page is opened; no background reminders or push notifications are sent.
- CSV export of job tracker records.
- Job-description skill-gap helper: paste JD text and compare it against a fixed starter list of 26 SAP FICO/accounting skills; users self-mark skills they can confidently demonstrate.
- Resume draft builder for contact details, headline, summary, skills, experience, education and projects/certifications; exports a plain-text draft.
- Career records and resume fields persist in browser localStorage only. No account, cloud sync, job-board scraping, automatic application submission or external AI processing.

### Limitations and user safeguards

- JD analysis is literal text matching against a small fixed catalogue, not semantic or AI analysis. It may miss synonyms, context and skills outside the catalogue.
- Skill confidence is self-assessed by the learner; it is not independently verified.
- Resume content is entirely user-entered. The tool does not invent employers, dates, achievements, projects, qualifications or certifications.
- Resume export is plain text, not a designed PDF/DOCX template.
- Follow-up dates are displayed/calculated in the app; there are no scheduled notifications.
- All information stays in the current browser profile and can be lost if site data is cleared. Do not enter passwords, government IDs or other sensitive personal data.

### Validation gate

- [x] TypeScript type-check, ESLint and production build — passed in GitHub Actions run `48081042435`.
- [ ] Manual desktop/mobile, CRUD, CSV export, JD matching and resume export smoke tests.
- [ ] Verify local persistence after refresh and clear-data behaviour.

## Phase 12 — Final QA, Security & Deployment

**Status: Core release-hardening changes implemented directly on `main`; TypeScript, ESLint, static release checks and production build passed in GitHub Actions run `48082505011`. This is not a production sign-off.**

### Implemented

- Added guarded browser-storage helpers (`src/storage.ts`) and migrated learning progress, scenario scores, YouTube saves/notes, interview attempts and Career Center records to use them. Storage access failures no longer crash those read/write paths; persistence can still be unavailable when browser storage is blocked or full.
- Validated Career Center job-posting URLs before showing the external-open action; only HTTP/HTTPS URLs are opened.
- Added static-host SPA route fallback (`public/_redirects`) so nested routes can resolve to the React app on Cloudflare Pages and Netlify.
- Added baseline static-host security headers (`public/_headers`): CSP, nosniff, referrer policy, frame restriction and restrictive permissions policy; hashed assets receive long cache headers and `index.html` is revalidated.
- Added `docs/DEPLOYMENT.md` with Cloudflare Pages/Netlify setup, optional Worker configuration, security-header notes, privacy scope and manual go-live checklist.
- Added a static release-check script (`npm run check:release`) and wired it into GitHub Actions before the production build.
- Confirmed `.env` and `.env.*` are ignored while `.env.example` remains allowed; the example contains public endpoint placeholders only, not provider API keys.

### Important audit findings / remaining release blockers

- The static checks, type-check, lint and build are not browser E2E or accessibility tests. Manual desktop/mobile, keyboard, screen-reader, Telugu overflow and deployed-route checks remain outstanding.
- The app still has planned-page fallbacks for Study Planner (`/planner`), Progress Analytics (`/analytics`), Reference Library (`/reference`) and Settings (`/settings`). These must not be advertised as completed features.
- AI Tutor and YouTube Data API Workers are source-only until separately deployed and configured. Core lessons do not require them.
- No authentication, cloud sync, cross-device backup, central restore or live SAP tenant connection is included.
- No package lockfile is currently committed. A reproducible dependency lock and dependency-advisory review are required before formal production release.
- CSP `connect-src` currently allows HTTPS because optional Worker hosts are selected at deployment time. Tighten this directive to the exact deployed origins before public production launch.
- No live deployment has been performed by this phase. Hosting account, domain, DNS and provider configuration remain the owner's actions.
- Lesson source accuracy, SAP release caveats, English editorial quality and statutory/tax content still require human subject-matter review.

### Automated checks

- [x] TypeScript type-check, ESLint, static release checks and production build — passed in GitHub Actions run `48082505011`.
- [ ] Review the deployed site and complete the manual release checklist.

### Manual release checklist

- [ ] Desktop and mobile route/navigation checks, including direct URL refresh.
- [ ] English-only display, text overflow, keyboard navigation and visible focus.
- [ ] Lesson completion, bookmark, note, quiz and local-storage persistence.
- [ ] Scenario, YouTube, interview and Career Center workflows/exports.
- [ ] Deployed CSP/security headers and browser console/network review.
- [ ] If Workers are enabled: origin rejection, rate limits, provider quota and failure-path tests.
- [ ] Dependency advisory review and lockfile.
- [ ] SAP technical content and bilingual review.


## Source-based content expansion — Configuring SAP S/4HANA Finance

**Status: 13 original English learning lessons added directly to `main`; automated validation pending. Content status is `review-needed`, not SAP-verified.**

### Source used

- Stoil Jotev, *Configuring SAP S/4HANA Finance*, SAP PRESS / Rheinwerk Publishing, 2019. The uploaded PDF identifies a 748-page guide (book listing: https://www.sap-press.com/4857).
- The academy uses original educational explanations and exercises informed by the book's chapter structure. It does not reproduce the book's prose, screenshots, tables or step-by-step copyrighted material.
- Chapter/page references are included in each lesson's source citation for traceability.

### New lessons

1. Finance implementation: project preparation and approach (Chapter 1, pp. 47–57).
2. Requirements analysis and localization fit-gap (Chapter 2, pp. 59–71).
3. Global Finance settings: organization, ledgers and currencies (Chapter 3, pp. 73–111).
4. General Ledger design: chart of accounts and document splitting (Chapter 4, pp. 113–130).
5. G/L automatic postings, period-end and financial reporting (Chapter 4, pp. 131–155).
6. Accounts Payable: Business Partner, invoices and GR/IR (Chapter 5, pp. 157–195).
7. Accounts Receivable: customer master, billing and collections (Chapter 6, pp. 197–238).
8. Asset Accounting: structures, account determination and depreciation (Chapter 7, pp. 239–297).
9. Bank Accounting: house banks, payment program and bank statements (Chapter 8, pp. 299–338).
10. Controlling: cost elements, cost centres and allocations (Chapters 9–10, pp. 341–423).
11. Internal Orders and Profit Centre Accounting (Chapters 11–12, pp. 425–507).
12. Profitability Analysis and Product Costing (Chapters 13–14, pp. 509–629).
13. Group Reporting and consolidation configuration concepts (Chapter 15, pp. 631–661).
14. Finance data migration, testing and go-live support (Chapters 16–18, pp. 663–736).

### Content handling and limitations

- The lessons are English-only and include objectives, structured explanations, key takeaways, practical exercises and knowledge checks.
- The book is from 2019 and is primarily an On-Premise-era configuration guide. It is used for concepts and implementation structure, not as a current universal configuration runbook.
- Exact IMG paths, transaction codes, Fiori app names, Public Cloud activities, tax rules and release-specific behaviours are intentionally not asserted as current unless independently verified.
- Public Cloud and newer S/4HANA releases may differ significantly. India GST/TDS and statutory content requires current official and specialist review.
- Lessons are marked `review-needed`; a successful build does not establish technical correctness. SAP subject-matter review against a named release/edition remains necessary.

### Validation gate

- [ ] TypeScript type-check, ESLint, static release checks and production build.
- [ ] Confirm new module appears in dashboard and learning path; open every new lesson and submit its quiz.
- [ ] Review content and source mapping with an SAP S/4HANA Finance subject-matter expert.
