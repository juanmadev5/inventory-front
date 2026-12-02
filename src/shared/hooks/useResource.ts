import { useEffect, useState, useTransition } from 'react';
import type { AppError } from '../services/errors/AppError';

interface UseResourceResult<TResource> {
  data: TResource | null;
  isLoading: boolean;
  error: AppError | null;
  setData: (resource: TResource) => void;
}

/**
 * Fetches one non-paginated result (a record by id, a report) and refetches whenever
 * `params` changes - the single-resource twin of usePaginatedResource, same
 * useTransition-based loading state. `params` must be stable (a primitive or state).
 * `setData` lets a mutation that already returns the updated record skip a refetch.
 */
export function useResource<TResource, TParams>(
  fetchResource: (params: TParams) => Promise<TResource>,
  params: TParams,
): UseResourceResult<TResource> {
  const [data, setData] = useState<TResource | null>(null);
  const [error, setError] = useState<AppError | null>(null);
  const [isLoading, startTransition] = useTransition();

  useEffect(() => {
    let isCurrentRequest = true;

    startTransition(async () => {
      try {
        const result = await fetchResource(params);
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
  }, [fetchResource, params, startTransition]);

  return { data, isLoading, error, setData };
}
