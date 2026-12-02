import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Dialog } from '../../../shared/components/Dialog';
import { DialogActions } from '../../../shared/components/DialogActions';
import { FormField } from '../../../shared/components/FormField';
import { OptionSelect } from '../../../shared/components/OptionSelect';
import { INPUT_CLASS_NAME } from '../../../shared/styles/classNames';
import { Role } from '../../../shared/types/role';
import { labelsToSelectOptions } from '../../../shared/utils/options';
import { ROLE_LABELS, type CreateUserInput, type User } from '../types/user';

const roleSchema = z.enum([Role.Staff, Role.Manager, Role.Admin], {
  error: 'Selecciona un rol.',
});

const createUserSchema = z.object({
  email: z.email('Ingresa un correo válido.'),
  role: roleSchema,
});

type UserFormValues = z.infer<typeof createUserSchema>;

interface UserFormDialogProps {
  /** Editing an existing user only changes the role - the email is fixed. */
  user: User | null;
  onSubmit: (input: CreateUserInput) => Promise<void>;
  onClose: () => void;
  isSaving: boolean;
  submitError: string | null;
}

export function UserFormDialog({ user, onSubmit, onClose, isSaving, submitError }: UserFormDialogProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<UserFormValues>({
    resolver: zodResolver(createUserSchema),
    defaultValues: { email: user?.email ?? '', role: user?.role ?? Role.Staff },
  });

  return (
    <Dialog title={user ? 'Cambiar rol' : 'Nuevo usuario'}>
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <FormField label="Correo" htmlFor="user-email" error={errors.email?.message}>
          <input
            id="user-email"
            type="email"
            readOnly={user !== null}
            {...register('email')}
            className={INPUT_CLASS_NAME}
          />
        </FormField>
        <FormField label="Rol" htmlFor="user-role" error={errors.role?.message}>
          <OptionSelect
            id="user-role"
            placeholder="Selecciona un rol"
            options={labelsToSelectOptions(ROLE_LABELS)}
            {...register('role')}
          />
        </FormField>
        {!user && (
          <p className="text-sm text-text-muted">
            Se generará una contraseña temporal que verás una sola vez.
          </p>
        )}
        <DialogActions
          onCancel={onClose}
          isSubmitting={isSaving}
          submitError={submitError}
          submitLabel={user ? 'Guardar' : 'Crear usuario'}
        />
      </form>
    </Dialog>
  );
}
