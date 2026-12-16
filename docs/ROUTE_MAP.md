# Route map (locale prefix `/en` etc.)
| # | Route | Notes |
|---|---|---|
| 1 | `/[locale]` | Home |
| 2 | `/about` | |
| 3 | `/mission` | |
| 4 | `/product` | |
| 5 | `/how-it-works` | includes interactive photo checklist |
| 6 | `/plant-identification` | |
| 7 | `/plant-disease-identification` | |
| 8 | `/supported-crops` | searchable, 20 crops + Other |
| 9 | `/languages` | 12 target locales |
| 10 | `/resources` | |
| 11 | `/resources/[slug]` | MDX; reading progress, TOC |
| 12 | `/faq` | accordion + FAQPage JSON-LD |
| 13 | `/contact` | Zod + Turnstile + Resend |
| 14 | `/privacy-policy` | placeholder, noindex |
| 15 | `/terms` | placeholder, noindex |
Utility: not-found (global + locale), error, `/sitemap.xml`, `/robots.txt`.

**Independence:** this project has no runtime dependency on the Fasal Dost app, mobile clients, backend, database, Redis, auth or storage.
