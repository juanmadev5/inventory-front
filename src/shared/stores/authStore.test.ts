import { describe, expect, it, vi } from 'vitest';
import type { AuthRepository } from '../services/authRepository';
import { INVALID_ACCESS_TOKEN_ERROR_CODE, UNAUTHENTICATED_ERROR_CODE } from '../services/errors/AppError';
import type { AccessTokenResponse } from '../types/auth';
import { Role } from '../types/role';
import { createAuthStore } from './authStore';

const CREDENTIALS = { email: 'manager@example.com', password: 'secret' };

function buildAccessToken(claims: object): string {
  const payload = btoa(JSON.stringify(claims)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  return `header.${payload}.signature`;
}

function accessTokenResponse(accessToken: string): AccessTokenResponse {
  return { accessToken, tokenType: 'Bearer', expiresInSeconds: 900 };
}

const MANAGER_TOKEN = buildAccessToken({ email: CREDENTIALS.email, role: Role.Manager });

function buildFakeRepository(overrides: Partial<AuthRepository> = {}): AuthRepository {
  return {
    login: vi.fn().mockResolvedValue(accessTokenResponse(MANAGER_TOKEN)),
    refresh: vi.fn().mockResolvedValue(accessTokenResponse(MANAGER_TOKEN)),
    logout: vi.fn().mockResolvedValue(undefined),
    ...overrides,
  };
}

describe('authStore', () => {
  describe('given valid credentials', () => {
    describe('when logging in', () => {
      it('then the session holds the token, email and role from its claims', async () => {
        // Given
        const store = createAuthStore(buildFakeRepository());

        // When
        await store.getState().login(CREDENTIALS);

        // Then
        expect(store.getState()).toMatchObject({
          status: 'authenticated',
          accessToken: MANAGER_TOKEN,
          email: CREDENTIALS.email,
          roles: [Role.Manager],
        });
      });
    });
  });

  describe('given the server answers with a malformed access token', () => {
    describe('when logging in', () => {
      it('then it fails with an INVALID_ACCESS_TOKEN AppError and stays signed out', async () => {
        // Given
        const store = createAuthStore(
          buildFakeRepository({ login: vi.fn().mockResolvedValue(accessTokenResponse('not-a-jwt')) }),
        );

        // When
        const loginAttempt = store.getState().login(CREDENTIALS);

        // Then
        await expect(loginAttempt).rejects.toMatchObject({ code: INVALID_ACCESS_TOKEN_ERROR_CODE });
        expect(store.getState().status).toBe('unauthenticated');
      });
    });
  });

  describe('given several requests hit an expired access token at once', () => {
    describe('when each of them refreshes the session', () => {
      it('then only one refresh call reaches the server and all of them succeed', async () => {
        // Given
        const repository = buildFakeRepository();
        const store = createAuthStore(repository);

        // When
        const results = await Promise.all([
          store.getState().refreshSession(),
          store.getState().refreshSession(),
          store.getState().refreshSession(),
        ]);

        // Then
        expect(repository.refresh).toHaveBeenCalledTimes(1);
        expect(results).toEqual([true, true, true]);
        expect(store.getState().status).toBe('authenticated');
      });
    });
  });

  describe('given the session can no longer be refreshed', () => {
    describe('when refreshing it', () => {
      it('then it reports failure and signs out', async () => {
        // Given
        const repository = buildFakeRepository({
          refresh: vi.fn().mockRejectedValue({ code: UNAUTHENTICATED_ERROR_CODE }),
        });
        const store = createAuthStore(repository);
        await store.getState().login(CREDENTIALS);

        // When
        const refreshed = await store.getState().refreshSession();

        // Then
        expect(refreshed).toBe(false);
        expect(store.getState()).toMatchObject({ status: 'unauthenticated', accessToken: null, roles: [] });
      });
    });
  });

  describe('given the logout request fails', () => {
    describe('when logging out', () => {
      it('then it still signs out locally', async () => {
        // Given
        const repository = buildFakeRepository({
          logout: vi.fn().mockRejectedValue({ code: 'NETWORK_ERROR' }),
        });
        const store = createAuthStore(repository);
        await store.getState().login(CREDENTIALS);

        // When
        await store.getState().logout();

        // Then
        expect(store.getState()).toMatchObject({ status: 'unauthenticated', accessToken: null });
      });
    });
  });
});
