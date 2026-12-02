import { useAsyncAction } from '../../../shared/hooks/useAsyncAction';
import type { Role } from '../../../shared/types/role';
import { userApiRepository, type UserRepository } from '../services/userRepository';
import type { CreateUserInput } from '../types/user';

export function useUserMutations(repository: UserRepository = userApiRepository) {
  const { run, isRunning, error, clearError } = useAsyncAction();

  return {
    createUser: (input: CreateUserInput) => run(() => repository.create(input)),
    changeRole: (userId: string, role: Role) => run(() => repository.changeRole(userId, role)),
    deactivateUser: (userId: string) => run(() => repository.deactivate(userId)),
    reactivateUser: (userId: string) => run(() => repository.reactivate(userId)),
    isSaving: isRunning,
    error,
    clearError,
  };
}
