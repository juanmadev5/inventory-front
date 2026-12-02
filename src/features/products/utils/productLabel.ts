import { PRODUCT_LABEL_SEPARATOR } from '../../../shared/utils/format';
import type { Product } from '../types/product';

export function formatProductLabel(product: Product): string {
  return `${product.sku}${PRODUCT_LABEL_SEPARATOR}${product.name}`;
}
