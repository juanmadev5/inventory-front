# Styling

Distilled from `dev-context-system/02-web/tailwind-css.md`.

## Tailwind v4

- Utility classes in markup are the default. A component is extracted only when the same
  utility combination repeats across multiple places (e.g. `InlineMessage`, `Pagination`),
  never to "clean up" markup with a custom CSS class.
- No arbitrary-value utilities (`w-[323px]`, `text-[#1a2b3c]`) - if a value doesn't exist as
  a token, add it to the `@theme` block in `src/index.css` first.

## Visual direction

Warehouse signage: graphite rack labels on a concrete floor, with safety yellow reserved
for the one thing to act on - the primary action and the current location. Spend boldness
there and keep everything else quiet:

- **Yellow is a fill, never text.** Text on it is always `on-primary` (graphite); a link
  is graphite text with a yellow underline (`LINK_BUTTON_CLASS_NAME`).
- **Typeface:** Plus Jakarta Sans (variable, self-hosted via
  `@fontsource-variable/plus-jakarta-sans`). Page titles are extra-bold and tight;
  tables use tabular figures so quantities line up.
- **No all-caps labels.** Group headings, detail labels and table headers are sentence case.
- **SKUs are rack labels:** `SkuLabel` (and `ProductLabel` for a `SKU · name` string) is
  the one decorative element, used wherever a product appears in a table.
- Shared class combinations (inputs, buttons, tables) live in
  `shared/styles/classNames.ts`; a restyle starts there and in the `@theme` block.

## Semantic color tokens

Defined once in `src/index.css`'s `@theme` block - never the raw Tailwind palette
(`blue-500`, a hex value) directly in a component:

| Token | Used for |
|---|---|
| `primary` / `primary-hover` | Safety yellow: primary buttons, the active nav marker, the urgent home tile |
| `on-primary` | Text and icons on `primary` |
| `ink` / `ink-raised` | Graphite surfaces: sidebar, mobile header, login panel, SKU labels; `ink-raised` for hover/active on them |
| `on-ink` / `on-ink-muted` | Text on `ink` |
| `secondary` | Secondary emphasis |
| `accent` | Highlights |
| `success` | "Active"/positive status |
| `warning` | Cautionary status |
| `danger` | Errors, destructive actions |
| `background` | Page background (concrete) |
| `surface` / `surface-muted` | Cards, panels, tables / table headers, empty states |
| `text` / `text-muted` | Primary / secondary text |
| `border` / `border-strong` | Dividers / input and button outlines |

Referenced by role (`bg-primary`, `text-danger`), never by hue - which is what makes dark
mode one block of CSS: `:root[data-theme='dark']` in `src/index.css` redefines the same
tokens, and no component knows which theme is on. Never add `dark:` variants to a
component; if something reads wrong in one theme, fix the token (e.g. `focus` exists
because `ink` is near-black in the dark theme).

## Light and dark theme

- `shared/stores/themeStore.ts` owns the theme: the user's last choice (localStorage), else
  the operating system's `prefers-color-scheme`. `ThemeToggle` switches it - next to the
  brand at the top of the sidebar, and on the login screen.
- An inline script in `index.html` applies the same choice before first paint, so a dark
  user never sees a light flash. Its storage key must match `THEME_STORAGE_KEY`.
- Check every visual change in both themes.

## Responsiveness

- Mobile-first: unprefixed utilities are the smallest viewport, `md:`/`lg:` add overrides
  for larger ones. Verified at ~375px, ~768px, ~1280px.
- The app shell (`shared/components/AppLayout.tsx`/`Sidebar.tsx`) collapses the sidebar into
  a drawer below `md:` (opened from `Topbar.tsx`, which only renders there) and keeps it
  persistent at `md:`+, where it also carries the signed-in user and sign-out.
- No fixed-pixel layout containers - `flex`/`grid` with relative sizing throughout.
