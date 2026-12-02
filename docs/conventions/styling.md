# Styling

Distilled from `dev-context-system/02-web/tailwind-css.md`.

## Tailwind v4

- Utility classes in markup are the default. A component is extracted only when the same
  utility combination repeats across multiple places (e.g. `InlineMessage`, `Pagination`),
  never to "clean up" markup with a custom CSS class.
- No arbitrary-value utilities (`w-[323px]`, `text-[#1a2b3c]`) - if a value doesn't exist as
  a token, add it to the `@theme` block in `src/index.css` first.

## Semantic color tokens

Defined once in `src/index.css`'s `@theme` block - never the raw Tailwind palette
(`blue-500`, a hex value) directly in a component:

| Token | Used for |
|---|---|
| `primary` | Primary actions (submit buttons, active nav state) |
| `secondary` | Secondary emphasis |
| `accent` | Highlights |
| `success` | "Active"/positive status text |
| `warning` | Cautionary status |
| `danger` | Errors, destructive actions |
| `background` | Page background |
| `surface` | Cards, panels, table backgrounds |
| `text` / `text-muted` | Primary / secondary text |
| `border` | Borders, dividers |

Referenced by role (`bg-primary`, `text-danger`), never by hue. Rebranding or adding dark
mode later is a change to this one `@theme` block, not a project-wide find-and-replace.

## Responsiveness

- Mobile-first: unprefixed utilities are the smallest viewport, `md:`/`lg:` add overrides
  for larger ones. Verified at ~375px, ~768px, ~1280px.
- The app shell (`shared/components/AppLayout.tsx`/`Sidebar.tsx`) collapses the sidebar into
  a drawer below `md:` and keeps it persistent at `md:`+.
- No fixed-pixel layout containers - `flex`/`grid` with relative sizing throughout.
