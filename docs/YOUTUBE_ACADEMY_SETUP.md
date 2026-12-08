# Phase 9 — YouTube Academy setup

## Implemented

- A responsive YouTube Academy page is available at `/videos` through the existing Grow navigation.
- Topic discovery covers accounting basics, S/4HANA, GL, AP/AR, Asset Accounting, Bank Accounting, CO, configuration, end-to-end processes and interview preparation.
- Six curated learning tracks provide a structured topic-first way to discover relevant videos.
- Video and playlist search is supported through a server-side YouTube Data API adapter.
- Video playback uses YouTube's privacy-enhanced `youtube-nocookie.com` embed host. Playlists use YouTube's playlist embed.
- Users can save videos, mark videos watched and write personal notes. These records persist in this browser's localStorage and are not synced across devices.
- If the API endpoint is not configured, the page provides a direct YouTube Search fallback. This fallback opens YouTube in a new tab; it does not return embedded search results inside the Academy.

## Enable API-powered search

The repository contains Worker source code, not a deployed API. To enable live in-app search:

1. Create or select a Google Cloud project.
2. Enable **YouTube Data API v3** for that project.
3. Create an API key. Restrict it to YouTube Data API v3 and apply appropriate API key restrictions supported by Google's current console. Monitor quota and billing/terms.
4. Create a Cloudflare Worker from `workers/youtube-academy`. Install Wrangler from the repository root if needed: `npm install -D wrangler`.
5. Create a Cloudflare Rate Limiting binding and configure the Worker binding name as `RATE_LIMITER`. The provided Wrangler file has a commented example; insert only the namespace ID generated in your own Cloudflare account. Suggested initial limit: 10 requests per IP per minute.
6. Set `ALLOWED_ORIGIN` to the exact deployed Academy origin (scheme + hostname, no path).
7. Store the Google API key as a Worker secret. From the Worker directory run:
   ```bash
   npx wrangler login
   npx wrangler secret put YOUTUBE_API_KEY
   npx wrangler deploy
   ```
   Paste the key only into Wrangler's secure prompt. Never put it in a `VITE_*` variable or commit it.
8. Configure the frontend hosting environment variable:
   ```bash
   VITE_YOUTUBE_API_ENDPOINT=https://YOUR-YOUTUBE-WORKER.workers.dev
   ```
9. Rebuild/redeploy the frontend and test both video and playlist search, embedded playback, direct search fallback, saved items, watched state and notes.

The endpoint URL is public and is not a secret. The Google API key remains in the Worker environment.

## YouTube quota and caching

YouTube Data API search requests consume quota. The Worker requests at most eight results and caches a query/type combination for six hours using the Cloudflare Cache API. The per-IP rate limiter reduces repeated requests, but it does not guarantee a fixed monthly quota. Review current YouTube Data API quota costs, daily quota, terms and any extension process in Google's console before public use. Cache availability is subject to Cloudflare's runtime behaviour; do not assume it is permanent storage.

## Content and privacy

- Search results and videos come from third-party YouTube publishers. The Academy does not own, endorse or independently verify all results.
- Check publisher credibility, publication date, SAP edition and release before relying on configuration instructions.
- The page embeds video playback from YouTube; YouTube may process data according to its own privacy and cookie policies.
- Saved video IDs/metadata, watched IDs and notes are stored only in this browser's localStorage. Clearing site data can remove them. They do not sync across devices.
- Do not store passwords, API keys or confidential employer/customer/vendor information in video notes.
- The app does not download, rehost or scrape YouTube videos.

## Validation still required

- [ ] Deploy Worker and configure API secret, exact allowed origin and rate limiter.
- [ ] Verify YouTube API key restriction and quota monitoring.
- [ ] Test video search and playlist search with real API responses.
- [ ] Test embedded playback and videos/playlists with embedding disabled.
- [ ] Test saved items across different searches, watched state, notes and browser refresh.
- [ ] Test responsive UI, Telugu labels, accessibility and direct-search fallback.
- [ ] Confirm API key is absent from frontend bundle, source maps, browser storage and Git history.
