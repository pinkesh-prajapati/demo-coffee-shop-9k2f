# docs/pages.md

## Page Inventory

| Route/Path | Screen File | Purpose |
|---|---|---|
| `/` (single page, no URL routing) | `src/App.jsx` | Single-page site composing all sections: skip-link, Hero, Menu, Hours, Gallery, Contact, Footer |

This is a single-screen React SPA with no router. All content lives on one page; navigation is via in-page anchor links (`#menu`, `#contact`, etc.).

## Sections Per Page

**Home (`src/App.jsx`)** renders, in order:

1. **Skip link** — accessibility link to jump to main content.
2. **Hero** (`src/components/HeroSection.jsx`) — full-viewport section (`min-h-[70vh]`, dark `bg-stone-900`) showing `site.name` as `<h1>` and `site.tagline`, with CTA links to `#menu` and `#contact`.
3. **Menu** (`src/components/MenuSection.jsx`) — heading, subtitle, and a divided `<ul>` of drink items with descriptions and prices.
4. **Hours** (`src/components/HoursSection.jsx`) — heading, blurb, and a definition list (`<dl>`) of opening hours.
5. **Gallery** (`src/components/GallerySection.jsx`) — heading and a responsive grid of colored placeholder tiles with alt text (`role="img"`).
6. **Contact** (`src/components/ContactSection.jsx`) — contact form (name, email, message) with client-side validation and simulated submit success state.
7. **Footer** — rendered by `App.jsx` per the module map; note the repo understanding flags a possible import mismatch (`./components/Footer.jsx` not confirmed in the file tree).

## Navigation Flow

```mermaid
flowchart TD
    A[Hero] -->|#menu| B[Menu Section]
    A -->|#contact| F[Contact Section]
    B --> C[Hours Section]
    C --> D[Gallery Section]
    D --> F
    F --> E[Footer]
```

All transitions are in-page anchor scrolls; there are no route changes.

## Data Per Page

**Home page** — all display data comes from `src/data/site.js`:

| Section | Data consumed | Notes |
|---|---|---|
| Hero | `site` (`site.name`, `site.tagline`) | Static display |
| Menu | `menuItems` (name, description, price) | Static list; ⚠️ repo understanding flags that `site.js` may export `menu` instead — undefined import risk |
| Hours | `hours` (day/time entries) | Static list |
| Gallery | `galleryItems` | Static list; ⚠️ possible export mismatch (`gallery` vs `galleryItems`) |
| Contact | Local component state only | Submits nothing externally: `values` (name/email/message), `errors`, `status` (`idle` / `submitting` / `success`); submit is a simulated `setTimeout` success stub — no backend |

## View States

- **Contact form** is the only stateful screen area:
  - `idle` — empty form with inline validation errors as the user types/edits.
  - `submitting` — during the simulated submit.
  - `success` — confirmation shown after the simulated submit resolves.
  - Error state: field-level validation errors (name/email/message; email checked against a regex). No network-error state exists (no backend).
- **Loading / empty states:** none implemented. Menu, Hours, and Gallery render directly from static data with no loading, empty, or error branches — an empty data array would render an empty list/grid with no messaging.

## Responsive Behavior

Breakpoints found in the component code (Tailwind default breakpoints):

- **Hero:** heading scales `text-4xl` → `sm:text-5xl` → `md:text-6xl`; tagline `text-xl` → `sm:text-2xl`; container padding `px-4` → `sm:px-6`.
- **Gallery:** grid `grid-cols-1` → `sm:grid-cols-2` → `lg:grid-cols-3`.
- **Menu / Hours:** single-column constrained-width layouts (`max-w-3xl` / `max-w-6xl` containers with `px-4`); no explicit breakpoints in the visible code.
- No other breakpoint-specific behavior is visible in the provided component code.