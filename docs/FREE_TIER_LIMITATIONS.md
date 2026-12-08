# Free-Tier and Cost-Control Plan

Free tiers change frequently and may vary by country, account, and product. This document records design assumptions, not a guarantee that any provider will remain free.

## Keep core learning free

The following should work without paid APIs:
- Bundled lessons and reference content.
- Notes, bookmarks, progress, quizzes, flashcards and local study planner.
- Scenario Lab simulations.
- Manual job tracker and CSV export.
- Direct YouTube links and curated embedded videos.

## Optional hosted services

| Service area | Free-first approach | Limits to verify at setup |
|---|---|---|
| Static hosting | GitHub Pages or a suitable free static host | Build minutes, bandwidth, custom domains, function availability |
| Database/auth | Supabase free plan or local-only mode | Pausing, storage, egress, auth quotas, backups, project limits |
| Edge functions | Provider free tier | Requests, CPU/time, deployment constraints |
| AI | Eligible provider free tier or user's own API key | Model availability, token limits, rate limits, region, data terms |
| YouTube metadata | YouTube Data API v3 | Daily quota and per-request quota costs |
| Video playback | Official YouTube embed | Creator settings, age/region restrictions, ads, embed availability |

## Cost safeguards

- Do not call AI automatically on page load.
- Require an explicit user action for AI requests.
- Add request length limits, rate limits, and a usage display.
- Cache non-personal generated explanations only when appropriate and clearly label cached content.
- Cache YouTube metadata and use curated links when API quota is exhausted.
- Provide local-only mode so a hosted database is optional.
- Never promise unlimited AI or uninterrupted free hosting.
- Do not silently switch to a paid model or service.
- Warn before enabling any provider that may incur charges.

## Personal-use deployment

Start with a static frontend and bundled course content. Add hosted database/auth and server-side AI only when the relevant phase is reached and the user has configured accounts and credentials. The application should remain useful if all optional services are disabled.
