import axios from 'axios';
import { API_BASE_URL } from '../config/env';
import type { AccessTokenResponse, LoginCredentials } from '../types/auth';
import { toAppError } from './errors/toAppError';

const LOGIN_PATH = '/api/v1/auth/login';
const REFRESH_PATH = '/api/v1/auth/refresh';
const LOGOUT_PATH = '/api/v1/auth/logout';

export interface AuthRepository {
  login(credentials: LoginCredentials): Promise<AccessTokenResponse>;
  refresh(): Promise<AccessTokenResponse>;
  logout(): Promise<void>;
}

/**
 * Its own axios instance, never apiClient: apiClient's interceptors read the access token
 * this repository obtains and call `refresh` on a 401, so routing these calls through it
 * would be circular. `withCredentials` lets the browser send and store the HttpOnly
 * refresh token cookie cross-origin - see docs/auth.md.
 */
const authHttpClient = axios.create({ baseURL: API_BASE_URL, withCredentials: true });

async function postForAppError<TResponse>(path: string, body?: unknown): Promise<TResponse> {
  try {
    const response = await authHttpClient.post<TResponse>(path, body);
    return response.data;
  } catch (error) {
    throw toAppError(error);
  }
}

export const authApiRepository: AuthRepository = {
  login: (credentials) => postForAppError<AccessTokenResponse>(LOGIN_PATH, credentials),
  refresh: () => postForAppError<AccessTokenResponse>(REFRESH_PATH),
  logout: () => postForAppError<void>(LOGOUT_PATH),
};
