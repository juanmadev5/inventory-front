# inventory-front

React + TypeScript + Tailwind frontend for `inventory-api` (single-tenant inventory
management; the API is its own identity provider - email/password login, JWT bearer token).

This file only points to where the real conventions live - it is never edited to restate
them. If a rule changes, edit the relevant file under `docs/`, not this one.

## Read in this order for any task

1. [docs/conventions/engineering.md](docs/conventions/engineering.md) - naming, no magic
   values, DRY/SOLID, comments, definition of done, scope discipline, ask-vs-assume.
2. [docs/conventions/architecture.md](docs/conventions/architecture.md) - the feature-first
   (Vertical Slice) layout and dependency direction.
3. [docs/conventions/styling.md](docs/conventions/styling.md) - Tailwind conventions and
   this project's semantic color tokens.
4. [docs/conventions/api-consumption.md](docs/conventions/api-consumption.md) - how the API
   client, pagination envelope, and repository pattern work.
5. [docs/conventions/error-handling-and-logging.md](docs/conventions/error-handling-and-logging.md)
6. [docs/conventions/testing.md](docs/conventions/testing.md)
7. [docs/conventions/git.md](docs/conventions/git.md)
8. [docs/auth.md](docs/auth.md) - the login design: email/password against
   `POST /api/v1/auth/login`, access token in memory only, session kept alive by the
   API's `HttpOnly` refresh token cookie.

## Project structure

```
inventory-front/
  src/
    app/        # router wiring
    shared/      # cross-feature infra: API client, auth store, layout, types, utils
    features/    # one folder per domain feature - components/hooks/services/types
  docs/
  public/
```

## Scope

Every numbered spec under
[`inventory-system-api/docs/specs`](../inventory-system-api/docs/specs/00-domain-overview.md)
that has an HTTP contract has its screen here: catalog (categories, products incl. CSV
import/export, warehouses), stock levels, stock movements and transfers, low-stock alerts
and reorder thresholds, suppliers and purchase orders, customers and sales orders, cycle
counts, reporting, audit trail, users and webhooks - plus the app shell (login with
session refresh, layout/navigation, role-based action gating, the shared API client and
error handling, routing). Specs with no HTTP contract (`15-reference-data-caching`) need
nothing on this side.

A new area follows the same rule: either fully wired against its backend contract, or a
visible placeholder - never half-built.
