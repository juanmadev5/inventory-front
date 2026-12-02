/** A union of string literals, not a TS `enum` - see shared/types/role.ts for why. */
export const UnitOfMeasure = {
  Each: 'EACH',
  Kilogram: 'KG',
  Liter: 'LITER',
} as const;

export type UnitOfMeasure = (typeof UnitOfMeasure)[keyof typeof UnitOfMeasure];

export const UNIT_OF_MEASURE_LABELS: Record<UnitOfMeasure, string> = {
  [UnitOfMeasure.Each]: 'Unidad',
  [UnitOfMeasure.Kilogram]: 'Kilogramo',
  [UnitOfMeasure.Liter]: 'Litro',
};

export interface Product {
  id: string;
  sku: string;
  name: string;
  description: string | null;
  categoryId: string;
  unitOfMeasure: UnitOfMeasure;
  active: boolean;
}

export interface CreateProductInput {
  sku: string;
  name: string;
  description?: string;
  categoryId: string;
  unitOfMeasure: UnitOfMeasure;
}

export interface UpdateProductInput {
  name?: string;
  description?: string;
  categoryId?: string;
  active?: boolean;
}

/** `row` is 1-based over data rows only - the CSV header is not row 1. */
export interface ProductImportRowError {
  row: number;
  sku: string;
  message: string;
}

/** Row-partial-success: valid rows are imported even when others fail. */
export interface ProductImportResult {
  totalRows: number;
  importedCount: number;
  errors: ProductImportRowError[];
}

export type ActiveFilter = 'true' | 'false' | 'any';

export interface ProductListFilters {
  categoryId?: string;
  active?: ActiveFilter;
  sku?: string;
}
