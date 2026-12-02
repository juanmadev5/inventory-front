import { usePaginatedResource } from '../../../shared/hooks/usePaginatedResource';
import type { ContactListFilters } from '../../../shared/types/contact';
import { customerApiRepository, type CustomerRepository } from '../services/customerRepository';
import type { Customer } from '../types/customer';

export function useCustomers(repository: CustomerRepository = customerApiRepository) {
  return usePaginatedResource<Customer, ContactListFilters>(repository.list, {});
}
