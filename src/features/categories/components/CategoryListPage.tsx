import { useState } from 'react';
import { ListState } from '../../../shared/components/ListState';
import { PageHeader } from '../../../shared/components/PageHeader';
import { Pagination } from '../../../shared/components/Pagination';
import { RequireRole } from '../../../shared/components/RequireRole';
import {
  FILTER_CLASS_NAME,
  LINK_BUTTON_CLASS_NAME,
  PRIMARY_BUTTON_CLASS_NAME,
  TABLE_CELL_CLASS_NAME,
  TABLE_CLASS_NAME,
  TABLE_HEAD_CLASS_NAME,
  TABLE_ROW_CLASS_NAME,
  TABLE_WRAPPER_CLASS_NAME,
} from '../../../shared/styles/classNames';
import { Role } from '../../../shared/types/role';
import { formatOptional, toNameMap } from '../../../shared/utils/format';
import { useCategories } from '../hooks/useCategories';
import { useCategoryMutations } from '../hooks/useCategoryMutations';
import { useCategoryOptions } from '../hooks/useCategoryOptions';
import type { Category } from '../types/category';
import { CategoryFormDialog, type CategoryFormValues } from './CategoryFormDialog';

export function CategoryListPage() {
  const { data, isLoading, error, page, setPage, filters, setFilters, refetch } = useCategories();
  const categoryOptions = useCategoryOptions();
  const {
    createCategory,
    updateCategory,
    isSaving,
    error: mutationError,
    clearError,
  } = useCategoryMutations();
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [isCreatingNew, setIsCreatingNew] = useState(false);

  const categoryNameById = toNameMap(categoryOptions, (category) => category.name);

  function closeDialog() {
    clearError();
    setIsCreatingNew(false);
    setEditingCategory(null);
  }

  async function handleSubmit(values: CategoryFormValues) {
    const result = editingCategory
      ? await updateCategory(editingCategory.id, values)
      : await createCategory(values);
    if (result.succeeded) {
      closeDialog();
      refetch();
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <PageHeader
        title="Categorías"
        actions={
          <RequireRole role={Role.Manager}>
            <button
              type="button"
              onClick={() => setIsCreatingNew(true)}
              className={PRIMARY_BUTTON_CLASS_NAME}
            >
              Nueva categoría
            </button>
          </RequireRole>
        }
      />

      <input
        type="search"
        aria-label="Buscar categoría por nombre"
        placeholder="Buscar por nombre..."
        value={filters.name ?? ''}
        onChange={(event) => setFilters({ ...filters, name: event.target.value || undefined })}
        className={FILTER_CLASS_NAME}
      />

      <ListState
        isLoading={isLoading}
        error={error}
        isEmpty={data?.items.length === 0}
        loadingMessage="Cargando categorías..."
        emptyMessage="No hay categorías todavía."
      >
        {data && (
          <div className={TABLE_WRAPPER_CLASS_NAME}>
            <table className={TABLE_CLASS_NAME}>
              <thead className={TABLE_HEAD_CLASS_NAME}>
                <tr>
                  <th className={TABLE_CELL_CLASS_NAME}>Nombre</th>
                  <th className={TABLE_CELL_CLASS_NAME}>Categoría padre</th>
                  <th className={TABLE_CELL_CLASS_NAME} />
                </tr>
              </thead>
              <tbody>
                {data.items.map((category) => (
                  <tr key={category.id} className={TABLE_ROW_CLASS_NAME}>
                    <td className={`${TABLE_CELL_CLASS_NAME} text-text`}>{category.name}</td>
                    <td className={`${TABLE_CELL_CLASS_NAME} text-text-muted`}>
                      {formatOptional(
                        category.parentCategoryId &&
                          (categoryNameById.get(category.parentCategoryId) ??
                            category.parentCategoryId),
                      )}
                    </td>
                    <td className={`${TABLE_CELL_CLASS_NAME} text-right`}>
                      <RequireRole role={Role.Manager}>
                        <button
                          type="button"
                          onClick={() => setEditingCategory(category)}
                          className={LINK_BUTTON_CLASS_NAME}
                        >
                          Editar
                        </button>
                      </RequireRole>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </ListState>

      {data && <Pagination page={page} totalPages={data.totalPages} onPageChange={setPage} />}

      {(isCreatingNew || editingCategory) && (
        <CategoryFormDialog
          category={editingCategory}
          categoryOptions={categoryOptions}
          onSubmit={handleSubmit}
          onClose={closeDialog}
          isSaving={isSaving}
          submitError={mutationError?.message ?? null}
        />
      )}
    </div>
  );
}
