import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { z } from 'zod';
import { FormField } from '../../../shared/components/FormField';
import { InlineMessage } from '../../../shared/components/InlineMessage';
import { ROUTES } from '../../../shared/config/routes';
import { useAuth } from '../../../shared/hooks/useAuth';
import {
  UNAUTHENTICATED_ERROR_CODE,
  type AppError,
} from '../../../shared/services/errors/AppError';
import { INPUT_CLASS_NAME, PRIMARY_BUTTON_CLASS_NAME } from '../../../shared/styles/classNames';

const loginSchema = z.object({
  email: z.email('Ingresa un correo válido.'),
  password: z.string().min(1, 'Ingresa tu contraseña.'),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [submitError, setSubmitError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({ resolver: zodResolver(loginSchema) });

  async function onSubmit(values: LoginFormValues) {
    setSubmitError(null);
    try {
      await login(values);
      await navigate(ROUTES.dashboard);
    } catch (caughtError) {
      const appError = caughtError as AppError;
      setSubmitError(
        appError.code === UNAUTHENTICATED_ERROR_CODE
          ? 'Correo o contraseña incorrectos.'
          : appError.message,
      );
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-sm rounded-lg border border-border bg-surface p-6 shadow-sm">
        <h1 className="mb-1 text-xl font-semibold text-text">Inventario</h1>
        <p className="mb-6 text-sm text-text-muted">Ingresa tus credenciales para continuar.</p>
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <FormField label="Correo" htmlFor="email" error={errors.email?.message}>
            <input
              id="email"
              type="email"
              autoComplete="email"
              {...register('email')}
              className={INPUT_CLASS_NAME}
            />
          </FormField>
          <FormField label="Contraseña" htmlFor="password" error={errors.password?.message}>
            <input
              id="password"
              type="password"
              autoComplete="current-password"
              {...register('password')}
              className={INPUT_CLASS_NAME}
            />
          </FormField>
          {submitError && <InlineMessage message={submitError} tone="danger" />}
          <button type="submit" disabled={isSubmitting} className={PRIMARY_BUTTON_CLASS_NAME}>
            Iniciar sesión
          </button>
        </form>
      </div>
    </div>
  );
}
