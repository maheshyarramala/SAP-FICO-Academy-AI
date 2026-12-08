# SAP FICO Academy AI

A personal, bilingual (English + Telugu) learning workspace for SAP Financial Accounting (FI), Controlling (CO), and SAP S/4HANA.

> **Project status:** Phase 1 foundation is merged to `main`. The Phase 2 initial learning core is under development on `phase-2-learning-core`.

## What is available in the current Phase 2 branch

- Six original beginner accounting lessons and five SAP/ERP foundation lessons with English and Telugu explanations (11 lessons total).
- Lesson reader, learning path and practice quizzes.
- Worked examples, practical exercises and answer explanations.
- Local lesson completion, bookmarks, personal notes and quiz score tracking.
- Dashboard progress and lesson search.
- No account or API key is required for these learning features.

## Beginner-first learning approach

No SAP or accounting knowledge is assumed. The course starts with accounting meaning, the accounting equation, account groups, debit/credit, journals, ledgers and financial statements before moving into SAP-specific configuration and processes.

Each lesson is designed to include:
1. Learning objectives and prerequisites
2. Plain-English explanation and Telugu explanation
3. Business example and worked accounting entries where relevant
4. SAP process/configuration context and edition applicability
5. Relevant tables, Fiori apps and transaction codes with release caveats when covered
6. Integration, common errors and troubleshooting
7. Practical exercise, quiz and revision notes
8. Further-reading links and a visible content status

## Technology

- React + TypeScript + Vite
- React Router
- Tailwind CSS and custom accessible responsive UI
- Browser localStorage for initial local learning records
- GitHub Actions for type-check, lint and production build

Cloud sync, authentication, AI tutor, YouTube integration and career tools are future phases. Local progress is currently specific to this browser/device; clearing site data can remove it.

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

## Run locally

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
