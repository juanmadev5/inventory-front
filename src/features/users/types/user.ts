import type { Role } from '../../../shared/types/role';

export { ROLE_LABELS } from '../../../shared/types/role';

export interface User {
  id: string;
  email: string;
  role: Role;
  active: boolean;
  createdAt: string;
}

export interface CreateUserInput {
  email: string;
  role: Role;
}

/** `temporaryPassword` is returned once, here, and is never retrievable again. */
export interface CreatedUser {
  user: User;
  temporaryPassword: string;
}
