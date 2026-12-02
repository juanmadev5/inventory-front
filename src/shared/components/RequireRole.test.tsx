import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Role } from '../types/role';
import { RequireRole } from './RequireRole';

const { useAuthMock } = vi.hoisted(() => ({ useAuthMock: vi.fn() }));

vi.mock('../hooks/useAuth', () => ({
  useAuth: useAuthMock,
}));

describe('RequireRole', () => {
  describe('given a user with the STAFF role', () => {
    describe('when a MANAGER-gated action is rendered', () => {
      it('then the action is not shown', () => {
        // Given
        useAuthMock.mockReturnValue({ hasRole: (role: Role) => role === Role.Staff });

        // When
        render(
          <RequireRole role={Role.Manager}>
            <button type="button">Nuevo producto</button>
          </RequireRole>,
        );

        // Then
        expect(screen.queryByRole('button', { name: 'Nuevo producto' })).not.toBeInTheDocument();
      });
    });
  });

  describe('given a user with the MANAGER role', () => {
    describe('when a MANAGER-gated action is rendered', () => {
      it('then the action is shown', () => {
        // Given
        useAuthMock.mockReturnValue({
          hasRole: (role: Role) => role === Role.Staff || role === Role.Manager,
        });

        // When
        render(
          <RequireRole role={Role.Manager}>
            <button type="button">Nuevo producto</button>
          </RequireRole>,
        );

        // Then
        expect(screen.getByRole('button', { name: 'Nuevo producto' })).toBeInTheDocument();
      });
    });
  });
});
