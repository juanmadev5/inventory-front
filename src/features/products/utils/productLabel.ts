import type { Product } from '../types/product';

export function formatProductLabel(product: Product): string {
  return `${product.sku} · ${product.name}`;
}
