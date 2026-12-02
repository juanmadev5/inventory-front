import { NavLink } from 'react-router-dom';
import { visibleNavGroups } from '../config/navigation';
import { ROUTES } from '../config/routes';
import { useAuth } from '../hooks/useAuth';
import { ROLE_LABELS, Role } from '../types/role';
import { BrandMark } from './BrandMark';
import { ThemeToggle } from './ThemeToggle';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

// Highest first: a user is introduced by the most senior role they hold.
const ROLE_DISPLAY_ORDER: Role[] = [Role.Admin, Role.Manager, Role.Staff];

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const { hasRole, email, roles, logout } = useAuth();
  const highestRole = ROLE_DISPLAY_ORDER.find((role) => roles.includes(role));

  return (
    <>
      {isOpen && (
        <button
          type="button"
          aria-label="Cerrar navegación"
          onClick={onClose}
          className="fixed inset-0 z-30 bg-ink/60 md:hidden"
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 shrink-0 flex-col bg-ink transition-transform md:sticky md:top-0 md:h-screen md:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between gap-2 px-5 pt-5 pb-4">
          <NavLink to={ROUTES.dashboard} onClick={onClose}>
            <BrandMark on="ink" />
          </NavLink>
          <ThemeToggle on="ink" />
        </div>
        <nav className="flex flex-1 flex-col gap-3.5 overflow-y-auto px-3 pb-4">
          {visibleNavGroups(hasRole).map((group) => (
            <div key={group.label}>
              <p className="px-3 pb-1 text-xs font-semibold text-on-ink-muted">{group.label}</p>
              <div className="flex flex-col gap-0.5">
                {group.items.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={onClose}
                    className={({ isActive }) =>
                      `relative rounded-md px-3 py-1 text-sm transition-colors ${
                        isActive
                          ? 'bg-ink-raised font-semibold text-on-ink before:absolute before:inset-y-1.5 before:left-0 before:w-1 before:rounded-full before:bg-primary'
                          : 'text-on-ink-muted hover:bg-ink-raised hover:text-on-ink'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </div>
            </div>
          ))}
        </nav>
        <div className="flex items-center justify-between gap-3 border-t border-ink-raised px-5 py-3">
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-on-ink" title={email ?? undefined}>
              {email}
            </p>
            {highestRole && <p className="text-xs text-on-ink-muted">{ROLE_LABELS[highestRole]}</p>}
          </div>
          <button
            type="button"
            onClick={() => void logout()}
            className="shrink-0 rounded-md px-2 py-1 text-xs font-semibold text-on-ink-muted transition-colors hover:bg-ink-raised hover:text-on-ink"
          >
            Cerrar sesión
          </button>
        </div>
      </aside>
    </>
  );
}
