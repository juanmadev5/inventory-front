export interface Warehouse {
  id: string;
  name: string;
  address: string | null;
  active: boolean;
}

export interface CreateWarehouseInput {
  name: string;
  address?: string;
}

export interface UpdateWarehouseInput {
  name?: string;
  address?: string;
  active?: boolean;
}

export interface WarehouseListFilters {
  active?: boolean;
}
