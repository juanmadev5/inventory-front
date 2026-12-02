import { useAuthStore } from '../stores/authStore';
import { hasAtLeastRole, type Role } from '../types/role';

export function useAuth() {
  const status = useAuthStore((state) => state.status);
  const email = useAuthStore((state) => state.email);
  const roles = useAuthStore((state) => state.roles);
  const login = useAuthStore((state) => state.login);
  const logout = useAuthStore((state) => state.logout);

  return {
    status,
    email,
    roles,
    isAuthenticated: status === 'authenticated',
    hasRole: (requiredRole: Role) => hasAtLeastRole(roles, requiredRole),
    login,
    logout,
  };
}
