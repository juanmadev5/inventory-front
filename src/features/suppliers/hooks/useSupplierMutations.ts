import { useAsyncAction } from '../../../shared/hooks/useAsyncAction';
import type { ContactInput } from '../../../shared/types/contact';
import { supplierApiRepository, type SupplierRepository } from '../services/supplierRepository';

export function useSupplierMutations(repository: SupplierRepository = supplierApiRepository) {
  const { run, isRunning, error, clearError } = useAsyncAction();

  return {
    createSupplier: (input: ContactInput) => run(() => repository.create(input)),
    updateSupplier: (supplierId: string, input: ContactInput) =>
      run(() => repository.update(supplierId, input)),
    isSaving: isRunning,
    error,
    clearError,
  };
}
