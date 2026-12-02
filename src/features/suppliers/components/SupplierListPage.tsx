import { useState } from 'react';
import { ContactFormDialog } from '../../../shared/components/ContactFormDialog';
import { ContactTable } from '../../../shared/components/ContactTable';
import { ListState } from '../../../shared/components/ListState';
import { PageHeader } from '../../../shared/components/PageHeader';
import { Pagination } from '../../../shared/components/Pagination';
import { RequireRole } from '../../../shared/components/RequireRole';
import { FILTER_CLASS_NAME, PRIMARY_BUTTON_CLASS_NAME } from '../../../shared/styles/classNames';
import type { ContactInput } from '../../../shared/types/contact';
import { Role } from '../../../shared/types/role';
import { useSupplierMutations } from '../hooks/useSupplierMutations';
import { useSuppliers } from '../hooks/useSuppliers';
import type { Supplier } from '../types/supplier';

export function SupplierListPage() {
  const { data, isLoading, error, page, setPage, filters, setFilters, refetch } = useSuppliers();
  const { createSupplier, updateSupplier, isSaving, error: mutationError, clearError } =
    useSupplierMutations();
  const [editingSupplier, setEditingSupplier] = useState<Supplier | null>(null);
  const [isCreatingNew, setIsCreatingNew] = useState(false);

  function closeDialog() {
    clearError();
    setIsCreatingNew(false);
    setEditingSupplier(null);
  }

  async function handleSubmit(input: ContactInput) {
    const result = editingSupplier
      ? await updateSupplier(editingSupplier.id, input)
      : await createSupplier(input);
    if (result.succeeded) {
      closeDialog();
      refetch();
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <PageHeader
        title="Proveedores"
        actions={
          <RequireRole role={Role.Manager}>
            <button
              type="button"
              onClick={() => setIsCreatingNew(true)}
              className={PRIMARY_BUTTON_CLASS_NAME}
            >
              Nuevo proveedor
            </button>
          </RequireRole>
        }
      />

      <input
        type="search"
        aria-label="Buscar proveedor por nombre"
        placeholder="Buscar por nombre..."
        value={filters.name ?? ''}
        onChange={(event) => setFilters({ name: event.target.value || undefined })}
        className={FILTER_CLASS_NAME}
      />

      <ListState
        isLoading={isLoading}
        error={error}
        isEmpty={data?.items.length === 0}
        loadingMessage="Cargando proveedores..."
        emptyMessage="No hay proveedores todavía."
      >
        {data && <ContactTable contacts={data.items} onEdit={setEditingSupplier} />}
      </ListState>

      {data && <Pagination page={page} totalPages={data.totalPages} onPageChange={setPage} />}

      {(isCreatingNew || editingSupplier) && (
        <ContactFormDialog
          title={editingSupplier ? 'Editar proveedor' : 'Nuevo proveedor'}
          contact={editingSupplier}
          onSubmit={handleSubmit}
          onClose={closeDialog}
          isSaving={isSaving}
          submitError={mutationError?.message ?? null}
        />
      )}
    </div>
  );
}
