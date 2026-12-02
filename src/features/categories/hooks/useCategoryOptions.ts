import { useCallback } from 'react';
import { useLookupList } from '../../../shared/hooks/useLookupList';
import { categoryApiRepository, type CategoryRepository } from '../services/categoryRepository';
import type { Category } from '../types/category';

export function useCategoryOptions(
  repository: CategoryRepository = categoryApiRepository,
): Category[] {
  const fetchFirstPage = useCallback(
    (page: number, pageSize: number) => repository.list(page, pageSize, {}),
    [repository],
  );
  return useLookupList(fetchFirstPage);
}
