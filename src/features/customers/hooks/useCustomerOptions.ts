import { useCallback } from 'react';
import { useLookupList } from '../../../shared/hooks/useLookupList';
import { customerApiRepository, type CustomerRepository } from '../services/customerRepository';
import type { Customer } from '../types/customer';

export function useCustomerOptions(
  repository: CustomerRepository = customerApiRepository,
): Customer[] {
  const fetchFirstPage = useCallback(
    (page: number, pageSize: number) => repository.list(page, pageSize, {}),
    [repository],
  );
  return useLookupList(fetchFirstPage);
}
