import { apiClient } from '../../../shared/services/apiClient';
import type { PageResponse } from '../../../shared/types/pagination';
import type { Role } from '../../../shared/types/role';
import type { CreateUserInput, CreatedUser, User } from '../types/user';

const USERS_PATH = '/api/v1/users';

function userPath(userId: string): string {
  return `${USERS_PATH}/${userId}`;
}

export interface UserRepository {
  list(page: number, pageSize: number): Promise<PageResponse<User>>;
  create(input: CreateUserInput): Promise<CreatedUser>;
  changeRole(userId: string, role: Role): Promise<User>;
  deactivate(userId: string): Promise<User>;
  reactivate(userId: string): Promise<User>;
}

export const userApiRepository: UserRepository = {
  async list(page, pageSize) {
    const response = await apiClient.get<PageResponse<User>>(USERS_PATH, {
      params: { page, pageSize },
    });
    return response.data;
  },
  async create(input) {
    const response = await apiClient.post<CreatedUser>(USERS_PATH, input);
    return response.data;
  },
  async changeRole(userId, role) {
    const response = await apiClient.patch<User>(`${userPath(userId)}/role`, { role });
    return response.data;
  },
  async deactivate(userId) {
    const response = await apiClient.post<User>(`${userPath(userId)}/deactivation`);
    return response.data;
  },
  async reactivate(userId) {
    const response = await apiClient.post<User>(`${userPath(userId)}/reactivation`);
    return response.data;
  },
};
