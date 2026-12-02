import { apiClient } from '../../../shared/services/apiClient';
import type { ContactInput, ContactListFilters } from '../../../shared/types/contact';
import type { PageResponse } from '../../../shared/types/pagination';
import type { Customer } from '../types/customer';

const CUSTOMERS_PATH = '/api/v1/customers';

export interface CustomerRepository {
  list(page: number, pageSize: number, filters: ContactListFilters): Promise<PageResponse<Customer>>;
  create(input: ContactInput): Promise<Customer>;
  update(customerId: string, input: ContactInput): Promise<Customer>;
}

export const customerApiRepository: CustomerRepository = {
  async list(page, pageSize, filters) {
    const response = await apiClient.get<PageResponse<Customer>>(CUSTOMERS_PATH, {
      params: { page, pageSize, ...filters },
    });
    return response.data;
  },
  async create(input) {
    const response = await apiClient.post<Customer>(CUSTOMERS_PATH, input);
    return response.data;
  },
  async update(customerId, input) {
    const response = await apiClient.patch<Customer>(`${CUSTOMERS_PATH}/${customerId}`, input);
    return response.data;
  },
};
