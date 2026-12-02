/**
 * The one pagination envelope shared by every list endpoint, per
 * docs/conventions/api-consumption.md. `page` is 1-based.
 */
export interface PageResponse<T> {
  items: T[];
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
}

export const DEFAULT_PAGE = 1;
export const DEFAULT_PAGE_SIZE = 20;
export const MAX_PAGE_SIZE = 100;
