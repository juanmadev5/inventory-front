interface SkuLabelProps {
  sku: string;
}

/** A SKU drawn like a rack location label: graphite plate, safety-yellow tab. */
export function SkuLabel({ sku }: SkuLabelProps) {
  return (
    <span className="inline-flex items-stretch overflow-hidden rounded-sm text-xs font-bold tracking-wide">
      <span className="w-1 bg-primary" aria-hidden="true" />
      <span className="bg-ink px-1.5 py-0.5 text-on-ink tabular-nums">{sku}</span>
    </span>
  );
}
