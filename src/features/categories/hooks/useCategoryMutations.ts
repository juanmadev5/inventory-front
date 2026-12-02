import { useAsyncAction } from '../../../shared/hooks/useAsyncAction';
import { categoryApiRepository, type CategoryRepository } from '../services/categoryRepository';
import type { CreateCategoryInput, UpdateCategoryInput } from '../types/category';

export function useCategoryMutations(repository: CategoryRepository = categoryApiRepository) {
  const { run, isRunning, error, clearError } = useAsyncAction();

  return {
    createCategory: (input: CreateCategoryInput) => run(() => repository.create(input)),
    updateCategory: (categoryId: string, input: UpdateCategoryInput) =>
      run(() => repository.update(categoryId, input)),
    isSaving: isRunning,
    error,
    clearError,
  };
}
