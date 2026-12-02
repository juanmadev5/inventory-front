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
import { useCustomerMutations } from '../hooks/useCustomerMutations';
import { useCustomers } from '../hooks/useCustomers';
import type { Customer } from '../types/customer';

export function CustomerListPage() {
  const { data, isLoading, error, page, setPage, filters, setFilters, refetch } = useCustomers();
  const { createCustomer, updateCustomer, isSaving, error: mutationError, clearError } =
    useCustomerMutations();
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);
  const [isCreatingNew, setIsCreatingNew] = useState(false);

  function closeDialog() {
    clearError();
    setIsCreatingNew(false);
    setEditingCustomer(null);
  }

  async function handleSubmit(input: ContactInput) {
    const result = editingCustomer
      ? await updateCustomer(editingCustomer.id, input)
      : await createCustomer(input);
    if (result.succeeded) {
      closeDialog();
      refetch();
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <PageHeader
        title="Clientes"
        actions={
          <RequireRole role={Role.Manager}>
            <button
              type="button"
              onClick={() => setIsCreatingNew(true)}
              className={PRIMARY_BUTTON_CLASS_NAME}
            >
              Nuevo cliente
            </button>
          </RequireRole>
        }
      />

      <input
        type="search"
        aria-label="Buscar cliente por nombre"
        placeholder="Buscar por nombre..."
        value={filters.name ?? ''}
        onChange={(event) => setFilters({ name: event.target.value || undefined })}
        className={FILTER_CLASS_NAME}
      />

      <ListState
        isLoading={isLoading}
        error={error}
        isEmpty={data?.items.length === 0}
        loadingMessage="Cargando clientes..."
        emptyMessage="No hay clientes todavía."
      >
        {data && <ContactTable contacts={data.items} onEdit={setEditingCustomer} />}
      </ListState>

      {data && <Pagination page={page} totalPages={data.totalPages} onPageChange={setPage} />}

      {(isCreatingNew || editingCustomer) && (
        <ContactFormDialog
          title={editingCustomer ? 'Editar cliente' : 'Nuevo cliente'}
          contact={editingCustomer}
          onSubmit={handleSubmit}
          onClose={closeDialog}
          isSaving={isSaving}
          submitError={mutationError?.message ?? null}
        />
      )}
    </div>
  );
}
