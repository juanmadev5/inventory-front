# inventory-front

React + TypeScript + Tailwind frontend for `inventory-api`, a single-tenant inventory
management API that is its own identity provider.

## Stack

- React 19 + TypeScript, scaffolded with Vite.
- Tailwind CSS v4 (semantic color tokens - see `docs/conventions/styling.md`).
- React Router v7 (data mode) · Zustand · Axios.
- Email/password login against the API's own JWT issuer (see `docs/auth.md`).
- React Hook Form + Zod for forms.
- Vitest + React Testing Library + MSW for tests.

See [CLAUDE.md](CLAUDE.md) for the full set of conventions this project follows.

## Prerequisites

- Node.js 20+
- pnpm (never npm/yarn - see `docs/conventions/engineering.md`)
- A running `inventory-api` (see its own README) with its bootstrap `ADMIN` configured - see
  [docs/auth.md](docs/auth.md). Its CORS config must allow this app's origin.

## Getting started

```bash
pnpm install
cp .env.example .env   # fill in the real local values
pnpm dev
```

## Environment variables

See [.env.example](.env.example) for what exists; never commit `.env` itself.

## Available commands

| Command | Purpose |
|---|---|
| `pnpm dev` | Start the Vite dev server |
| `pnpm build` | Type-check (`tsc -b`) and build for production |
| `pnpm preview` | Preview the production build locally |
| `pnpm lint` | `eslint .` |
| `pnpm test` | `vitest run` |

## Project structure

```
src/
  app/        # router wiring
  shared/      # cross-feature infra: API client, auth store, layout, types, utils
  features/    # one folder per domain feature (categories, products, warehouses, ...)
docs/          # this project's own conventions, distilled from dev-context-system
public/
```

See [docs/conventions/architecture.md](docs/conventions/architecture.md) for the full
layout and the reasoning behind it.
