import axios, { type AxiosInstance, type InternalAxiosRequestConfig } from 'axios';
import { API_BASE_URL } from '../config/env';
import { useAuthStore } from '../stores/authStore';
import { logger } from '../utils/logger';
import { UNAUTHENTICATED_ERROR_CODE } from './errors/AppError';
import { toAppError } from './errors/toAppError';

const CORRELATION_ID_HEADER = 'X-Correlation-Id';

/**
 * Reused for an immediate retry of the same logical operation, per
 * docs/conventions/error-handling-and-logging.md's correlation-id contract.
 */
let lastKnownCorrelationId: string | undefined;

/** Requests already replayed after a refresh - a second 401 for one of them is final. */
const requestsRetriedAfterRefresh = new WeakSet<InternalAxiosRequestConfig>();

export const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
});

apiClient.interceptors.request.use((config) => {
  const { accessToken } = useAuthStore.getState();
  if (accessToken) {
    config.headers.set('Authorization', `Bearer ${accessToken}`);
  }

  if (lastKnownCorrelationId) {
    config.headers.set(CORRELATION_ID_HEADER, lastKnownCorrelationId);
  }

  return config;
});

apiClient.interceptors.response.use(
  (response) => {
    const correlationId = response.headers[CORRELATION_ID_HEADER.toLowerCase()] as
      | string
      | undefined;
    if (correlationId) {
      lastKnownCorrelationId = correlationId;
    }
    return response;
  },
  async (error) => {
    const appError = toAppError(error);
    if (appError.correlationId) {
      lastKnownCorrelationId = appError.correlationId;
    }
    logger.debug('API request failed', appError);

    // An expired access token is refreshed once and the request replayed; if the refresh
    // fails too, the store is already signed out and AppLayout returns to the login page.
    const failedRequest = axios.isAxiosError(error) ? error.config : undefined;
    if (
      appError.code === UNAUTHENTICATED_ERROR_CODE &&
      failedRequest &&
      !requestsRetriedAfterRefresh.has(failedRequest)
    ) {
      requestsRetriedAfterRefresh.add(failedRequest);
      if (await useAuthStore.getState().refreshSession()) {
        return apiClient.request(failedRequest);
      }
    }

    return Promise.reject(appError);
  },
);
