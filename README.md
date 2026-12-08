# SAP FICO Academy AI

A personal, beginner-first learning web app for SAP S/4HANA Finance (FI) and Controlling (CO), with English and Telugu explanations.

> **Project status:** Phase 1 foundation is merged to `main`. Phase 2 learning core is under development on `phase-2-learning-core`.

## Available in the Phase 2 branch

- 6 original beginner Accounting Fundamentals lessons.
- 5 original SAP & ERP Foundations lessons.
- English and Telugu explanations, examples, key takeaways and practical exercises.
- Quiz questions with answer explanations and saved best scores.
- Learning path, lesson reader and searchable lesson catalogue.
- Lesson completion tracking and dashboard progress.
- Bookmarks, personal notes and a Notes & Bookmarks review page.
- Local browser persistence; no login or AI API key required.

## Beginner-first approach

No accounting or SAP knowledge is assumed. The curriculum begins with accounting meaning, the accounting equation, debit/credit, journal entries, ledger and financial statements. It then introduces ERP, SAP S/4HANA editions, organisational structure, master data and FI integration.

## Technology

- React + TypeScript + Vite
- React Router
- Tailwind CSS and responsive custom UI
- Browser localStorage for initial learning records
- GitHub Actions for type-check, lint and production build

## Run locally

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

Lesson content is bundled with the app. Language preference, completion, bookmarks, notes and quiz scores are stored in this browser's local storage. Clearing browser site data can remove this information. It does not sync across devices yet. Do not store passwords, API secrets or sensitive information in lesson notes.

## Content accuracy

Accounting examples are simplified for learning. SAP capabilities, configuration activities, apps and postings can vary by edition, release, localisation and configuration. Verify implementation details in SAP Help for the exact system in use. Current SAP lessons are marked draft and are not a substitute for release-specific documentation or a connected SAP tenant.

## Roadmap and project controls

See [Implementation Plan](docs/IMPLEMENTATION_PLAN.md), [Curriculum Map](docs/CURRICULUM_MAP.md), [Architecture](docs/ARCHITECTURE.md), [Security](docs/SECURITY.md) and [Phase Status](docs/PHASE_STATUS.md).

Later phases will add complete FI/CO, configuration training, practical scenarios, AI tutoring, YouTube resources, interview preparation and job tracking. These are not yet implemented.
