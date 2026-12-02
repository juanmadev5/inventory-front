import { redirect } from 'react-router-dom';
import { ROUTES } from '../config/routes';
import { useAuthStore } from '../stores/authStore';

async function hasSession(): Promise<boolean> {
  const { status, refreshSession } = useAuthStore.getState();
  return status === 'authenticated' || refreshSession();
}

/**
 * The route-level auth guard, per docs/conventions/architecture.md. After a reload the
 * in-memory access token is gone, so it first tries to restore the session from the
 * refresh token cookie.
 */
export async function requireAuthLoader() {
  if (!(await hasSession())) {
    throw redirect(ROUTES.login);
  }
  return null;
}

/** Skips the login screen when the refresh token cookie still holds a live session. */
export async function redirectIfAuthenticatedLoader() {
  if (await hasSession()) {
    throw redirect(ROUTES.dashboard);
  }
  return null;
}
