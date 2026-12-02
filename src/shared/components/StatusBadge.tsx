export type StatusTone = 'neutral' | 'primary' | 'success' | 'warning' | 'danger';

const TONE_CLASS_NAMES: Record<StatusTone, string> = {
  neutral: 'bg-text-muted/10 text-text-muted',
  primary: 'bg-primary/10 text-primary',
  success: 'bg-success/10 text-success',
  warning: 'bg-warning/10 text-warning',
  danger: 'bg-danger/10 text-danger',
};

interface StatusBadgeProps {
  label: string;
  tone: StatusTone;
}

export function StatusBadge({ label, tone }: StatusBadgeProps) {
  return (
    <span className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${TONE_CLASS_NAMES[tone]}`}>
      {label}
    </span>
  );
}
