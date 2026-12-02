import { useEffect, useState } from 'react';
import { DEFAULT_PAGE, MAX_PAGE_SIZE, type PageResponse } from '../types/pagination';

/**
 * Best-effort first page (up to MAX_PAGE_SIZE) for pickers and id-to-name lookups -
 * see docs/conventions/api-consumption.md's accepted v1 limitation.
 */
export function useLookupList<TItem>(
  fetchFirstPage: (page: number, pageSize: number) => Promise<PageResponse<TItem>>,
): TItem[] {
  const [items, setItems] = useState<TItem[]>([]);

  useEffect(() => {
    let isMounted = true;
    fetchFirstPage(DEFAULT_PAGE, MAX_PAGE_SIZE)
      .then((result) => {
        if (isMounted) {
          setItems(result.items);
        }
      })
      .catch(() => {
        // Best-effort only; a failed lookup just falls back to showing raw ids.
      });
    return () => {
      isMounted = false;
    };
  }, [fetchFirstPage]);

  return items;
}
