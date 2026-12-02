import { describe, expect, it } from 'vitest';
import { Role, hasAtLeastRole, parseRoles } from './role';

describe('hasAtLeastRole', () => {
  describe('given a STAFF user', () => {
    describe('when checking against STAFF', () => {
      it('then it has the role', () => {
        // Given
        const userRoles = [Role.Staff];

        // When
        const result = hasAtLeastRole(userRoles, Role.Staff);

        // Then
        expect(result).toBe(true);
      });
    });

    describe('when checking against MANAGER', () => {
      it('then it does not have the role', () => {
        // Given
        const userRoles = [Role.Staff];

        // When
        const result = hasAtLeastRole(userRoles, Role.Manager);

        // Then
        expect(result).toBe(false);
      });
    });
  });

  describe('given an ADMIN user', () => {
    describe('when checking against STAFF, MANAGER, or ADMIN', () => {
      it('then it has every role, since ADMIN can do everything a lower role can', () => {
        // Given
        const userRoles = [Role.Admin];

        // When / Then
        expect(hasAtLeastRole(userRoles, Role.Staff)).toBe(true);
        expect(hasAtLeastRole(userRoles, Role.Manager)).toBe(true);
        expect(hasAtLeastRole(userRoles, Role.Admin)).toBe(true);
      });
    });
  });

  describe('given a user with no recognized roles', () => {
    describe('when checking against STAFF', () => {
      it('then it does not have the role', () => {
        // Given
        const userRoles: Role[] = [];

        // When
        const result = hasAtLeastRole(userRoles, Role.Staff);

        // Then
        expect(result).toBe(false);
      });
    });
  });
});

describe('parseRoles', () => {
  describe('given a mix of recognized and unrecognized role values', () => {
    describe('when parsing them', () => {
      it('then unrecognized roles are silently dropped', () => {
        // Given
        const rawRoles = ['MANAGER', 'SUPERUSER', 'GUEST'];

        // When
        const result = parseRoles(rawRoles);

        // Then
        expect(result).toEqual([Role.Manager]);
      });
    });
  });
});
