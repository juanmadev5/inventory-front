interface InlineMessageProps {
  message: string;
  tone?: 'muted' | 'danger';
}

export function InlineMessage({ message, tone = 'muted' }: InlineMessageProps) {
  const toneClassName = tone === 'danger' ? 'text-danger' : 'text-text-muted';
  return (
    <p role="status" className={`text-sm ${toneClassName}`}>
      {message}
    </p>
  );
}
