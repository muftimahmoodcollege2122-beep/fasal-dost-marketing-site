# Fasal Dost Marketing Website — Page-by-Page UI/UX Specification

## Global visual standard

- Primary mode: light monochrome.
- Background: white.
- Primary text and buttons: near-black / black.
- Secondary text: neutral grey.
- Borders: light neutral grey.
- Green is not a dominant theme; no generic green agriculture template.
- Typography: clean, modern system sans-serif with clear hierarchy.
- Layout: generous whitespace, restrained cards, simple lines, editorial agriculture photography.
- Navigation: shared desktop header, compact mobile menu, shared footer.
- Motion: subtle opacity/transform transitions only; reduced-motion support required.
- Do not embed key text in images.

## 15 page templates

### 01. Home — `/#home`
**Goal:** Explain the product immediately and guide a visitor to understand the experience.
Sections:
1. Header and language selector.
2. Hero with concise plant-health headline, short explanation, two internal CTAs and editorial hero photograph.
3. The problem / why a photograph is a useful starting point.
4. Three product pillars: plant identification, plant-health assessment, saved scan history.
5. Four-step process.
6. Initial crop-picker preview.
7. Global accessibility / languages preview.
8. Final CTA and footer.
Do not include unsupported statistics, testimonials, pricing, app store links not yet supplied or future marketplace features.

### 02. About Fasal Dost — `/#about`
**Goal:** Explain what Fasal Dost is, who it is for and the product's current focus.
Sections: opening statement, product origin/context (owner-approved copy needed), current V1 focus, principles of clarity/privacy/responsible AI, CTA.
Do not invent founder biography, team size, traction, funding or launch history.

### 03. Our Mission — `/#mission`
**Goal:** Communicate the long-term mission without confusing future ambition with current capability.
Sections: mission statement, current starting point, product principles, long-term agricultural coordination direction clearly labelled as future vision.
Do not advertise marketplace, logistics or upstream/downstream functionality as live.

### 04. Product Overview — `/#product`
**Goal:** Show the single V1 product capability and how it fits together.
Sections: image-based plant identification, plant-health assessment, result interpretation, scan-history concept, responsible-use note.

### 05. How It Works — `/#how-it-works`
**Goal:** Explain the user journey simply.
Steps: choose image, review/submit, image analysis, read result/understand uncertainty. Include image-quality guidance and recovery behavior.

### 06. Plant Identification — `/#plant-identification`
**Goal:** Explain possible plant/crop identification from visible visual features.
Discuss leaves, flowers, fruit, stems, whole-plant views, image quality and ambiguity. Do not claim every species can be identified.

### 07. Plant Disease Identification — `/#plant-disease-identification`
**Goal:** Explain AI-assisted assessment of possible plant-health concerns.
Discuss visible symptoms and possible causes carefully. Explain confidence/uncertainty and when local expert advice is necessary. Do not claim guaranteed diagnosis or treatment.

### 08. Supported Crops — `/#supported-crops`
**Goal:** Give a transparent view of the initial 20 named crop options plus the UI option “Other”.
Include searchable crop grid and a coverage caveat. The picker list is not a claim of equal validation for every disease/variety.

### 09. Supported Languages — `/#languages`
**Goal:** Explain the 12 intended target languages.
Locales: en, zh-CN, hi-IN, es, pt-BR, ar, fr, bn, id, ur, ru, de. Arabic and Urdu require RTL. Only publish translated pages once reviewed; the prototype currently contains reviewed English UI only.

### 10. Resources — `/#resources`
**Goal:** Provide a curated library of helpful educational material.
Use editorially reviewed articles, author/source attribution where applicable, publication/update dates, categories and useful internal links. Do not generate thin SEO pages.

### 11. Resource Article — `/#resource/[slug]`
**Goal:** Present one useful, reviewed article with clear title, context, headings, references and related content.
The prototype contains an example about taking clear plant photographs. Other article drafts require expert review before publication.

### 12. FAQ — `/#faq`
**Goal:** Answer genuine product questions in concise, accessible accordions.
Include scope, image submission, coverage limits, AI uncertainty, location/privacy, languages and data handling. Answers must match actual shipped behavior and published policies.

### 13. Contact — `/#contact`
**Goal:** Allow general enquiries.
Fields: name, email, subject, message. Server-side validation, spam protection and real email delivery are required in production. Prototype submission is intentionally disabled.

### 14. Privacy Policy — `/#privacy-policy`
**Goal:** Publish the actual privacy practices of the marketing website and responsible entity.
The prototype is visibly a legal placeholder. Qualified review and accurate processor, data, purpose, retention and rights details are required before publication.

### 15. Terms of Service — `/#terms`
**Goal:** Publish actual website terms appropriate to the operator and jurisdictions.
The prototype is visibly a legal placeholder. It must be replaced with reviewed legal text before publication.

## Conversion and user psychology principles

- Relevance before persuasion: explain the actual user problem.
- One primary CTA per section; avoid competing actions.
- Transparency: explain limitations rather than overclaiming.
- Evidence: use verified facts and genuine product screens only.
- User autonomy: no fake urgency, dark patterns, forced newsletter popups or manipulative consent.
- Reduce cognitive load: simple navigation, short copy, visual grouping, predictable page patterns.
- Trust: consistent visual identity, privacy clarity and honest product scope.

## Site-wide exclusions

- No application login or registration.
- No app dashboard.
- No direct database or app API integration.
- No subscription pricing in V1 marketing.
- No marketplace or supply-chain feature claims.
- No fake testimonials, accuracy rates, customer counts, partners or awards.
- No unapproved store download URLs.
