import { INVALID_ACCESS_TOKEN_ERROR_CODE, type AppError } from '../services/errors/AppError';

export interface AccessTokenClaims {
  email: string;
  role?: string;
}

const INVALID_ACCESS_TOKEN_ERROR: AppError = {
  code: INVALID_ACCESS_TOKEN_ERROR_CODE,
  message: 'El servidor devolvió una sesión no válida. Intenta iniciar sesión de nuevo.',
  status: 0,
};

/**
 * Decodes a JWT's payload without verifying its signature - safe here because the
 * token just arrived over TLS straight from this app's own backend (see docs/auth.md);
 * verification is the server's job on every subsequent request, never this client's.
 * The token is an API response, so a malformed one becomes an AppError, never a raw throw.
 */
export function decodeAccessTokenClaims(accessToken: string): AccessTokenClaims {
  try {
    const payload = accessToken.split('.')[1];
    const normalized = payload.replace(/-/g, '+').replace(/_/g, '/');
    const padded = normalized.padEnd(normalized.length + ((4 - (normalized.length % 4)) % 4), '=');
    const claims: unknown = JSON.parse(atob(padded));
    if (isAccessTokenClaims(claims)) {
      return claims;
    }
  } catch {
    // Falls through to the same AppError as a payload with the wrong shape.
  }
  throw INVALID_ACCESS_TOKEN_ERROR;
}

function isAccessTokenClaims(claims: unknown): claims is AccessTokenClaims {
  return (
    typeof claims === 'object' &&
    claims !== null &&
    'email' in claims &&
    typeof claims.email === 'string'
  );
}
