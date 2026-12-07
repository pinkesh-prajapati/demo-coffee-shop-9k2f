# docs/design.md

## Design Overview

The UI is a warm, single-page coffee-house site ("Bean & Brew") built with React 18, Vite, and Tailwind CSS. The visual language is cozy and editorial: a dark roast hero, cream and stone-toned section backgrounds, generous vertical padding (`py-16`), and centered, max-width content containers. Tone is friendly and unhurried ("Slow coffee, warm mornings", "Simple drinks, made slowly."). Layout philosophy is simple stacked sections with anchor navigation (`#menu`, `#contact`, `#gallery`, `#hours`) and a skip-link for accessibility.

## Color Palette

Tokens are defined in `src/index.css` via Tailwind v4 CSS-first `@theme` (no `tailwind.config.js`). Brand colors are exposed to utilities as e.g. `bg-roast-700`, `text-cream`, `font-display`.

| Token | Hex | Source |
|---|---|---|
| `--color-cream` | `#faf5ee` | src/index.css @theme |
| `--color-roast-50` | `#f8f1e9` | src/index.css @theme |
| `--color-roast-100` | `#eddfcc` | src/index.css @theme |
| `--color-roast-200` | `#dcc3a3` | src/index.css @theme |
| `--color-roast-300` | `#c9a276` | src/index.css @theme |
| `--color-roast-400` | `#b58554` | src/index.css @theme |
| `--color-roast-500` | `#9c6b3f` | src/index.css @theme |
| `--color-roast-600` and above | unknown | truncated in provided excerpt |

Components also use Tailwind's default `stone` scale (`stone-50`, `stone-100`, `stone-200`, `stone-300`, `stone-600`, `stone-800`, `stone-900`) and `white` for card/list surfaces. Exact stone hex values are not stated in the repo files; they are Tailwind defaults.

## Typography

Fonts are loaded in `src/index.css` via Google Fonts:

- **Fraunces** — display serif, weights 500/600/700 (variable optical size 9..144). Exposed as `font-display` per the CSS comment.
- **Inter** — body sans, weights 400/500/600/700.

Sizes and weights as used in components:

| Usage | Classes |
|---|---|
| Hero h1 | `text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl` |
| Hero tagline | `text-xl text-stone-300 sm:text-2xl` |
| Section h2 | `text-3xl font-bold` |
| Section body text | `text-stone-600` (default size) |

## Spacing & Radii

- Section vertical rhythm: `py-16` on all sections; hero uses `py-20` inner padding and `min-h-[70vh]`.
- Horizontal gutters: `px-4` (with `sm:px-6` on hero).
- Content gaps: `gap-4` in the gallery grid; `mt-2`, `mt-4`, `mt-8` for stacked spacing.
- Radii: `rounded-lg` on the hours definition list card. Other radii are not evidenced in the excerpts.

## Component Inventory

| Component | File | Variants / States |
|---|---|---|
| HeroSection | `src/components/HeroSection.jsx` | Dark hero (`bg-stone-900`), CTA links to `#menu` and `#contact`; content from `site.name` / `site.tagline` |
| MenuSection | `src/components/MenuSection.jsx` | List of drink items with descriptions and prices, `divide-y` rows |
| HoursSection | `src/components/HoursSection.jsx` | Definition list in a white card (`rounded-lg bg-white shadow-sm`), `divide-y` rows |
| GallerySection | `src/components/GallerySection.jsx` | Responsive grid of colored placeholder tiles with `role='img'` and alt text (no real images) |
| ContactSection | `src/components/ContactSection.jsx` | States: `idle` / `submitting` / `success`; client-side validation for name, email (regex), message; simulated submit via setTimeout stub |
| Footer | `src/components/Footer.jsx` | Referenced by `src/App.jsx` import; file not present in the provided tree — existence unknown |

## Layout Patterns

- **Page shell** (`src/App.jsx`): skip-link → Hero → Menu → Hours → Gallery → Contact → Footer, all in one scrollable page with anchor IDs.
- **Containers**: centered max-width wrappers — `max-w-3xl mx-auto` for text-heavy sections (Hero, Menu, Hours), `max-w-6xl mx-auto` for the gallery.
- **Grid/responsive**: gallery uses `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4`. Hero text scales up at `sm` and `md` breakpoints.
- **Lists**: `divide-y divide-stone-200` rows for menu and hours.

## Theming

Light theme only. No dark mode, brand switching, or theme toggle is present in the code. The `@theme` block in `src/index.css` defines the brand token layer (Tailwind v4 CSS-first config), but no alternate theme variants exist.

## Component Hierarchy

```mermaid
flowchart TD
  main["src/main.jsx"] --> App["src/App.jsx"]
  App --> Hero["HeroSection"]
  App --> Menu["MenuSection"]
  App --> Hours["HoursSection"]
  App --> Gallery["GallerySection"]
  App --> Contact["ContactSection"]
  App --> Footer["Footer - file not found in tree"]
  Hero --> Site["src/data/site.js"]
  Menu --> Site
  Hours --> Site
  Gallery --> Site
```