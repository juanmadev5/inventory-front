import { useEffect, useState, useTransition } from 'react';
import type { AppError } from '../services/errors/AppError';
import { DEFAULT_PAGE, DEFAULT_PAGE_SIZE, type PageResponse } from '../types/pagination';

interface UsePaginatedResourceResult<TFilters, TPage> {
  data: TPage | null;
  isLoading: boolean;
  error: AppError | null;
  page: number;
  setPage: (page: number) => void;
  filters: TFilters;
  setFilters: (filters: TFilters) => void;
  refetch: () => void;
}

/**
 * Shared by every paginated list hook (categories, products, warehouses, stock
 * levels) - fetches on page/filter change and exposes the one pagination envelope,
 * per docs/conventions/api-consumption.md. `isLoading` comes from `useTransition`,
 * never a manually-set-in-effect boolean - React's own transition state avoids the
 * "setState directly within an effect" pattern react-hooks/set-state-in-effect flags.
 * `TPage` widens the envelope for a list that carries extra page-level fields (e.g.
 * the inventory valuation report's `pageTotalValue`).
 */
export function usePaginatedResource<
  TItem,
  TFilters,
  TPage extends PageResponse<TItem> = PageResponse<TItem>,
>(
  fetchPage: (page: number, pageSize: number, filters: TFilters) => Promise<TPage>,
  initialFilters: TFilters,
): UsePaginatedResourceResult<TFilters, TPage> {
  const [page, setPage] = useState(DEFAULT_PAGE);
  const [filters, setFiltersState] = useState<TFilters>(initialFilters);
  const [data, setData] = useState<TPage | null>(null);
  const [error, setError] = useState<AppError | null>(null);
  const [refetchToken, setRefetchToken] = useState(0);
  const [isLoading, startTransition] = useTransition();

  function refetch() {
    setRefetchToken((token) => token + 1);
  }

  function setFilters(newFilters: TFilters) {
    setPage(DEFAULT_PAGE);
    setFiltersState(newFilters);
  }

  useEffect(() => {
    let isCurrentRequest = true;

    startTransition(async () => {
      try {
        const result = await fetchPage(page, DEFAULT_PAGE_SIZE, filters);
        if (isCurrentRequest) {
          setData(result);
          setError(null);
        }
      } catch (caughtError) {
        if (isCurrentRequest) {
          setError(caughtError as AppError);
          setData(null);
        }
      }
    });

    return () => {
      isCurrentRequest = false;
    };
  }, [fetchPage, page, filters, refetchToken, startTransition]);

  return { data, isLoading, error, page, setPage, filters, setFilters, refetch };
}
