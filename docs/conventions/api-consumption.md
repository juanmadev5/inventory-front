# API consumption

How this frontend consumes `inventory-api` - the client-side mirror of that project's
`docs/conventions/api-design.md`.

## The one API client

`shared/services/apiClient.ts` is a single axios instance. Its request interceptor attaches
`Authorization: Bearer <token>` and the last known `X-Correlation-Id`; its response
interceptor is the **one place** a raw Axios error gets caught and normalized into an
`AppError`, and it refreshes the session once and replays the request on a `401` (see
[../auth.md](../auth.md)) - see
[error-handling-and-logging.md](error-handling-and-logging.md). Feature code never imports
`axios` directly and never sees a raw `AxiosError`.

## Pagination envelope

Every list endpoint returns `{ items, page, pageSize, totalCount, totalPages }` - typed
once as `PageResponse<T>` in `shared/types/pagination.ts`, `page` 1-based, default page size
20, max 100 (`DEFAULT_PAGE_SIZE`/`MAX_PAGE_SIZE`). `shared/hooks/usePaginatedResource.ts` is
the one hook every paginated list feature hook delegates to.

## Repository pattern

Each feature owns a repository **interface** (e.g. `CategoryRepository`) plus an
axios-backed implementation (`categoryApiRepository`) in `features/<feature>/services/`.
Hooks accept the repository as a parameter defaulting to the real implementation - tests
substitute a fake one, no live server or MSW needed for hook-level unit tests.

## Name-resolution lookups (v1 limitation, accepted deliberately)

A few screens display a related entity's name instead of its id (a stock level's product/
warehouse, a category's parent). Rather than joining server-side, each feature exposes an
`use<Feature>Options()` hook that fetches up to `MAX_PAGE_SIZE` (100) records once for a
picker/lookup map. A deployment with more than 100 categories/products/warehouses will see a
raw id fall back for anything outside that batch - acceptable for now; revisit only if
real data size makes this a problem.

## Errors

Every error response from `inventory-api` is an RFC 7807 `ProblemDetail` with a stable
`code`. `toAppError` (`shared/services/errors/toAppError.ts`) maps it to:

```ts
interface AppError {
  code: string;
  message: string;
  status: number;
  correlationId?: string;
  fieldErrors?: { field: string; message: string }[];
}
```

Feature code branches on `code` when it needs to (e.g. `PRODUCT_SKU_ALREADY_EXISTS`), and
always has a human-readable `message` to show as a fallback.
