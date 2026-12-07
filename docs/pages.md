# docs/pages.md

## Page Inventory

| Route/Path | Screen File | Purpose |
| --- | --- | --- |
| `/` (single page, no URL routing) | `src/App.jsx` | Single-page site composing all sections: Hero, Menu, Hours, Gallery, Contact, Footer |

This is a single-page React application with no router. All content is rendered as sections on one page; navigation is via in-page anchors and CTAs, not URL routes.

## Sections Per Page

**Home (`src/App.jsx`)** — renders the following sections in order:

1. **Skip link** — accessibility skip-to-content link (in `App.jsx`).
2. **Hero** (`src/components/HeroSection.jsx`) — full-height hero showing `site.name` as the `h1` and `site.tagline` as a subtitle, with menu/contact CTAs.
3. **Menu** (`src/components/MenuSection.jsx`) — "Menu" heading with subtitle, rendered as a divided list of drink items (name, description, price) from menu data.
4. **Hours** (`src/components/HoursSection.jsx`) — "Opening Hours" heading with a description line and a definition list (`dl`) of day/time entries from hours data.
5. **Gallery** (`src/components/GallerySection.jsx`) — "Gallery" heading with a responsive grid of placeholder image blocks (toned `role="img"` divs with `aria-label` alt text) from gallery data.
6. **Contact** (`src/components/ContactSection.jsx`) — contact form with name, email, and message fields, client-side validation, and a simulated submit success state.
7. **Footer** — rendered by `App.jsx`.

> Note (from repo risks): `App.jsx` reportedly imports `./components/Hero.jsx` and `./components/Footer.jsx`, but only `HeroSection.jsx` is present in the digest and no `Footer.jsx` was found — these imports may be broken. Also, components import `menuItems`/`galleryItems` while `site.js` exports `menu`/`gallery`, and hours entries use `open`/`close` fields while `HoursSection.jsx` renders `entry.time`. These mismatches are flagged, not resolved here.

## Navigation Flow

```mermaid
flowchart TD
    A[Hero] -->|Menu CTA| B[Menu section]
    A -->|Contact CTA| C[Contact section]
    B --> D[Hours section]
    D --> E[Gallery section]
    E --> C
    C --> F[Footer]
```

All transitions are in-page anchor scrolls on a single screen; there is no route-based navigation.

## Data Per Page

**Home page** — all content is sourced from `src/data/site.js` (centralized editable content):

| Section | Data consumed | Displayed / Submitted |
| --- | --- | --- |
| Hero | `site` (`site.name`, `site.tagline`) | Site name and tagline; CTA links to menu/contact anchors |
| Menu | menu items (name, description, price) | Static list of drinks with prices |
| Hours | hours entries (open/close fields per data) | Definition list of opening hours per day |
| Gallery | gallery items | Placeholder blocks with alt text; no real images |
| Contact | local component state only | Submits name, email, message; client-side validation (email regex); submit is simulated via `setTimeout` success state — no backend |

No props are passed between `App.jsx` and the section components; each section imports its data directly from `src/data/site.js`.

## View States

- **Loading:** none — all content is static data rendered synchronously; no loading states exist.
- **Empty:** none — no empty-state handling for menu, hours, or gallery lists.
- **Error:** contact form only — per-field validation errors (name/email/message) shown inline; email validated against a regex.
- **Success:** contact form shows a success state after simulated submit (`status`: `'idle' | 'submitting' | 'success'`).

## Responsive Behavior

Breakpoints found in the code (Tailwind default `sm`/`md`/`lg`):

- **Hero:** heading scales `text-4xl` → `sm:text-5xl` → `md:text-6xl`; subtitle `text-xl` → `sm:text-2xl`; horizontal padding `px-4` → `sm:px-6`; `min-h-[70vh]` centered layout.
- **Gallery:** grid is 1 column by default, `sm:grid-cols-2`, `lg:grid-cols-3`.
- **Menu / Hours:** fixed `max-w-3xl` centered containers with `px-4`; no additional breakpoints observed.
- **Contact:** no breakpoint-specific classes observed in the available excerpt.

No custom breakpoints or CSS-first theme responsive tokens beyond the Tailwind defaults were found in the code.