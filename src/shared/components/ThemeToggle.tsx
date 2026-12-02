import { Theme, useThemeStore } from '../stores/themeStore';

interface ThemeToggleProps {
  /** `ink` on the graphite sidebar, `surface` on light backgrounds. */
  on: 'ink' | 'surface';
}

export function ThemeToggle({ on }: ThemeToggleProps) {
  const theme = useThemeStore((state) => state.theme);
  const toggleTheme = useThemeStore((state) => state.toggleTheme);
  const isDark = theme === Theme.Dark;
  const label = isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className={`grid size-8 shrink-0 place-items-center rounded-md transition-colors ${
        on === 'ink'
          ? 'text-on-ink-muted hover:bg-ink-raised hover:text-on-ink'
          : 'text-text-muted hover:bg-surface-muted hover:text-text'
      }`}
    >
      <svg viewBox="0 0 20 20" className="size-5" fill="none" aria-hidden="true">
        {isDark ? (
          <>
            <circle cx="10" cy="10" r="3.5" stroke="currentColor" strokeWidth="1.75" />
            <path
              d="M10 2v2M10 16v2M2 10h2M16 10h2M4.3 4.3l1.4 1.4M14.3 14.3l1.4 1.4M4.3 15.7l1.4-1.4M14.3 5.7l1.4-1.4"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
          </>
        ) : (
          <path
            d="M16.5 12.2A7 7 0 0 1 7.8 3.5a7 7 0 1 0 8.7 8.7Z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
        )}
      </svg>
    </button>
  );
}
