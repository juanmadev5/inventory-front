import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { INPUT_CLASS_NAME } from '../styles/classNames';
import type { Contact, ContactInput } from '../types/contact';
import { blankToNull, optionalEmailSchema, optionalTextSchema } from '../utils/validation';
import { Dialog } from './Dialog';
import { DialogActions } from './DialogActions';
import { FormField } from './FormField';

const NAME_MAX_LENGTH = 200;

const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'El nombre es obligatorio.')
    .max(NAME_MAX_LENGTH, `Máximo ${NAME_MAX_LENGTH} caracteres.`),
  email: optionalEmailSchema,
  phone: optionalTextSchema,
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

interface ContactFormDialogProps {
  title: string;
  contact: Contact | null;
  onSubmit: (input: ContactInput) => Promise<void>;
  onClose: () => void;
  isSaving: boolean;
  submitError: string | null;
}

/** The name/email/phone form shared by suppliers and customers. */
export function ContactFormDialog({
  title,
  contact,
  onSubmit,
  onClose,
  isSaving,
  submitError,
}: ContactFormDialogProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: contact?.name ?? '',
      email: contact?.email ?? '',
      phone: contact?.phone ?? '',
    },
  });

  return (
    <Dialog title={title}>
      <form
        onSubmit={handleSubmit((values) =>
          onSubmit({
            name: values.name,
            email: blankToNull(values.email),
            phone: blankToNull(values.phone),
          }),
        )}
        className="flex flex-col gap-4"
      >
        <FormField label="Nombre" htmlFor="contact-name" error={errors.name?.message}>
          <input id="contact-name" type="text" {...register('name')} className={INPUT_CLASS_NAME} />
        </FormField>
        <FormField label="Correo (opcional)" htmlFor="contact-email" error={errors.email?.message}>
          <input
            id="contact-email"
            type="email"
            {...register('email')}
            className={INPUT_CLASS_NAME}
          />
        </FormField>
        <FormField label="Teléfono (opcional)" htmlFor="contact-phone">
          <input id="contact-phone" type="tel" {...register('phone')} className={INPUT_CLASS_NAME} />
        </FormField>
        <DialogActions onCancel={onClose} isSubmitting={isSaving} submitError={submitError} />
      </form>
    </Dialog>
  );
}
