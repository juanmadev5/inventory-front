import { NavLink } from 'react-router-dom';
import { visibleNavGroups } from '../config/navigation';
import { useAuth } from '../hooks/useAuth';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const { hasRole } = useAuth();

  return (
    <>
      {isOpen && (
        <button
          type="button"
          aria-label="Cerrar navegación"
          onClick={onClose}
          className="fixed inset-0 z-30 bg-text/50 md:hidden"
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 shrink-0 overflow-y-auto border-r border-border bg-surface p-4 transition-transform md:static md:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <p className="mb-4 px-2 text-lg font-semibold text-text">Inventario</p>
        <nav className="flex flex-col gap-4">
          {visibleNavGroups(hasRole).map((group) => (
            <div key={group.label}>
              <p className="px-2 text-xs font-semibold uppercase tracking-wide text-text-muted">
                {group.label}
              </p>
              <div className="mt-1 flex flex-col gap-0.5">
                {group.items.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={onClose}
                    className={({ isActive }) =>
                      `rounded-md px-2 py-1.5 text-sm ${
                        isActive ? 'bg-primary/10 text-primary' : 'text-text hover:bg-background'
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
      </aside>
    </>
  );
}
