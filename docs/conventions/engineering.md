# Engineering conventions

Distilled from `dev-context-system/00-global/engineering-principles.md` and
`02-web/react/coding-standards.md` for this project. Self-contained - no live dependency
back on that repository.

## Language

- All code, identifiers, comments, commit messages, and documentation are in **English**.
- UI text (labels, messages, validation text) is in **Spanish** - this app doesn't need
  multi-language support (confirmed when this project started; see
  [architecture.md](architecture.md) for why `react-i18next` isn't used), so Spanish strings
  are hardcoded but centralized per feature, never duplicated across components.
- Route paths, slugs, and parameter names are always **English**, regardless of the UI
  language - see `shared/config/routes.ts`.

## Naming

- Every identifier - variables, parameters, callback/lambda parameters in `.map`/`.filter`/
  `.reduce` chains - is understandable at first glance, no generic placeholders (`e`, `x`,
  `el`) when a descriptive name is one keystroke away. The one exception is a raw numeric
  index in a tight loop (`i`).

## No magic values

- Closed sets of options use a union of string literals (a `const` object + derived type),
  **not a TypeScript `enum`** - this project's `tsconfig.app.json` enables
  `erasableSyntaxOnly`, which rules out `enum`. See `shared/types/role.ts` for the pattern.
- Route paths, pagination defaults, storage keys: named constants, never inlined literals.

## DRY & SOLID

- Duplication of logic/business rules is a defect; duplication of superficial structural
  similarity is not - don't force a shared abstraction over two things that merely look
  alike (e.g. `products` and `categories` forms share no component beyond layout-level
  pieces, because their validation and fields are genuinely different concerns).
- Every hook that talks to the backend depends on a repository **interface** it owns, with
  the axios-backed implementation as the default parameter - from the first implementation,
  not after a second one appears. See [architecture.md](architecture.md).

## Comments

- Default to no comments. A comment is only for a non-obvious **why** - a hidden constraint,
  a workaround, a business rule not derivable from the code (e.g. why `quantityAvailable` is
  always computed, never stored).
- Doc-comment format: JSDoc `/** */`, only for genuinely complex/abstract code.

## Error handling

- Boundaries in this stack: user input, the API response, browser APIs. TypeScript's type system already covers internal invariants - no
  defensive checks for states it already rules out.

## Definition of done

Before any task here is "done": `tsc -b` and `eslint .` pass clean, `vitest run` is green,
the diff was read start to finish, this project's README/docs were updated if the change
affects them, and the change matches exactly what was asked (see Scope discipline below).

## Scope discipline

- Implement what the task requires. The sidebar lists the whole `inventory-api` roadmap, but
  only the features actually built route to a real page - everything else is a visible
  "coming soon" placeholder, never a half-built screen.

## Ask vs. assume

- The login strategy, i18n, and the feature scope for this project were explicitly asked
  and answered before implementation - see [auth.md](../auth.md) and
  [architecture.md](architecture.md).
- Never guess a React Router or `inventory-api` contract detail
  that hasn't been verified against the library's own docs or `inventory-api`'s
  `docs/specs/*/openapi.yaml` - see [SOURCES.md](../SOURCES.md).
