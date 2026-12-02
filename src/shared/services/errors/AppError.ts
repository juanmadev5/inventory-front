export interface AppErrorFieldError {
  field: string;
  message: string;
}

/**
 * The one shape feature code ever sees for a failed request - never a raw
 * AxiosError/Response, per docs/conventions/error-handling-and-logging.md.
 */
export interface AppError {
  code: string;
  message: string;
  status: number;
  correlationId?: string;
  fieldErrors?: AppErrorFieldError[];
}

export const UNKNOWN_ERROR_CODE = 'UNKNOWN_ERROR';
export const NETWORK_ERROR_CODE = 'NETWORK_ERROR';
export const UNAUTHENTICATED_ERROR_CODE = 'UNAUTHENTICATED';
export const INVALID_ACCESS_TOKEN_ERROR_CODE = 'INVALID_ACCESS_TOKEN';
