import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { z } from 'zod';
import { BrandMark } from '../../../shared/components/BrandMark';
import { FormField } from '../../../shared/components/FormField';
import { ThemeToggle } from '../../../shared/components/ThemeToggle';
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
    <div className="grid min-h-screen bg-background md:grid-cols-2">
      <div className="hidden flex-col justify-between bg-ink p-10 md:flex">
        <BrandMark on="ink" />
        <p className="max-w-sm text-3xl leading-tight font-extrabold tracking-tight text-on-ink">
          El stock de todos tus almacenes, al día.
        </p>
        <p className="text-sm text-on-ink-muted">
          Catálogo, compras, ventas y conteos en un solo lugar.
        </p>
      </div>
      <div className="relative flex items-center justify-center px-4 py-12">
        <div className="absolute top-4 right-4">
          <ThemeToggle on="surface" />
        </div>
        <div className="w-full max-w-sm">
          <div className="mb-8 md:hidden">
            <BrandMark on="surface" />
          </div>
          <h1 className="mb-1 text-2xl font-extrabold tracking-tight text-text">Iniciar sesión</h1>
          <p className="mb-8 text-sm text-text-muted">Usa el correo y la contraseña de tu cuenta.</p>
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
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
            <button
              type="submit"
              disabled={isSubmitting}
              className={`${PRIMARY_BUTTON_CLASS_NAME} py-2.5`}
            >
              Iniciar sesión
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
