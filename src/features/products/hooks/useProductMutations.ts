import { useAsyncAction } from '../../../shared/hooks/useAsyncAction';
import { productApiRepository, type ProductRepository } from '../services/productRepository';
import type { CreateProductInput, UpdateProductInput } from '../types/product';

export function useProductMutations(repository: ProductRepository = productApiRepository) {
  const { run, isRunning, error, clearError } = useAsyncAction();

  return {
    createProduct: (input: CreateProductInput) => run(() => repository.create(input)),
    updateProduct: (productId: string, input: UpdateProductInput) =>
      run(() => repository.update(productId, input)),
    isSaving: isRunning,
    error,
    clearError,
  };
}
