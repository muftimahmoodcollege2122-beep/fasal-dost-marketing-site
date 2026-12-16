# Fasal Dost Marketing Site

Independent marketing website for Fasal Dost (plant identification and plant disease identification). Standalone project: it shares no code, APIs, databases, auth, storage or credentials with the Fasal Dost apps or backend.

## Stack
Next.js (App Router) · React · strict TypeScript · Tailwind CSS v4 · Motion for React · Lucide · MDX · Zod · Resend · Cloudflare Turnstile · Vitest · Playwright · Vercel.

## Setup
```bash
npm install
cp .env.example .env.local   # fill values
npm run dev                  # http://localhost:3000
```
Requires Node.js 22 LTS or newer.

## Environment variables
| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical origin (no trailing slash) |
| `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL` | Contact email delivery (server only) |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` | Turnstile; in production the form fails closed without the secret |

## Scripts
`npm run lint` · `npm run typecheck` · `npm test` (Vitest) · `npm run test:e2e` (Playwright; run `npx playwright install` first) · `npm run build`

## Structure
`src/app/[locale]` routes · `src/components/{ui,layout,sections}` · `src/content` MDX + FAQ · `src/lib` locales, metadata, schema · `src/styles/globals.css` design tokens · `tests/` · `docs/`

## Internationalisation
All 12 locales are configured in `src/lib/locales.ts` (Arabic and Urdu are RTL). Only `en` is `published`. A locale is enabled by adding reviewed, complete translated content and setting `published: true`. Unpublished locales return 404 and are excluded from hreflang and the sitemap.

## Adding an article
Create `src/content/resources/<slug>.mdx`, then register it in `src/lib/resources.ts`.

## Deployment
Import the repo in Vercel, set the environment variables, point Cloudflare DNS at Vercel and enable Cloudflare proxy/WAF as appropriate. CI runs on GitHub Actions.

## Owner approvals needed
See `docs/OWNER_APPROVALS.md`. Route map: `docs/ROUTE_MAP.md`. Approved UI/UX pack: `docs/design-pack/`.

## Independence
No runtime dependency on the Fasal Dost app, mobile clients, backend, database, Redis, auth or storage.
