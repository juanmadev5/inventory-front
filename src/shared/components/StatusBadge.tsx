export type StatusTone = 'neutral' | 'primary' | 'success' | 'warning' | 'danger';

const TONE_CLASS_NAMES: Record<StatusTone, string> = {
  neutral: 'bg-surface-muted text-text-muted ring-border-strong',
  primary: 'bg-primary text-on-primary ring-primary',
  success: 'bg-success/10 text-success ring-success/40',
  warning: 'bg-warning/10 text-warning ring-warning/40',
  danger: 'bg-danger/10 text-danger ring-danger/40',
};

interface StatusBadgeProps {
  label: string;
  tone: StatusTone;
}

export function StatusBadge({ label, tone }: StatusBadgeProps) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-xs font-semibold ring-1 ring-inset before:size-1.5 before:rounded-full before:bg-current ${TONE_CLASS_NAMES[tone]}`}>
      {label}
    </span>
  );
}
