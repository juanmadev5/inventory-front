import { useCallback } from 'react';
import { useLookupList } from '../../../shared/hooks/useLookupList';
import { supplierApiRepository, type SupplierRepository } from '../services/supplierRepository';
import type { Supplier } from '../types/supplier';

export function useSupplierOptions(
  repository: SupplierRepository = supplierApiRepository,
): Supplier[] {
  const fetchFirstPage = useCallback(
    (page: number, pageSize: number) => repository.list(page, pageSize, {}),
    [repository],
  );
  return useLookupList(fetchFirstPage);
}
