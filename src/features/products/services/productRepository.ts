import { apiClient } from '../../../shared/services/apiClient';
import type { PageResponse } from '../../../shared/types/pagination';
import type {
  CreateProductInput,
  Product,
  ProductImportResult,
  ProductListFilters,
  UpdateProductInput,
} from '../types/product';

const PRODUCTS_PATH = '/api/v1/products';

export interface ProductRepository {
  list(page: number, pageSize: number, filters: ProductListFilters): Promise<PageResponse<Product>>;
  getById(productId: string): Promise<Product>;
  create(input: CreateProductInput): Promise<Product>;
  update(productId: string, input: UpdateProductInput): Promise<Product>;
  importCsv(file: File): Promise<ProductImportResult>;
  exportCsv(filters: ProductListFilters): Promise<Blob>;
}

export const productApiRepository: ProductRepository = {
  async list(page, pageSize, filters) {
    const response = await apiClient.get<PageResponse<Product>>(PRODUCTS_PATH, {
      params: { page, pageSize, ...filters },
    });
    return response.data;
  },
  async getById(productId) {
    const response = await apiClient.get<Product>(`${PRODUCTS_PATH}/${productId}`);
    return response.data;
  },
  async create(input) {
    const response = await apiClient.post<Product>(PRODUCTS_PATH, input);
    return response.data;
  },
  async update(productId, input) {
    const response = await apiClient.patch<Product>(`${PRODUCTS_PATH}/${productId}`, input);
    return response.data;
  },
  async importCsv(file) {
    const formData = new FormData();
    formData.append('file', file);
    const response = await apiClient.post<ProductImportResult>(`${PRODUCTS_PATH}/import`, formData);
    return response.data;
  },
  async exportCsv(filters) {
    const response = await apiClient.get<Blob>(`${PRODUCTS_PATH}/export`, {
      params: filters,
      responseType: 'blob',
    });
    return response.data;
  },
};
