# Architecture

Distilled from `dev-context-system/02-web/react/architecture-principles.md` and
`react.md`'s project-structure section.

## Vertical Slice (feature-first)

Chosen over Clean Architecture because this app's features (categories, products,
warehouses, stock levels, and every area still to come) are largely independent of each
other and the app has no deep, shared business-logic layer yet - the simpler default for a
project this size. Escalate to a heavier pattern only if real friction shows up (duplicated
logic, tangled cross-feature dependencies), not preemptively.

```
src/
  app/
    router.tsx                # the one place routes, layouts, and the auth loader meet
                              # (every screen but login/home is a lazy route chunk)
  shared/                      # cross-feature infra, owned by no single feature
    components/                # layout, ErrorBoundary, RequireRole, Pagination, ...
    hooks/                      # useAuth, usePaginatedResource
    services/                   # apiClient, AppError/toAppError
    stores/                     # authStore (zustand)
    types/                      # Role, PageResponse
    config/                     # env, routes, navigation
    utils/                      # logger
  features/
    <feature>/
      components/
      hooks/                    # business logic extracted from components
      services/                 # the feature's repository interface + axios implementation
      types/
```

A feature only reaches into another feature's `hooks`/`types` when the relationship is
real (e.g. `products` depends on `categories` for the category picker) - never into another
feature's `components`.

## Dependency direction

- A hook never imports `axios` directly or hardcodes a fetch call - it depends on a
  repository **interface** the feature itself declares (e.g.
  `features/categories/services/categoryRepository.ts`'s `CategoryRepository`), with the
  real, axios-backed implementation passed as the hook's default parameter. A test supplies
  a fake implementation instead - no live server needed.
- `shared/hooks/usePaginatedResource.ts` is the one place the "fetch on page/filter change"
  pattern lives, reused by every list hook (`useCategories`, `useProducts`,
  `useWarehouses`, `useStockLevels`) instead of being duplicated per feature.
- Pure business rules are separate from data access - e.g.
  `features/stock-levels/utils/calculateQuantityAvailable.ts` takes two numbers and returns
  one, with no fetching, so it's unit-testable with no mocking at all.

## State management

- **Zustand**, one store (`shared/stores/authStore.ts`) for the one piece of truly global
  state this app has so far: the authenticated session. A new feature reaches for a global
  store only if its state is genuinely shared across features - local `useState` is the
  default.
- Server data (lists, a single record) lives in the feature's own hook, not in a global
  store - no client-side cache layer beyond that for now (no TanStack Query or similar is
  installed; add one only if a real caching/invalidation need appears).

## Routing

- React Router v7 in data mode (`createBrowserRouter`). The one `requireAuthLoader`
  (`shared/routing/guards.ts`) on the authenticated layout route is the single place that
  redirects to `/login` - never duplicated per page. Per-action role gating (showing/hiding
  a write button) is a separate, lighter-weight concern, handled by `RequireRole`
  (`shared/components/RequireRole.tsx`) - it's UX only, never the real enforcement, which is
  the backend's own `@PreAuthorize`.

## Internationalization

Not needed for this app (explicitly asked and answered before implementation) - UI strings
are hardcoded Spanish, centralized per feature. Revisit only if a real multi-language
requirement appears; don't add `react-i18next` speculatively.
