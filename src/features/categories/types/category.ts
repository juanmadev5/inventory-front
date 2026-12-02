export interface Category {
  id: string;
  name: string;
  parentCategoryId: string | null;
}

export interface CreateCategoryInput {
  name: string;
  parentCategoryId?: string;
}

export interface UpdateCategoryInput {
  name?: string;
  parentCategoryId?: string;
}

export interface CategoryListFilters {
  name?: string;
  parentCategoryId?: string;
}
