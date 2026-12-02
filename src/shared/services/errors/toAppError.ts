import { isAxiosError } from 'axios';
import { NETWORK_ERROR_CODE, UNKNOWN_ERROR_CODE, type AppError, type AppErrorFieldError } from './AppError';

const CORRELATION_ID_HEADER = 'x-correlation-id';
const GENERIC_ERROR_MESSAGE = 'Ha ocurrido un error inesperado.';

interface ProblemDetail {
  code?: string;
  detail?: string;
  errors?: AppErrorFieldError[];
}

/**
 * The one place a raw Axios error (or anything else that reaches the API client)
 * gets normalized into an AppError, parsing the backend's RFC 7807 ProblemDetail -
 * see docs/conventions/error-handling-and-logging.md.
 */
export function toAppError(error: unknown): AppError {
  if (!isAxiosError(error)) {
    return {
      code: UNKNOWN_ERROR_CODE,
      message: error instanceof Error ? error.message : GENERIC_ERROR_MESSAGE,
      status: 0,
    };
  }

  const correlationId = error.response?.headers?.[CORRELATION_ID_HEADER] as string | undefined;

  if (!error.response) {
    return {
      code: NETWORK_ERROR_CODE,
      message: 'No se pudo contactar al servidor. Verifica tu conexión.',
      status: 0,
      correlationId,
    };
  }

  const problemDetail = error.response.data as ProblemDetail | undefined;

  return {
    code: problemDetail?.code ?? UNKNOWN_ERROR_CODE,
    message: problemDetail?.detail ?? GENERIC_ERROR_MESSAGE,
    status: error.response.status,
    correlationId,
    fieldErrors: problemDetail?.errors,
  };
}
