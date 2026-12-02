import { useState } from 'react';
import { InlineMessage } from '../../../shared/components/InlineMessage';
import { ListState } from '../../../shared/components/ListState';
import { OptionSelect } from '../../../shared/components/OptionSelect';
import { PageHeader } from '../../../shared/components/PageHeader';
import { Pagination } from '../../../shared/components/Pagination';
import { RequireRole } from '../../../shared/components/RequireRole';
import {
  FILTER_CLASS_NAME,
  LINK_BUTTON_CLASS_NAME,
  PRIMARY_BUTTON_CLASS_NAME,
  SECONDARY_BUTTON_CLASS_NAME,
  TABLE_CELL_CLASS_NAME,
  TABLE_CLASS_NAME,
  TABLE_HEAD_CLASS_NAME,
  TABLE_ROW_CLASS_NAME,
  TABLE_WRAPPER_CLASS_NAME,
} from '../../../shared/styles/classNames';
import { Role } from '../../../shared/types/role';
import { toNameMap } from '../../../shared/utils/format';
import { toSelectOptions } from '../../../shared/utils/options';
import { useCategoryOptions } from '../../categories/hooks/useCategoryOptions';
import { useProductCsv } from '../hooks/useProductCsv';
import { useProductMutations } from '../hooks/useProductMutations';
import { useProducts } from '../hooks/useProducts';
import {
  UNIT_OF_MEASURE_LABELS,
  type ActiveFilter,
  type Product,
  type ProductImportResult,
} from '../types/product';
import { ProductCreateDialog, type ProductCreateFormValues } from './ProductCreateDialog';
import { ProductEditDialog, type ProductEditFormValues } from './ProductEditDialog';
import { ProductImportDialog } from './ProductImportDialog';
import { SkuLabel } from '../../../shared/components/SkuLabel';

export function ProductListPage() {
  const { data, isLoading, error, page, setPage, filters, setFilters, refetch } = useProducts();
  const categoryOptions = useCategoryOptions();
  const {
    createProduct,
    updateProduct,
    isSaving,
    error: mutationError,
    clearError,
  } = useProductMutations();
  const {
    importProducts,
    isImporting: isImportRunning,
    importError,
    clearImportError,
    exportProducts,
    isExporting,
    exportError,
  } = useProductCsv();
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isCreatingNew, setIsCreatingNew] = useState(false);
  const [isImporting, setIsImporting] = useState(false);
  const [importResult, setImportResult] = useState<ProductImportResult | null>(null);

  async function handleImport(file: File) {
    const result = await importProducts(file);
    if (result.succeeded) {
      setImportResult(result.value);
      refetch();
    }
  }

  function closeImportDialog() {
    clearImportError();
    setImportResult(null);
    setIsImporting(false);
  }

  const categoryNameById = toNameMap(categoryOptions, (category) => category.name);
  const activeFilter: ActiveFilter = filters.active ?? 'true';

  function closeDialogs() {
    clearError();
    setIsCreatingNew(false);
    setEditingProduct(null);
  }

  async function handleCreate(values: ProductCreateFormValues) {
    const result = await createProduct(values);
    if (result.succeeded) {
      closeDialogs();
      refetch();
    }
  }

  async function handleUpdate(values: ProductEditFormValues) {
    if (!editingProduct) {
      return;
    }
    const result = await updateProduct(editingProduct.id, values);
    if (result.succeeded) {
      closeDialogs();
      refetch();
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <PageHeader
        title="Productos"
        actions={
          <>
            <button
              type="button"
              onClick={() => void exportProducts(filters)}
              disabled={isExporting}
              className={SECONDARY_BUTTON_CLASS_NAME}
            >
              Exportar CSV
            </button>
            <RequireRole role={Role.Manager}>
              <button
                type="button"
                onClick={() => setIsImporting(true)}
                className={SECONDARY_BUTTON_CLASS_NAME}
              >
                Importar CSV
              </button>
              <button
                type="button"
                onClick={() => setIsCreatingNew(true)}
                className={PRIMARY_BUTTON_CLASS_NAME}
              >
                Nuevo producto
              </button>
            </RequireRole>
          </>
        }
      />

      {exportError && <InlineMessage message={exportError.message} tone="danger" />}

      <div className="flex flex-wrap gap-2">
        <input
          type="search"
          aria-label="Buscar producto por SKU"
          placeholder="Buscar por SKU exacto..."
          value={filters.sku ?? ''}
          onChange={(event) => setFilters({ ...filters, sku: event.target.value || undefined })}
          className={FILTER_CLASS_NAME}
        />
        <OptionSelect
          aria-label="Filtrar por categoría"
          placeholder="Todas las categorías"
          options={toSelectOptions(categoryOptions, (category) => category.name)}
          value={filters.categoryId ?? ''}
          onChange={(event) =>
            setFilters({ ...filters, categoryId: event.target.value || undefined })
          }
          className={FILTER_CLASS_NAME}
        />
        <select
          aria-label="Filtrar por estado"
          value={activeFilter}
          onChange={(event) =>
            setFilters({ ...filters, active: event.target.value as ActiveFilter })
          }
          className={FILTER_CLASS_NAME}
        >
          <option value="true">Activos</option>
          <option value="false">Inactivos</option>
          <option value="any">Todos</option>
        </select>
      </div>

      <ListState
        isLoading={isLoading}
        error={error}
        isEmpty={data?.items.length === 0}
        loadingMessage="Cargando productos..."
        emptyMessage="No hay productos todavía."
      >
        {data && (
          <div className={TABLE_WRAPPER_CLASS_NAME}>
            <table className={TABLE_CLASS_NAME}>
              <thead className={TABLE_HEAD_CLASS_NAME}>
                <tr>
                  <th className={TABLE_CELL_CLASS_NAME}>SKU</th>
                  <th className={TABLE_CELL_CLASS_NAME}>Nombre</th>
                  <th className={TABLE_CELL_CLASS_NAME}>Categoría</th>
                  <th className={TABLE_CELL_CLASS_NAME}>Unidad</th>
                  <th className={TABLE_CELL_CLASS_NAME}>Estado</th>
                  <th className={TABLE_CELL_CLASS_NAME} />
                </tr>
              </thead>
              <tbody>
                {data.items.map((product) => (
                  <tr key={product.id} className={TABLE_ROW_CLASS_NAME}>
                    <td className={TABLE_CELL_CLASS_NAME}>
                      <SkuLabel sku={product.sku} />
                    </td>
                    <td className={`${TABLE_CELL_CLASS_NAME} text-text`}>{product.name}</td>
                    <td className={`${TABLE_CELL_CLASS_NAME} text-text-muted`}>
                      {categoryNameById.get(product.categoryId) ?? product.categoryId}
                    </td>
                    <td className={`${TABLE_CELL_CLASS_NAME} text-text-muted`}>
                      {UNIT_OF_MEASURE_LABELS[product.unitOfMeasure]}
                    </td>
                    <td className={TABLE_CELL_CLASS_NAME}>
                      <span className={product.active ? 'text-success' : 'text-text-muted'}>
                        {product.active ? 'Activo' : 'Inactivo'}
                      </span>
                    </td>
                    <td className={`${TABLE_CELL_CLASS_NAME} text-right`}>
                      <RequireRole role={Role.Manager}>
                        <button
                          type="button"
                          onClick={() => setEditingProduct(product)}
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

      {isCreatingNew && (
        <ProductCreateDialog
          categoryOptions={categoryOptions}
          onSubmit={handleCreate}
          onClose={closeDialogs}
          isSaving={isSaving}
          submitError={mutationError?.message ?? null}
        />
      )}

      {isImporting && (
        <ProductImportDialog
          result={importResult}
          onImport={handleImport}
          onClose={closeImportDialog}
          isImporting={isImportRunning}
          submitError={importError?.message ?? null}
        />
      )}

      {editingProduct && (
        <ProductEditDialog
          product={editingProduct}
          categoryOptions={categoryOptions}
          onSubmit={handleUpdate}
          onClose={closeDialogs}
          isSaving={isSaving}
          submitError={mutationError?.message ?? null}
        />
      )}
    </div>
  );
}
