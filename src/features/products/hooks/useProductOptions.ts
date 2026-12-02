import { useCallback } from 'react';
import { useLookupList } from '../../../shared/hooks/useLookupList';
import { productApiRepository, type ProductRepository } from '../services/productRepository';
import type { Product } from '../types/product';

/** Includes inactive products - a stock level or order can still reference one. */
export function useProductOptions(
  repository: ProductRepository = productApiRepository,
): Product[] {
  const fetchFirstPage = useCallback(
    (page: number, pageSize: number) => repository.list(page, pageSize, { active: 'any' }),
    [repository],
  );
  return useLookupList(fetchFirstPage);
}
