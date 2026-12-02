import { useAsyncAction } from '../../../shared/hooks/useAsyncAction';
import type { ContactInput } from '../../../shared/types/contact';
import { customerApiRepository, type CustomerRepository } from '../services/customerRepository';

export function useCustomerMutations(repository: CustomerRepository = customerApiRepository) {
  const { run, isRunning, error, clearError } = useAsyncAction();

  return {
    createCustomer: (input: ContactInput) => run(() => repository.create(input)),
    updateCustomer: (customerId: string, input: ContactInput) =>
      run(() => repository.update(customerId, input)),
    isSaving: isRunning,
    error,
    clearError,
  };
}
