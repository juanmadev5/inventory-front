import { BrandMark } from './BrandMark';

interface TopbarProps {
  onToggleNav: () => void;
}

/** Phones and small tablets only - at `md:` and up the sidebar carries the brand and the session. */
export function Topbar({ onToggleNav }: TopbarProps) {
  return (
    <header className="sticky top-0 z-20 flex items-center justify-between gap-4 bg-ink px-4 py-3 md:hidden">
      <BrandMark on="ink" />
      <button
        type="button"
        onClick={onToggleNav}
        className="rounded-md bg-primary px-3 py-1.5 text-sm font-semibold text-on-primary"
      >
        Menú
      </button>
    </header>
  );
}
