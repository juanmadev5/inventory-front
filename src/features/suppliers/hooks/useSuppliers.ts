import { usePaginatedResource } from '../../../shared/hooks/usePaginatedResource';
import type { ContactListFilters } from '../../../shared/types/contact';
import { supplierApiRepository, type SupplierRepository } from '../services/supplierRepository';
import type { Supplier } from '../types/supplier';

export function useSuppliers(repository: SupplierRepository = supplierApiRepository) {
  return usePaginatedResource<Supplier, ContactListFilters>(repository.list, {});
}
