interface BrandMarkProps {
  /** `ink` on the graphite sidebar, `surface` on light backgrounds. */
  on: 'ink' | 'surface';
}

/** The app's name next to a rack glyph - a shelving unit drawn as a safety-yellow label. */
export function BrandMark({ on }: BrandMarkProps) {
  return (
    <span className="flex items-center gap-2.5">
      <span className="grid size-8 place-items-center rounded-md bg-primary" aria-hidden="true">
        <svg viewBox="0 0 20 20" className="size-5 text-on-primary" fill="none">
          <path
            d="M3 2.5v15M17 2.5v15M3 7h14M3 12h14M3 17h14"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span
        className={`text-lg font-extrabold tracking-tight ${on === 'ink' ? 'text-on-ink' : 'text-text'}`}
      >
        Inventario
      </span>
    </span>
  );
}
