import { useState } from 'react';
import { ConfirmDialog } from '../../../shared/components/ConfirmDialog';
import { ListState } from '../../../shared/components/ListState';
import { OneTimeSecretDialog } from '../../../shared/components/OneTimeSecretDialog';
import { PageHeader } from '../../../shared/components/PageHeader';
import { Pagination } from '../../../shared/components/Pagination';
import { StatusBadge } from '../../../shared/components/StatusBadge';
import { useAuth } from '../../../shared/hooks/useAuth';
import {
  LINK_BUTTON_CLASS_NAME,
  PRIMARY_BUTTON_CLASS_NAME,
  TABLE_CELL_CLASS_NAME,
  TABLE_CLASS_NAME,
  TABLE_HEAD_CLASS_NAME,
  TABLE_ROW_CLASS_NAME,
  TABLE_WRAPPER_CLASS_NAME,
} from '../../../shared/styles/classNames';
import { formatDateTime } from '../../../shared/utils/format';
import { useUserMutations } from '../hooks/useUserMutations';
import { useUsers } from '../hooks/useUsers';
import { ROLE_LABELS, type CreateUserInput, type CreatedUser, type User } from '../types/user';
import { UserFormDialog } from './UserFormDialog';

type PendingAction =
  | { kind: 'create' }
  | { kind: 'changeRole'; user: User }
  | { kind: 'toggleActive'; user: User };

/** ADMIN only, including reading the roster - the API's 11-user-management spec. */
export function UserListPage() {
  const { email: currentUserEmail } = useAuth();
  const { data, isLoading, error, page, setPage, refetch } = useUsers();
  const {
    createUser,
    changeRole,
    deactivateUser,
    reactivateUser,
    isSaving,
    error: mutationError,
    clearError,
  } = useUserMutations();
  const [pendingAction, setPendingAction] = useState<PendingAction | null>(null);
  const [createdUser, setCreatedUser] = useState<CreatedUser | null>(null);
  const submitError = mutationError?.message ?? null;

  function closeDialog() {
    clearError();
    setPendingAction(null);
  }

  async function handleFormSubmit(input: CreateUserInput) {
    if (pendingAction?.kind === 'changeRole') {
      const result = await changeRole(pendingAction.user.id, input.role);
      if (result.succeeded) {
        closeDialog();
        refetch();
      }
      return;
    }

    const result = await createUser(input);
    if (result.succeeded) {
      closeDialog();
      setCreatedUser(result.value);
      refetch();
    }
  }

  async function handleToggleActive(user: User) {
    const result = user.active ? await deactivateUser(user.id) : await reactivateUser(user.id);
    if (result.succeeded) {
      closeDialog();
      refetch();
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <PageHeader
        title="Usuarios"
        actions={
          <button
            type="button"
            onClick={() => setPendingAction({ kind: 'create' })}
            className={PRIMARY_BUTTON_CLASS_NAME}
          >
            Nuevo usuario
          </button>
        }
      />

      <ListState
        isLoading={isLoading}
        error={error}
        isEmpty={data?.items.length === 0}
        loadingMessage="Cargando usuarios..."
        emptyMessage="No hay usuarios."
      >
        {data && (
          <div className={TABLE_WRAPPER_CLASS_NAME}>
            <table className={TABLE_CLASS_NAME}>
              <thead className={TABLE_HEAD_CLASS_NAME}>
                <tr>
                  <th className={TABLE_CELL_CLASS_NAME}>Correo</th>
                  <th className={TABLE_CELL_CLASS_NAME}>Rol</th>
                  <th className={TABLE_CELL_CLASS_NAME}>Estado</th>
                  <th className={TABLE_CELL_CLASS_NAME}>Creado</th>
                  <th className={TABLE_CELL_CLASS_NAME} />
                </tr>
              </thead>
              <tbody>
                {data.items.map((user) => {
                  const isCurrentUser = user.email === currentUserEmail;
                  return (
                    <tr key={user.id} className={TABLE_ROW_CLASS_NAME}>
                      <td className={`${TABLE_CELL_CLASS_NAME} text-text`}>
                        {user.email}
                        {isCurrentUser && <span className="ml-2 text-text-muted">(tú)</span>}
                      </td>
                      <td className={`${TABLE_CELL_CLASS_NAME} text-text`}>
                        {ROLE_LABELS[user.role]}
                      </td>
                      <td className={TABLE_CELL_CLASS_NAME}>
                        <StatusBadge
                          label={user.active ? 'Activo' : 'Desactivado'}
                          tone={user.active ? 'success' : 'neutral'}
                        />
                      </td>
                      <td className={`${TABLE_CELL_CLASS_NAME} text-text-muted`}>
                        {formatDateTime(user.createdAt)}
                      </td>
                      <td className={`${TABLE_CELL_CLASS_NAME} text-right`}>
                        {!isCurrentUser && (
                          <span className="flex justify-end gap-3">
                            <button
                              type="button"
                              onClick={() => setPendingAction({ kind: 'changeRole', user })}
                              className={LINK_BUTTON_CLASS_NAME}
                            >
                              Cambiar rol
                            </button>
                            <button
                              type="button"
                              onClick={() => setPendingAction({ kind: 'toggleActive', user })}
                              className={LINK_BUTTON_CLASS_NAME}
                            >
                              {user.active ? 'Desactivar' : 'Reactivar'}
                            </button>
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </ListState>

      {data && <Pagination page={page} totalPages={data.totalPages} onPageChange={setPage} />}

      {(pendingAction?.kind === 'create' || pendingAction?.kind === 'changeRole') && (
        <UserFormDialog
          user={pendingAction.kind === 'changeRole' ? pendingAction.user : null}
          onSubmit={handleFormSubmit}
          onClose={closeDialog}
          isSaving={isSaving}
          submitError={submitError}
        />
      )}

      {pendingAction?.kind === 'toggleActive' && (
        <ConfirmDialog
          title={pendingAction.user.active ? 'Desactivar usuario' : 'Reactivar usuario'}
          message={
            pendingAction.user.active
              ? `${pendingAction.user.email} ya no podrá iniciar sesión. Su historial de auditoría se conserva.`
              : `${pendingAction.user.email} podrá volver a iniciar sesión con su contraseña actual.`
          }
          confirmLabel={pendingAction.user.active ? 'Desactivar' : 'Reactivar'}
          onConfirm={() => handleToggleActive(pendingAction.user)}
          onClose={closeDialog}
          isSubmitting={isSaving}
          submitError={submitError}
        />
      )}

      {createdUser && (
        <OneTimeSecretDialog
          title="Usuario creado"
          description={`Contraseña temporal de ${createdUser.user.email}. Compártela por un canal seguro y pídele que la cambie cuanto antes.`}
          secret={createdUser.temporaryPassword}
          onClose={() => setCreatedUser(null)}
        />
      )}
    </div>
  );
}
