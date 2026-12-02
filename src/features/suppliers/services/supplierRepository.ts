import { apiClient } from '../../../shared/services/apiClient';
import type { ContactInput, ContactListFilters } from '../../../shared/types/contact';
import type { PageResponse } from '../../../shared/types/pagination';
import type { Supplier } from '../types/supplier';

const SUPPLIERS_PATH = '/api/v1/suppliers';

export interface SupplierRepository {
  list(page: number, pageSize: number, filters: ContactListFilters): Promise<PageResponse<Supplier>>;
  create(input: ContactInput): Promise<Supplier>;
  update(supplierId: string, input: ContactInput): Promise<Supplier>;
}

export const supplierApiRepository: SupplierRepository = {
  async list(page, pageSize, filters) {
    const response = await apiClient.get<PageResponse<Supplier>>(SUPPLIERS_PATH, {
      params: { page, pageSize, ...filters },
    });
    return response.data;
  },
  async create(input) {
    const response = await apiClient.post<Supplier>(SUPPLIERS_PATH, input);
    return response.data;
  },
  async update(supplierId, input) {
    const response = await apiClient.patch<Supplier>(`${SUPPLIERS_PATH}/${supplierId}`, input);
    return response.data;
  },
};
