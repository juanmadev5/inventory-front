# Testing

Distilled from `dev-context-system/00-global/testing-principles.md` and
`02-web/react/testing.md`.

## Stack

**Vitest** + **React Testing Library** (queries by role/text, never CSS class or internal
state) + **MSW** for network-level HTTP mocking, when a test needs it. No Playwright/e2e
yet - add it only when a real need appears.

## What's actually tested here (not a blanket requirement)

Per the global testing policy, tests are mandatory for business logic that's genuinely
delicate (authorization logic, a silent bug that would corrupt data), not for plain CRUD
glue code. In this app:

- `shared/types/role.test.ts` - `hasAtLeastRole`/`parseRoles`, the additive-role matrix.
  Authorization logic is explicitly the mandatory-test kind.
- `shared/services/errors/toAppError.test.ts` - the one central error-normalization
  mechanism every feature depends on.
- `features/stock-levels/utils/calculateQuantityAvailable.test.ts` - the pure business rule
  example straight out of [architecture.md](architecture.md).
- `shared/components/RequireRole.test.tsx` - a React Testing Library test asserting a
  gated action is present/absent by role, queried by role/text.
- `shared/stores/authStore.test.ts` - login, the single shared in-flight refresh, and
  signing out when the session can no longer be refreshed (see [../auth.md](../auth.md)).
- The pure rules of the order/stock workflows: `shared/utils/orderMath.test.ts`,
  `features/stock-movements/utils/movementRules.test.ts`,
  `features/purchase-orders/utils/purchaseOrderRules.test.ts`,
  `features/sales-orders/utils/salesOrderRules.test.ts`,
  `features/cycle-counts/utils/cycleCountRules.test.ts`, and
  `features/audit-trail/utils/diffSnapshots.test.ts`.

No per-screen test suite for the list/form pages themselves - that's the "a list renders in
the wrong order" tier the global policy explicitly says doesn't need one.

## Structure - Given-When-Then

Nested with `describe`, the expectation in the innermost `it` - see any `*.test.ts(x)` file
in this project for the exact shape.

## Mocking

A hook's own dependencies (its repository) are swapped via the hook's default-parameter
pattern, not `vi.mock` - see [architecture.md](architecture.md). `vi.mock` is used when a
dependency can't be passed as a parameter (e.g. `RequireRole.test.tsx` mocking
`useAuth`, since `RequireRole` calls the hook directly rather than receiving it as a prop).
