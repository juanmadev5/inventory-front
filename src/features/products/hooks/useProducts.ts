import { usePaginatedResource } from '../../../shared/hooks/usePaginatedResource';
import { productApiRepository, type ProductRepository } from '../services/productRepository';
import type { Product, ProductListFilters } from '../types/product';

export function useProducts(repository: ProductRepository = productApiRepository) {
  return usePaginatedResource<Product, ProductListFilters>(repository.list, {});
}
