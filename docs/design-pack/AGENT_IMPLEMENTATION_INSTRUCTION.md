# AI Agent Task — Implement Fasal Dost Marketing Website UI/UX

## Objective
Implement the 15-page Fasal Dost marketing website using the approved independent project architecture. Use this prototype and the accompanying design documents as the visual/UX reference. This is a marketing project only; it must not connect to the Fasal Dost application, mobile clients, their NestJS backend, PostgreSQL database, Redis, authentication or storage.

## Product boundary
The V1 product is image-based plant identification and plant-disease identification. The website may explain those capabilities accurately. The long-term agricultural coordination vision may be described only as a future direction. Do not advertise future marketplace, logistics, farm-management, subscriptions, payments, upstream/downstream services or other unreleased modules as currently available.

## Required pages (15 templates)
1. Home — `/[locale]`
2. About Fasal Dost — `/[locale]/about`
3. Our Mission — `/[locale]/mission`
4. Product Overview — `/[locale]/product`
5. How It Works — `/[locale]/how-it-works`
6. Plant Identification — `/[locale]/plant-identification`
7. Plant Disease Identification — `/[locale]/plant-disease-identification`
8. Supported Crops — `/[locale]/supported-crops`
9. Supported Languages — `/[locale]/languages`
10. Resources — `/[locale]/resources`
11. Resource Article template — `/[locale]/resources/[slug]`
12. FAQ — `/[locale]/faq`
13. Contact — `/[locale]/contact`
14. Privacy Policy — `/[locale]/privacy-policy`
15. Terms of Service — `/[locale]/terms`

Utility routes: not-found, error, sitemap, robots.

## Mandatory visual system
- Premium, minimal, monochrome.
- White page background; black / near-black type and primary buttons; neutral grey secondary text and borders.
- Do not use green as the dominant visual theme.
- No generic AI-looking template design, glowing gradients, glassmorphism, decorative clutter or excessive cards.
- Use editorial black-and-white agricultural photography, authentic licensed photography or approved original images.
- The provided abstract mark is a temporary placeholder, not an approved official Fasal Dost logo. Replace it only with an owner-approved brand asset; do not invent a final logo.
- Maintain consistent spacing, typography hierarchy, content width, button treatment, navigation and footer on all pages.
- Mobile-first responsive layout; desktop navigation must not be forced into a mobile pattern.

## Technology stack
Use the approved project stack: Next.js App Router, React, TypeScript, Tailwind CSS v4, Motion for React for ordinary UI animation, Lucide React, MDX for version-controlled resource content, Zod for validation, Resend for contact email, Cloudflare Turnstile or equivalent anti-abuse, Next.js Image, Vitest, Playwright, GitHub Actions and a Next.js-compatible host such as Vercel. Use currently supported compatible package versions and verify with official documentation. GSAP is optional only for a justified complex timeline.

Do not add a custom backend, PostgreSQL, Redis, Firebase authentication or a CMS just for this marketing website without a proven requirement and explicit approval. The contact form may use a server-side route/action to send email through Resend; store no submission database unless needed for an approved retention/support workflow.

## Content and trust rules
- Use only owner-approved product facts.
- No invented users, accuracy percentages, testimonials, partnerships, certifications, awards, app-store links or research endorsements.
- Do not claim every species or disease can be identified.
- Distinguish AI-generated assessments from confirmed expert diagnoses.
- Treatment and pesticide guidance must not be advertised as guaranteed cures.
- Do not publish unreviewed machine translations.
- Privacy and terms pages are not ready for publication until actual entity details, data practices, jurisdictions and legal text are verified.
- Do not publish placeholder article cards as fully researched expert content; require editorial review and source checking.

## Internationalization
Prepare routing/resource architecture for `en`, `zh-CN`, `hi-IN`, `es`, `pt-BR`, `ar`, `fr`, `bn`, `id`, `ur`, `ru`, `de`. Arabic and Urdu require full RTL verification. English may be the only published locale until translations are reviewed. Implement proper `lang`, `dir`, canonical and hreflang behavior.

## Motion requirements
- Motion for React, only where it improves comprehension.
- Subtle opacity and transform transitions, small menu/accordion transitions, restrained section entrances and button feedback.
- Most UI transitions around 150–350ms.
- No scroll-jacking, forced carousels, excessive parallax or constant decorative loops.
- Respect `prefers-reduced-motion`; content must remain available without animation.

## SEO, accessibility and performance
- Semantic HTML, correct heading hierarchy and accessible form labels.
- WCAG 2.2 AA target, keyboard navigation, visible focus and sufficient contrast.
- Core Web Vitals good thresholds at 75th percentile: LCP <= 2.5s, INP <= 200ms, CLS <= 0.1.
- Unique metadata, canonical URLs, Open Graph, sitemap, robots, redirects and structured data only where factually applicable.
- Optimize responsive images and fonts; minimize third-party scripts and client JavaScript.

## Contact form
Implement server-side validation, anti-abuse, error/success states and Resend. Do not claim submission success until the service confirms it. Keep API keys server-side. Provide privacy notice and retention handling based on actual operations.

## Required handoff
Deliver:
1. Complete Next.js project source.
2. README with install, development, environment, test, build and deploy instructions.
3. `.env.example` without real secrets.
4. Page-by-page route/content map.
5. Reusable components and design tokens.
6. Original/approved asset list and licences.
7. Automated test suite and actual test report.
8. Responsive screenshots for representative pages and all route smoke tests.
9. List of unprovided owner inputs (official logo, domain, app-store links, verified contact details, approved translations and reviewed legal text).
10. Explicit statement that the marketing project has no runtime dependency on the Fasal Dost app/backend/database.

## Scope control
Build and test one group of pages at a time. Do not implement the entire site as one component. Do not change the approved monochrome design without owner approval. Do not treat content or legal placeholders in this prototype as production-ready.
