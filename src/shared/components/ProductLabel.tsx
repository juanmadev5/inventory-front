import { PRODUCT_LABEL_SEPARATOR } from '../utils/format';
import { SkuLabel } from './SkuLabel';

interface ProductLabelProps {
  /** A `formatProductLabel` string (`SKU · name`), or a bare id when the product is unknown. */
  label: string;
}

/** Renders a product label in a table: the SKU as a rack label, then the name. */
export function ProductLabel({ label }: ProductLabelProps) {
  const separatorIndex = label.indexOf(PRODUCT_LABEL_SEPARATOR);
  if (separatorIndex === -1) {
    return <span className="text-text-muted">{label}</span>;
  }
  return (
    <span className="inline-flex flex-wrap items-center gap-x-2 gap-y-1">
      <SkuLabel sku={label.slice(0, separatorIndex)} />
      <span>{label.slice(separatorIndex + PRODUCT_LABEL_SEPARATOR.length)}</span>
    </span>
  );
}
