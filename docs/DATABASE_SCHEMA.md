# Data Model and Database Schema Proposal

**Status:** Conceptual proposal. Final SQL migrations and row-level policies belong to implementation phases after the data model is reviewed.

## Principles

- Course content is versioned and can be bundled as static JSON/MDX.
- Personal learning records are local-first in IndexedDB.
- Optional Supabase sync uses authenticated user ownership and row-level security (RLS).
- Store timestamps in UTC; display in the user's locale.
- Use stable UUIDs and explicit schema/content versions.
- Never store provider secrets in ordinary profile or preference tables.

## Core entities

| Entity | Important fields | Purpose |
|---|---|---|
| profiles | id, display_name, created_at | Minimal user profile |
| preferences | user_id, language, theme, edition_focus, goals | Learning preferences |
| modules | id, slug, title, order_index | Curriculum hierarchy |
| lessons | id, module_id, slug, title, content_version, edition_scope, release_scope, status | Lesson metadata |
| lesson_locales | lesson_id, locale, body, summary | English/Telugu lesson content |
| lesson_sources | lesson_id, url, source_type, reviewed_at, verification_status | Source provenance |
| lesson_progress | user_id, lesson_id, status, percent, last_opened_at | Learning progress |
| notes | id, user_id, lesson_id, body, updated_at | Personal notes |
| bookmarks | id, user_id, lesson_id, created_at | Saved lessons |
| questions | id, lesson_id, type, difficulty, prompt, explanation | Question bank |
| question_locales | question_id, locale, prompt, explanation | Bilingual questions |
| question_options | id, question_id, text, is_correct, rationale | Answer choices |
| assessment_attempts | id, user_id, assessment_id, score, started_at, completed_at | Quiz history |
| flashcards | id, user_id, front, back, source_lesson_id, due_at, interval | Spaced repetition |
| study_sessions | id, user_id, started_at, duration_seconds, subject | Study analytics |
| study_goals | id, user_id, target_minutes, target_lessons, period | Study planning |
| video_catalog | id, youtube_video_id, title, channel, published_at, topic, language, checked_at | YouTube metadata |
| video_progress | user_id, video_id, watched_seconds, completed_at, notes | Watch progress |
| interview_sessions | id, user_id, role_level, topic, started_at, completed_at | Mock interviews |
| interview_answers | id, session_id, question, answer, score, feedback | Interview evaluation |
| job_applications | id, user_id, company, role, location, job_url, status, applied_at, follow_up_at, notes | Personal job tracker |
| resumes | id, user_id, label, content, updated_at | Resume drafts |
| ai_usage | id, user_id, provider, model, input_tokens, output_tokens, created_at | Usage visibility; avoid storing secrets or unnecessary prompts |

## Local IndexedDB

Use versioned object stores for:
- cached course content and content version
- lesson progress
- notes and bookmarks
- quiz attempts and flashcards
- study sessions/goals
- video watch progress
- job applications and follow-ups
- pending sync operations

Implement migrations between local schema versions. Export/import must validate schema version and reject malformed or oversized payloads safely.

## Supabase RLS requirements

For every personal-data table:
- Enable RLS.
- SELECT/INSERT/UPDATE/DELETE only when `auth.uid() = user_id` (or via a safe ownership relationship).
- Use server-side validation in addition to RLS.
- Public course content may be readable without authentication if intended.
- Never expose the Supabase service-role key in the frontend.
- Test policies with at least two separate users before enabling sync.

## Data lifecycle

- Provide export and deletion controls for personal records.
- Explain local-only vs cloud-synced storage clearly.
- Do not sync resumes, job details, or notes without an explicit user choice.
- Do not send personal data to AI providers unless the user submits it for a specific AI feature and is informed.
- Retention and backup behavior must be documented before production use.

## Not in initial schema

No payment, subscription, multi-tenant enterprise, or public social features are needed for this personal-use project.
