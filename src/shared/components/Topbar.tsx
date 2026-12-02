import { useAuth } from '../hooks/useAuth';

interface TopbarProps {
  onToggleNav: () => void;
}

export function Topbar({ onToggleNav }: TopbarProps) {
  const { email, logout } = useAuth();

  return (
    <header className="flex items-center justify-between gap-4 border-b border-border bg-surface px-4 py-3 md:px-6">
      <button
        type="button"
        onClick={onToggleNav}
        className="rounded-md border border-border px-2 py-1 text-sm md:hidden"
      >
        Menú
      </button>
      <p className="truncate text-sm text-text-muted">{email}</p>
      <button
        type="button"
        onClick={() => void logout()}
        className="rounded-md border border-border px-3 py-1.5 text-sm text-text hover:bg-background"
      >
        Cerrar sesión
      </button>
    </header>
  );
}
