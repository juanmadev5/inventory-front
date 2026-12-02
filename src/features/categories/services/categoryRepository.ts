import { apiClient } from '../../../shared/services/apiClient';
import type { PageResponse } from '../../../shared/types/pagination';
import type {
  Category,
  CategoryListFilters,
  CreateCategoryInput,
  UpdateCategoryInput,
} from '../types/category';

const CATEGORIES_PATH = '/api/v1/categories';

/**
 * Owned by the categories feature, implemented by the axios-backed repository below -
 * hooks depend on this abstraction, never on axios directly (docs/conventions/architecture.md).
 */
export interface CategoryRepository {
  list(page: number, pageSize: number, filters: CategoryListFilters): Promise<PageResponse<Category>>;
  getById(categoryId: string): Promise<Category>;
  create(input: CreateCategoryInput): Promise<Category>;
  update(categoryId: string, input: UpdateCategoryInput): Promise<Category>;
}

export const categoryApiRepository: CategoryRepository = {
  async list(page, pageSize, filters) {
    const response = await apiClient.get<PageResponse<Category>>(CATEGORIES_PATH, {
      params: { page, pageSize, ...filters },
    });
    return response.data;
  },
  async getById(categoryId) {
    const response = await apiClient.get<Category>(`${CATEGORIES_PATH}/${categoryId}`);
    return response.data;
  },
  async create(input) {
    const response = await apiClient.post<Category>(CATEGORIES_PATH, input);
    return response.data;
  },
  async update(categoryId, input) {
    const response = await apiClient.patch<Category>(`${CATEGORIES_PATH}/${categoryId}`, input);
    return response.data;
  },
};
