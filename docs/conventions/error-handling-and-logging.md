# Error handling & logging

Distilled from `dev-context-system/00-global/error-handling-principles.md` and
`02-web/react/error-handling.md`.

## Exception handling

- `shared/services/apiClient.ts`'s response interceptor is the one place a raw HTTP error
  is caught and normalized into `AppError` - see
  [api-consumption.md](api-consumption.md). Feature hooks/components only ever handle
  `AppError`.
- `shared/components/ErrorBoundary.tsx` is the one global **render**-error boundary - a
  class component (no hook equivalent exists for `componentDidCatch`/
  `getDerivedStateFromError`), wrapping the whole app in `App.tsx`. It only catches
  render/lifecycle errors; anything inside an event handler or async code is caught at the
  source (the API client, or a local `try`/`catch`) and turned into UI state instead.
- `shared/components/RouteErrorBoundary.tsx` is React Router's own `errorElement` for the
  authenticated layout route - a different mechanism from the render boundary above,
  catching anything a route's `loader` throws.

## Logging

- `shared/utils/logger.ts` wraps `loglevel` - `debug` level in development, `warn` in a
  production build (`import.meta.env.DEV`). No bare `console.log` elsewhere in the codebase.

## Correlation ID

- The API client reads `X-Correlation-Id` off every response and attaches it to the next
  outgoing request, so a retried operation traces back to the same id. Never surfaced to the
  end user; included in `AppError.correlationId` for anyone debugging from a log.

## Crash reporting

No crash-reporting service (Sentry or similar) is wired up - the global boundary logs
locally and shows fallback UI. A deliberate current scope, not an oversight.
