import type { ReactNode } from 'react';
import { useAuth } from '../hooks/useAuth';
import type { Role } from '../types/role';

interface RequireRoleProps {
  role: Role;
  children: ReactNode;
  fallback?: ReactNode;
}

/**
 * Client-side UX only - hides/disables write actions a lower role can't perform.
 * The API's own @PreAuthorize is the real enforcement; this never substitutes for it.
 */
export function RequireRole({ role, children, fallback = null }: RequireRoleProps) {
  const { hasRole } = useAuth();
  return hasRole(role) ? <>{children}</> : <>{fallback}</>;
}
