import { usePaginatedResource } from '../../../shared/hooks/usePaginatedResource';
import { categoryApiRepository, type CategoryRepository } from '../services/categoryRepository';
import type { Category, CategoryListFilters } from '../types/category';

export function useCategories(repository: CategoryRepository = categoryApiRepository) {
  return usePaginatedResource<Category, CategoryListFilters>(repository.list, {});
}
