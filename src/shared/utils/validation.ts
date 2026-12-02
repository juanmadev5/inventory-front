import { z } from 'zod';

/** Zod building blocks reused by every form - inputs registered with `valueAsNumber`. */
export const positiveIntegerSchema = z
  .number({ error: 'Ingresa una cantidad.' })
  .int('Debe ser un número entero.')
  .min(1, 'Debe ser al menos 1.');

export const nonNegativeIntegerSchema = z
  .number({ error: 'Ingresa una cantidad.' })
  .int('Debe ser un número entero.')
  .min(0, 'No puede ser negativo.');

export const moneySchema = z
  .number({ error: 'Ingresa un monto.' })
  .min(0, 'No puede ser negativo.');

export function requiredSelectionSchema(message: string) {
  return z.string().min(1, message);
}

export const optionalTextSchema = z.string().optional();

export const optionalEmailSchema = z.union([z.literal(''), z.email('Ingresa un correo válido.')]);

/** Blank form text becomes `undefined`, so an optional field is omitted, not sent as "". */
export function blankToUndefined(value: string | undefined): string | undefined {
  return value?.trim() ? value.trim() : undefined;
}

/** For a PATCH, where omitting a field means "unchanged" - `null` actually clears it. */
export function blankToNull(value: string | undefined): string | null {
  return value?.trim() ? value.trim() : null;
}
