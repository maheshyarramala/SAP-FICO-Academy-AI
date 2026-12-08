# Production Deployment and Release Checklist

## Current deployment model

The Academy is a Vite + React single-page application. The frontend can be hosted as static files; the build output is `dist/`. Core lessons and browser-local features do not require a database or paid API.

**This repository change does not deploy the site.** A maintainer must connect the GitHub repository to a hosting provider, configure the build, and verify the deployed URL.

## Recommended static hosts

### Cloudflare Pages

1. In Cloudflare, create a Pages project and connect `maheshyarramala/SAP-FICO-Academy-AI`.
2. Select the `main` production branch.
3. Set build command to `npm install && npm run check:release && npm run build`.
4. Set build output directory to `dist`.
5. Keep the Node version aligned with CI (Node 22).
6. Add optional public endpoint variables only if their corresponding Workers have been deployed:
   - `VITE_YOUTUBE_API_ENDPOINT`
   - `VITE_AI_TUTOR_ENDPOINT`
7. Trigger a deployment and open the generated Pages URL.
8. Add the final custom domain only after route, security-header and browser checks pass.

The `public/_redirects` and `public/_headers` files are copied into `dist` by Vite. They provide SPA route fallback and baseline headers on Cloudflare Pages.

### Netlify

1. Import the GitHub repository into Netlify.
2. Build command: `npm install && npm run check:release && npm run build`.
3. Publish directory: `dist`.
4. Use Node 22 in the build environment.
5. Add the optional public Worker endpoint variables only after the Workers are deployed.
6. Deploy and verify direct navigation to nested routes such as `/videos`, `/interviews` and `/career`.

Netlify also reads `_redirects` and `_headers` from the published directory.

## Optional Worker services

The AI Tutor and YouTube API adapters are source code only until separately deployed. They are not required to host or use the core learning academy.

- YouTube API search needs a Google Cloud project, YouTube Data API v3, server-side `YOUTUBE_API_KEY`, a configured Cloudflare `RATE_LIMITER` binding and exact `ALLOWED_ORIGIN`. See [YouTube Academy setup](YOUTUBE_ACADEMY_SETUP.md).
- AI Tutor needs a server-side `GEMINI_API_KEY`, `RATE_LIMITER`, exact `ALLOWED_ORIGIN` and the frontend endpoint. It is optional and should remain disabled unless explicitly configured. See [AI Tutor deployment](AI_TUTOR_DEPLOYMENT.md).
- Never put provider API keys in `VITE_*` variables. Vite variables are included in the public browser bundle.
- Worker endpoints are public URLs, not user authentication. Monitor provider quota and configure billing/usage limits before enabling them.

## Security headers

The static-host headers include:

- Content Security Policy restricting scripts to the same origin, limiting frames to YouTube embed domains and allowing the Google Fonts stylesheet/font hosts used by the UI.
- `X-Content-Type-Options: nosniff`.
- `Referrer-Policy: strict-origin-when-cross-origin`.
- `X-Frame-Options: DENY`.
- A restrictive Permissions Policy.
- Long-lived caching for fingerprinted `/assets/*` and no-cache for `index.html`.

The current `connect-src` allows HTTPS connections because optional Worker endpoint hostnames are selected at deployment time. For a production domain, tighten it to the exact Academy origin and the exact deployed Worker origins, then test all enabled integrations. Review the CSP whenever a new external provider, image host, font or iframe is introduced. Do not add `unsafe-eval`.

## Release checks in CI

Every push to `main` runs:

1. Dependency installation.
2. TypeScript type-check.
3. ESLint.
4. Static release checks for core routes, environment-secret guardrails, deployment files and guarded local storage.
5. Production build.

These checks are automated source/build checks. They do not replace manual browser, accessibility, mobile, live Worker or SAP tenant validation.

## Manual go-live checklist

- [ ] Confirm latest GitHub Actions run is green.
- [ ] Confirm the host serves `dist` and direct nested routes load after refresh.
- [ ] Test at 320px, 375px, 768px and desktop widths.
- [ ] Test EN/TE switching and inspect Telugu text for clipping/overflow.
- [ ] Complete a lesson, bookmark it, add a note, submit a quiz, then refresh and verify persistence.
- [ ] Test each Scenario Lab case and verify its best score persists.
- [ ] Test YouTube fallback and embedded playback; check that age, region and creator embed restrictions are handled gracefully.
- [ ] If YouTube API search is enabled, test approved origin, rejected origin, rate limit, missing key and exhausted quota.
- [ ] If AI Tutor is enabled, test English/Telugu, provider quota, rejected origin, rate limit and sensitive-data warning.
- [ ] Test Interview Prep attempt history and clear-history action.
- [ ] Test Career Center create/edit/delete, follow-up display, CSV export, invalid external URL handling and resume text export.
- [ ] Confirm browser storage is device-specific and clearing site data removes locally saved progress.
- [ ] Check browser console, network failures, keyboard navigation, visible focus, labels and contrast.
- [ ] Verify the deployed security headers using browser developer tools or a trusted header checker.
- [ ] Review dependency advisories and create/commit a reproducible package lockfile before a formal production release.
- [ ] Verify lesson references, SAP release caveats, English lesson content and all statutory/tax content with qualified reviewers.

## Known product scope gaps

The navigation entries for Study Planner, Progress Analytics, Reference Library and Settings still use the planned-page fallback. They are not fully implemented features. The AI Tutor and YouTube API Workers are not live unless separately deployed and configured. No authentication, cloud sync, cross-device backup or real SAP tenant integration is included.

## Data and privacy notes

- Learning progress, notes, bookmarks, scenario results, interview attempts, YouTube saves and Career Center records are stored in the browser's local storage.
- The app does not currently provide a cloud account, multi-device sync or central backup.
- Do not store passwords, API secrets, government identifiers or confidential employer/customer/vendor information in the app.
- Resume and job records remain in the browser unless the user exports them. User exports should be stored and shared carefully.
- The AI Tutor, if enabled, sends the question and selected lesson context to the configured external AI provider. Do not submit sensitive personal or employer data.
