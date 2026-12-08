# Security and Privacy Requirements

## Secret handling

- Never commit API keys, access tokens, passwords, Supabase service-role keys, or private credentials.
- Provide `.env.example` containing placeholder names only.
- Ensure real `.env*` files are ignored except safe examples.
- Browser code must not contain privileged keys.
- AI provider keys must be used through a server/edge proxy when practical.
- If BYOK is stored server-side, encrypt it at rest and restrict decryption to the function that needs it.
- If a local-only key is stored in browser storage, disclose that it is not a secure vault and offer a session-only option.
- Never put secrets in query strings, client logs, error reports, or analytics.

## Authentication and authorization

- Public learning content can be read without an account.
- Cloud-synced personal data requires authenticated ownership.
- Enforce ownership with Supabase RLS and server-side validation.
- Do not trust user IDs supplied by the browser.
- Test cross-user access denial.

## AI safety and privacy

- Send only the minimum context needed for a requested AI task.
- Ask before sending resume or job application content to an external AI provider.
- Avoid sending unrelated personal notes or full records.
- Render model output safely; sanitize untrusted HTML/Markdown and never execute generated code.
- Treat retrieved webpages, video descriptions, and user content as untrusted data, not system instructions.
- Display model/provider, usage, and errors honestly. AI-generated SAP guidance must not be presented as verified documentation without sources.

## YouTube and content rights

- Use supported YouTube API metadata and embedded playback.
- Do not download, re-host, strip ads from, or bypass platform restrictions on videos.
- Write original educational explanations; link to SAP documentation and learning pages.
- Respect source attribution and avoid reproducing proprietary course material.

## Job tracker and resumes

- Job tracker and resume data are private user data.
- Do not scrape job boards or automatically submit applications.
- Never fabricate experience, employers, certifications, skills, or interview outcomes.
- Provide export and deletion controls.

## Application security checklist

- Strict input validation and output encoding.
- Content Security Policy and secure HTTP headers at deployment.
- Dependency audit and lockfile committed.
- Rate limits and usage caps on server-side AI routes.
- CORS restricted to the deployed application origin.
- No sensitive data in telemetry.
- Secret scanning in CI and GitHub repository.
- Backups and restore tested before relying on cloud sync.


## Phase 8 AI Tutor implementation

- The Gemini API key belongs only in the Cloudflare Worker secret named `GEMINI_API_KEY`; never use a `VITE_*` variable for it.
- The browser sends questions and selected course context to the configured Worker endpoint. Do not send sensitive/confidential information.
- The Worker enforces exact-origin CORS and request limits and fails closed if the per-IP rate-limiter binding is missing.
- The public Worker URL is not an authentication mechanism. Apply provider quota/budget controls and monitor abuse before public launch.
- Chat is transient in page memory; it is not persisted to localStorage or a database.
- See [AI Tutor deployment guide](AI_TUTOR_DEPLOYMENT.md) for configuration and validation.
