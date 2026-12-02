import { usePaginatedResource } from '../../../shared/hooks/usePaginatedResource';
import { userApiRepository, type UserRepository } from '../services/userRepository';
import type { User } from '../types/user';

type NoFilters = Record<string, never>;

const NO_FILTERS: NoFilters = {};

export function useUsers(repository: UserRepository = userApiRepository) {
  return usePaginatedResource<User, NoFilters>(repository.list, NO_FILTERS);
}
