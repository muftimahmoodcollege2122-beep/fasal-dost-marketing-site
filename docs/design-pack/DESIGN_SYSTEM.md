# Fasal Dost Marketing — Design System

## Colors

- `--ink`: #111111
- `--muted`: #666666
- `--soft`: #858585
- `--line`: #E7E7E7
- `--surface`: #F6F6F4
- `--surface-2`: #F0F0EE
- `--white`: #FFFFFF

Use white as the primary site background and near-black for primary text and CTAs. Neutral greys may establish hierarchy. Do not use green as the dominant page color.

## Typography

- System sans-serif stack, no external font dependency in the prototype.
- Headline style: strong, editorial, compact leading, controlled letter-spacing.
- Body copy: 14–17px depending on viewport and hierarchy.
- Labels: small uppercase eyebrow text with tracked lettering.
- Do not reduce body text below comfortable readable sizes.

## Components

- Header: 78px desktop / 68px mobile, thin bottom border.
- Buttons: pill shape, black primary, white outlined secondary.
- Cards: square or modest radius; subtle borders, no heavy drop shadows.
- Crop tiles: monochrome, text-led, consistent dimensions.
- Article cards: restrained editorial layout.
- Footer: grouped navigation, legal links and brand statement.

## Motion

- Button feedback: subtle translate / scale; ~150–180ms.
- Page content reveal: opacity + small y translation; ~250–650ms.
- Dropdown/accordion: ~180–250ms.
- Prefer transform and opacity; avoid layout animation unless necessary.
- Respect `prefers-reduced-motion`.

## Responsive behavior

- Desktop: multi-column editorial layouts and full navigation.
- Tablet: reduced navigation gaps and simpler grids.
- Mobile: stacked hero, menu button, single-column cards, compact crop grid, readable button sizes.
- Test RTL layouts after translations are available; do not assume mirroring alone is sufficient.
