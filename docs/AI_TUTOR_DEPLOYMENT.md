# Phase 8 — AI Tutor deployment

## What is implemented

The React tutor page retrieves up to four relevant lessons from the bundled curriculum and sends only those selected lesson excerpts, the current question, language/mode and a short recent conversation to a server endpoint. It supports English and Telugu, beginner/deep explanations, journal-entry coaching, configuration concepts, troubleshooting and interview preparation. Related lesson links are shown with each answer.

The Cloudflare Worker adapter calls the Gemini API server-side. The Gemini API key is a Worker secret; it is never put in Vite variables, React code, browser storage or Git. The Worker checks the exact allowed origin, validates JSON and request size, limits question length, requires a rate-limiter binding, and returns provider errors without exposing the key.

## Required setup before live AI works

This repository does not contain a Gemini key or a deployed Worker. The tutor UI is integrated, but AI requests stay disabled until you deploy and configure the backend.

1. Create a Cloudflare account. From the repository root, install Wrangler locally: `npm install -D wrangler`. Run the following Wrangler commands from `workers/ai-tutor` (the CLI resolves from the parent repository's `node_modules`).
2. Create a Rate Limiting binding in Cloudflare Workers for the Worker. Configure binding name `RATE_LIMITER`, limit 12 requests, period 60 seconds. If you use Wrangler configuration, add the generated namespace ID to the commented `[[unsafe.bindings]]` example in `workers/ai-tutor/wrangler.toml`. Do not guess or reuse a namespace ID.
3. Set `ALLOWED_ORIGIN` in `workers/ai-tutor/wrangler.toml` to the exact deployed frontend origin (scheme and host, no path). For local development use `http://localhost:5173` in a separate local Worker configuration.
4. From `workers/ai-tutor`, authenticate Wrangler and add the Gemini key as a server-side secret:
   ```bash
   npx wrangler login
   npx wrangler secret put GEMINI_API_KEY
   ```
   Paste the key only into Wrangler's secure prompt. Never add it to `.env`, GitHub source, screenshots or chat.
5. Set the model in `wrangler.toml` if required. The default is `gemini-2.5-flash`; model availability and pricing/quotas depend on Google's current account and region terms.
6. Deploy the Worker:
   ```bash
   npx wrangler deploy
   ```
7. In the frontend hosting provider's environment settings, set the public endpoint variable to the deployed Worker URL:
   ```bash
   VITE_AI_TUTOR_ENDPOINT=https://YOUR-WORKER.workers.dev
   ```
   Rebuild/redeploy the frontend after setting it. This endpoint is public and is not a secret.
8. Test a simple accounting question, a Telugu question, a journal-entry question, invalid origin, rate limiting and provider quota/error handling.

The frontend's `.env.example` shows only the public endpoint variable. Do not place `GEMINI_API_KEY` in any `VITE_*` variable: Vite embeds those values in the public browser bundle.

## Privacy and limitations

- The selected question, up to four matching lesson excerpts and the last few chat messages are sent to Google Gemini through the Worker. Do not submit passwords, account credentials, confidential employer data, customer/vendor personal data, resumes or other sensitive information.
- Chat history is kept in component memory only and is cleared when the page is refreshed or the user clears the conversation. It is not written to localStorage or a database.
- The course catalogue currently contains draft and review-needed content. The tutor is instructed to label uncertainty and not invent SAP transaction codes, Fiori IDs, IMG paths, CBC activity IDs or release-specific behaviour.
- The Worker is not an SAP connector. It cannot inspect an SAP tenant or post transactions.
- The included rate limit is per source IP; it is not user authentication. Review usage and configure provider-side quotas/budget alerts. Do not publish the endpoint without the required rate-limiter binding.
- The tutor UI requires a reachable HTTPS backend endpoint. It does not silently fall back to a paid provider.
- Verify current Gemini API terms, model availability, regional eligibility, quota and pricing directly with Google before use.

## Validation checklist

- [ ] Deploy Worker and configure server-side secret and rate-limiter binding.
- [ ] Set the public frontend endpoint and rebuild the site.
- [ ] Test English/Telugu, all six tutor modes, lesson retrieval and lesson links.
- [ ] Test CORS from the deployed origin and rejection from an unapproved origin.
- [ ] Test request-size/length limits, rate limiting and provider quota errors.
- [ ] Confirm no API key appears in frontend bundles, browser storage, source maps, logs or Git history.
- [ ] Review AI answers against official SAP Help for target edition/release.
