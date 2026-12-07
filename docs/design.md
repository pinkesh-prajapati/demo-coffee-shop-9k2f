# Bean & Brew — Design System

## Design Overview

Bean & Brew is a single-page coffee-house site with a warm, editorial tone: a dark hero ("slow coffee, warm mornings") followed by light, airy content sections. Layout philosophy is simple and content-first — narrow, centered content columns (`max-w-3xl` / `max-w-6xl`) with generous vertical rhythm (`py-16`) and alternating light section backgrounds. All copy is centralized in `src/data/site.js`; components are purely presentational.

## Color Palette

Tokens are defined in `src/index.css` via Tailwind v4 CSS-first `@theme` (no `tailwind.config.js`). Brand colors are exposed to utilities as e.g. `bg-roast-700`, `text-cream`, `font-display`.

| Token | Hex | Usage |
|---|---|---|
| `--color-cream` | `#faf5ee` | Brand cream background |
| `--color-roast-50` | `#f8f1e9` | Lightest roast tint |
| `--color-roast-100` | `#eddfcc` | Roast tint |
| `--color-roast-200` | `#dcc3a3` | Roast tint |
| `--color-roast-300` | `#c9a276` | Roast tint |
| `--color-roast-400` | `#b58554` | Roast tint |
| `--color-roast-500` | `#9c6b3f` | Mid roast |

Note: the tone file excerpt is truncated mid-token (`--color-roast`), so values for roast-600/700+ and any remaining tokens are **unknown** from the provided evidence. Components in the digest also use stock Tailwind neutrals (`stone-50/100/200/300/600/800/900`, `white`) rather than the brand tokens.

## Typography

Fonts are loaded from Google Fonts in `src/index.css`:

| Family | Weights | Role |
|---|---|---|
| Fraunces (opsz 9..144) | 500, 600, 700 | Display font (exposed as `font-display` via `@theme`) |
| Inter | 400, 500, 600, 700 | Body/UI text |

Sizes observed in components:

- Hero `h1`: `text-4xl` → `sm:text-5xl` → `md:text-6xl`, `font-bold tracking-tight`
- Hero tagline: `text-xl` → `sm:text-2xl`, `text-stone-300`
- Section headings (`h2`): `text-3xl font-bold`
- Body/lead text: default size, `text-stone-600`

## Spacing & Radii

- Section vertical padding: `py-16`; horizontal gutters: `px-4` (hero: `sm:px-6`)
- Heading/content gaps: `mt-2`, `mt-4`, `mt-8`, `mb-2`, `mb-8`
- Hero min-height: `min-h-[70vh]`
- Radii observed: `rounded-lg` (Hours definition list card). Other radius values: not observed.

## Component Inventory

| Component | File | Variants / States |
|---|---|---|
| HeroSection | `src/components/HeroSection.jsx` | Dark hero (`bg-stone-900 text-stone-50`), centered text, menu/contact CTAs; content from `site.js` |
| MenuSection | `src/components/MenuSection.jsx` | List of items (name, description, price) with `divide-y` rows; data-driven from `site.js` |
| HoursSection | `src/components/HoursSection.jsx` | Definition list on white card (`bg-white shadow-sm rounded-lg divide-y`); data-driven |
| GallerySection | `src/components/GallerySection.jsx` | Placeholder tiles: `role="img"` divs with aria-label, colored tone blocks; responsive grid |
| ContactSection | `src/components/ContactSection.jsx` | States: `idle` / `submitting` / `success`; client-side validation errors for name/email/message; simulated submit (setTimeout) |
| Footer | `src/components/Footer.jsx` | **Not present in digest** — imported by `App.jsx` but file not observed (see risks) |

## Layout Patterns

- **Page shell** (`src/App.jsx`): skip-link → Hero → Menu → Hours → Gallery → Contact → Footer, all in one scrollable page with section anchors (`#hero`, `#menu`, `#hours`, `#gallery`).
- **Content columns**: narrow `max-w-3xl mx-auto px-4` for Menu/Hours/Hero copy; wider `max-w-6xl mx-auto px-4` for Gallery.
- **Responsive grid** (Gallery): `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4`.
- **Section rhythm**: alternating backgrounds (`bg-stone-50`, `bg-stone-100`) with `py-16` padding; list rows separated with `divide-y divide-stone-200`.
- **Accessibility**: skip-link at top; sections use `aria-labelledby`; gallery placeholders use `role="img"` + aria-label.

## Theming

Not present. There is no light/dark toggle or brand theming mechanism; the palette is fixed via `@theme` tokens and static Tailwind utility classes. (The dark hero is a fixed style, not a theme mode.)

## Component Hierarchy

```mermaid
flowchart TD
    main["src/main.jsx"] --> App["src/App.jsx"]
    App --> Hero["HeroSection"]
    App --> Menu["MenuSection"]
    App --> Hours["HoursSection"]
    App --> Gallery["GallerySection"]
    App --> Contact["ContactSection"]
    App --> Footer["Footer — file not observed in digest"]
    Hero --> SiteData["src/data/site.js"]
    Menu --> SiteData
    Hours --> SiteData
    Gallery --> SiteData
```