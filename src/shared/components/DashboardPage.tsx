import { Link } from 'react-router-dom';
import { visibleNavGroups } from '../config/navigation';
import { useAuth } from '../hooks/useAuth';

export function DashboardPage() {
  const { hasRole } = useAuth();

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-lg font-semibold text-text">Inicio</h1>
      {visibleNavGroups(hasRole).map((group) => (
        <section key={group.label} className="flex flex-col gap-2">
          <h2 className="text-xs font-semibold uppercase tracking-wide text-text-muted">
            {group.label}
          </h2>
          <div className="flex flex-wrap gap-3">
            {group.items.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="rounded-md border border-border bg-surface px-4 py-3 text-sm font-medium text-text hover:border-primary hover:text-primary"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
