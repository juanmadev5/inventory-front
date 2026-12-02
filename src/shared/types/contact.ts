/**
 * Suppliers and customers share this exact shape by design - the API's
 * 08-sales-orders-and-customers spec defines Customer as "identical shape to Supplier".
 */
export interface Contact {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
}

export interface ContactInput {
  name: string;
  email: string | null;
  phone: string | null;
}

export interface ContactListFilters {
  name?: string;
}
