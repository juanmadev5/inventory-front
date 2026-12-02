import type { ReactNode } from 'react';

interface DialogProps {
  title: string;
  children: ReactNode;
  wide?: boolean;
}

export function Dialog({ title, children, wide = false }: DialogProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={`max-h-full w-full overflow-y-auto rounded-xl border-t-4 border-primary bg-surface p-6 shadow-2xl shadow-ink/30 ${
          wide ? 'max-w-2xl' : 'max-w-md'
        }`}
      >
        <h2 className="mb-5 text-xl font-extrabold tracking-tight text-text">{title}</h2>
        {children}
      </div>
    </div>
  );
}
