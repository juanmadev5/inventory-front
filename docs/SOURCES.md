# Sources

Per `dev-context-system/00-global/sources-policy.md` - official docs consulted while
building this project.

## React / Vite / TypeScript

- React docs: <https://react.dev/learn>, <https://react.dev/reference/react/hooks>
  (`useTransition`/Actions for `shared/hooks/usePaginatedResource.ts`).
- Vite: <https://vite.dev/guide/>
- TypeScript Handbook: <https://www.typescriptlang.org/docs/handbook/intro.html>

## Routing & state

- React Router (data mode, loaders): <https://reactrouter.com/start/framework/data-loading>
- Zustand: <https://zustand.docs.pmnd.rs/learn/getting-started/introduction>

## Forms

- React Hook Form: <https://react-hook-form.com/get-started>
- Zod: <https://zod.dev/api>

## Styling

- Tailwind CSS v4 (`@theme`, `@tailwindcss/vite`): <https://tailwindcss.com/docs>

## Auth

- `inventory-api`'s own `docs/security.md` and `docs/specs/16-session-refresh/` - the
  `login`/`refresh`/`logout` contract and the refresh token cookie.

## Testing

- Vitest: <https://vitest.dev/guide/>
- React Testing Library: <https://testing-library.com/docs/react-testing-library/intro/>
- MSW: <https://mswjs.io/>

## This project's own contract source

- `inventory-api`'s hand-written specs under `../inventory-system-api/docs/specs/*/openapi.yaml`
  and `requirements.md` - the authoritative contract for every endpoint this frontend calls.
  Every numbered spec there is implemented on the API side.
