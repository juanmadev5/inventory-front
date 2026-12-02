import { create } from 'zustand';
import { authApiRepository, type AuthRepository } from '../services/authRepository';
import type { LoginCredentials } from '../types/auth';
import { parseRoles, type Role } from '../types/role';
import { decodeAccessTokenClaims } from '../utils/jwt';
import { logger } from '../utils/logger';

export type AuthStatus = 'unauthenticated' | 'authenticated';

interface AuthState {
  status: AuthStatus;
  accessToken: string | null;
  email: string | null;
  roles: Role[];
  login: (credentials: LoginCredentials) => Promise<void>;
  /** Resolves `true` once a fresh access token is in place, `false` if the session is over. */
  refreshSession: () => Promise<boolean>;
  logout: () => Promise<void>;
}

type SessionState = Pick<AuthState, 'status' | 'accessToken' | 'email' | 'roles'>;

const SIGNED_OUT: SessionState = { status: 'unauthenticated', accessToken: null, email: null, roles: [] };

/**
 * The access token lives only here, in memory - never persisted. The session survives a
 * reload through the HttpOnly refresh token cookie instead, see docs/auth.md.
 * Takes the repository as a parameter so tests can pass a fake one.
 */
export function createAuthStore(repository: AuthRepository) {
  return create<AuthState>((set) => {
    /** Every caller that hits a 401 at the same time shares one refresh call. */
    let refreshInFlight: Promise<boolean> | null = null;

    function startSession(accessToken: string) {
      const claims = decodeAccessTokenClaims(accessToken);
      set({
        status: 'authenticated',
        accessToken,
        email: claims.email,
        roles: parseRoles(claims.role ? [claims.role] : []),
      });
    }

    async function refreshOnce(): Promise<boolean> {
      try {
        const { accessToken } = await repository.refresh();
        startSession(accessToken);
        return true;
      } catch {
        set(SIGNED_OUT);
        return false;
      } finally {
        refreshInFlight = null;
      }
    }

    return {
      ...SIGNED_OUT,

      async login(credentials) {
        const { accessToken } = await repository.login(credentials);
        startSession(accessToken);
      },

      refreshSession() {
        refreshInFlight ??= refreshOnce();
        return refreshInFlight;
      },

      async logout() {
        try {
          await repository.logout();
        } catch (caughtError) {
          logger.warn('Logout request failed - signing out locally anyway', caughtError);
        }
        set(SIGNED_OUT);
      },
    };
  });
}

export const useAuthStore = createAuthStore(authApiRepository);
