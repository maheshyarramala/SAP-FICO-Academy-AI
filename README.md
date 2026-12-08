# SAP FICO Academy AI

A personal, bilingual (English + Telugu) learning workspace for SAP Financial Accounting (FI), Controlling (CO), and SAP S/4HANA.

> **Project status:** Phase 0 — planning and architecture. The application has not yet been implemented.

## Goals

- Teach a complete beginner from accounting fundamentals through practical SAP S/4HANA FI/CO work.
- Distinguish S/4HANA On-Premise / Private Cloud from S/4HANA Public Cloud wherever configuration, apps, or processes differ.
- Provide original lessons, examples, journal entries, quizzes, interview practice, and realistic simulations.
- Offer an AI tutor with free-first provider choices and optional bring-your-own-key (BYOK) support.
- Embed YouTube videos using supported YouTube interfaces; never download or re-host videos.
- Track study progress, notes, flashcards, job applications, follow-ups, and interview preparation.
- Work within realistic free-tier limits and support personal deployment.

## Beginner-first learning approach

No SAP or accounting knowledge is assumed. The curriculum starts with double-entry accounting, debit/credit, journals, ledgers, trial balance, and financial statements before introducing ERP and SAP.

Each substantial lesson should include:
1. Learning objectives and prerequisites
2. Plain-English explanation and Telugu explanation
3. Business example and worked accounting entries where relevant
4. SAP process/configuration context and edition applicability
5. Relevant tables, fields, Fiori apps, and transaction codes (with release caveats)
6. Integration points, common errors, and troubleshooting
7. Interview questions, practical exercise, quiz, and revision notes
8. Reliable sources and last-reviewed date

## Planned technology

- React + TypeScript + Vite
- Tailwind CSS and accessible component primitives
- React Router and TanStack Query
- Supabase PostgreSQL/Auth when a hosted account is configured
- IndexedDB for local-first learning data and offline caching
- Server-side/edge functions for AI and secret-bearing integrations
- YouTube Data API v3 metadata + YouTube IFrame Player
- GitHub for source control and a free static/edge hosting option

Technology choices may be refined after Phase 0 validation. No paid service is required to start the frontend.

## Project documents

- [Architecture](docs/ARCHITECTURE.md)
- [Implementation plan](docs/IMPLEMENTATION_PLAN.md)
- [Curriculum map](docs/CURRICULUM_MAP.md)
- [Database schema](docs/DATABASE_SCHEMA.md)
- [Security model](docs/SECURITY.md)
- [Free-tier limitations](docs/FREE_TIER_LIMITATIONS.md)
- [Phase status](docs/PHASE_STATUS.md)

## Development principles

- Build one phase at a time; audit before modifying.
- Keep `main` stable. Implement later phases on feature branches and merge only after tests pass and review is complete.
- Never commit API keys, tokens, passwords, service-role keys, or private user data.
- Never invent SAP transaction codes, table fields, interview facts, course completion, job applications, or test results.
- Label edition/release differences and content verification status.
- Do not copy proprietary SAP Learning content or YouTube videos. Write original explanations and link/embed legitimate sources.
- Clearly disclose limits of free plans; free AI is not unlimited or guaranteed.

## Getting started

Phase 0 documentation is being established. Setup and run instructions will be added with the Phase 1 application scaffold.
