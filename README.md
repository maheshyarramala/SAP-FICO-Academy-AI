# SAP FICO Academy AI

A personal, beginner-first learning web app for SAP S/4HANA Finance (FI) and Controlling (CO), with English and Telugu explanations.

## Current status

- Phase 0: planning and architecture completed.
- Phase 1: React + TypeScript + Vite foundation merged to `main`.
- Phase 2: bilingual accounting and SAP foundation lessons are under development on `phase-2-learning-core`.

The current Phase 2 branch contains 11 authored lessons, a course library, lesson reader, quizzes, bookmarks, personal notes, browser-local progress and lesson search. Advanced SAP FI/CO, configuration, AI, YouTube and career features are still planned.

## Run locally

Requirements: Node.js 22 or newer and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Validation

```bash
npm run typecheck
npm run lint
npm run build
```

GitHub Actions runs these checks for pushes to `main` and `phase-1-foundation`, and pull requests targeting `main`. The Phase 2 branch is validated through its pull request checks.

## Learning data and privacy

- Lesson content is bundled with the application; no account is required.
- Language preference, lesson completion, bookmarks, notes and quiz scores are stored in this browser's local storage.
- Clearing browser site data will remove this local learning state. It does not sync across devices.
- Do not store passwords, API secrets or sensitive personal information in lesson notes.
- No AI API key is required for the current learning modules.

## Content accuracy

Accounting examples are simplified for learning. SAP product behaviour, configuration activities, apps and postings can vary by edition, release, localisation and configuration. Confirm implementation details in the SAP Help Portal for the exact system in use. The app is a learning companion, not a connected SAP tenant or a source of legal/tax advice.

## Roadmap

See [Implementation Plan](docs/IMPLEMENTATION_PLAN.md), [Curriculum Map](docs/CURRICULUM_MAP.md), [Architecture](docs/ARCHITECTURE.md) and [Phase Status](docs/PHASE_STATUS.md).
