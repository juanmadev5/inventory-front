# Auth

## Decision

`inventory-api` is its own identity provider (see its `docs/security.md`) - no external
authorization server, no multitenancy, one issuer. Sessions follow its
`docs/specs/16-session-refresh`: a short-lived access token (15 minutes) plus a rotating
refresh token in an `HttpOnly` cookie, with a session lasting at most 7 days from login.

- **The login screen asks for email and password** (`features/auth/components/LoginPage.tsx`),
  posted to `POST /api/v1/auth/login`, which answers `{ accessToken, tokenType,
  expiresInSeconds }` and sets the `inventory_refresh_token` cookie.
- **`shared/services/authRepository.ts`** calls `login`, `refresh` and `logout` through its
  own axios instance (`withCredentials: true`, so the browser sends and stores the cookie
  cross-origin), never through `shared/services/apiClient.ts` - that client's interceptors
  read the token out of `authStore` and call `refresh` on a `401`, so routing these calls
  through it would be circular.
- **`shared/stores/authStore.ts` decodes the JWT payload client-side**
  (`shared/utils/jwt.ts`, no signature check - the server verifies every request) to read
  `email` and the single `role` claim, with no separate "who am I" endpoint. A malformed
  token becomes an `INVALID_ACCESS_TOKEN` `AppError`.
- **The access token stays in memory only**, never in `localStorage`/`sessionStorage`. The
  refresh token is unreadable to this app (`HttpOnly`) - the browser alone holds it.
- **A reload restores the session**: `requireAuthLoader`/`redirectIfAuthenticatedLoader`
  (`shared/routing/guards.ts`) call `refreshSession()` when there is no access token in
  memory; only if that fails does the user land on the login screen.
- **An expired access token is refreshed transparently**: on a `401`/`UNAUTHENTICATED`,
  `apiClient`'s response interceptor calls `refreshSession()` once and replays the request.
  Concurrent `401`s share a single in-flight refresh (the API rotates the token on every
  refresh, so two parallel refreshes would invalidate each other). If the refresh fails
  (session past its 7 days, user deactivated, logged out elsewhere), the store signs out
  and `AppLayout` redirects to the login screen.
- **Logout** calls `POST /api/v1/auth/logout` (clears the cookie and deletes the session
  server-side) and signs out locally even if that request fails.
- **Roles** (`STAFF`/`MANAGER`/`ADMIN`) only gate UI (`shared/components/RequireRole.tsx`).
  The real enforcement is the API's own `@PreAuthorize`; a `403` that still comes back is
  shown as an inline message. A role change takes effect on the next refresh (the API
  re-reads the user), i.e. within 15 minutes.

## Prerequisites

- **A user account.** The first `ADMIN` is bootstrapped by the API at startup from
  `APP_ADMIN_EMAIL`/`APP_ADMIN_PASSWORD` - nothing to configure on this side. Every other
  user is created by an `ADMIN` from this app's "Usuarios" screen (`11-user-management`),
  which shows a one-time temporary password to relay out of band.
- **CORS with credentials.** The API's `app.cors.allowed-origins` must list this app's
  origin (it already sends `Access-Control-Allow-Credentials: true`).
- **Same site.** The cookie is `SameSite=Strict`, so this app and the API must be
  same-site (e.g. both on `localhost`, any port, or subdomains of one registrable domain).
  On different sites the browser never sends the cookie and every reload ends at the login
  screen.
