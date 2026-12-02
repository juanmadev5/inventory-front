/**
 * The three fixed, global roles from docs/specs/06-roles-and-permissions, strictly
 * additive: STAFF < MANAGER < ADMIN. Carried by name in the access token's `role` claim.
 * A union of string literals (a const object + derived type), not a TS `enum` -
 * this project's tsconfig enables `erasableSyntaxOnly`, which rules out `enum`.
 */
export const Role = {
  Staff: 'STAFF',
  Manager: 'MANAGER',
  Admin: 'ADMIN',
} as const;

export type Role = (typeof Role)[keyof typeof Role];

/** How a role is named on screen - shared by the user list and the signed-in user's badge. */
export const ROLE_LABELS: Record<Role, string> = {
  [Role.Staff]: 'Operador',
  [Role.Manager]: 'Encargado',
  [Role.Admin]: 'Administrador',
};

const ROLE_RANK: Record<Role, number> = {
  [Role.Staff]: 1,
  [Role.Manager]: 2,
  [Role.Admin]: 3,
};

export function hasAtLeastRole(userRoles: Role[], requiredRole: Role): boolean {
  const highestUserRank = userRoles.reduce(
    (highestRankSoFar, userRole) => Math.max(highestRankSoFar, ROLE_RANK[userRole]),
    0,
  );
  return highestUserRank >= ROLE_RANK[requiredRole];
}

/**
 * Unrecognized role values are silently ignored, never surfaced as a granted
 * authority - acceptance criterion 5 of docs/specs/06-roles-and-permissions/requirements.md.
 */
export function parseRoles(rawRoles: string[]): Role[] {
  const recognizedRoleNames = new Set<string>(Object.values(Role));
  return rawRoles.filter((rawRole): rawRole is Role => recognizedRoleNames.has(rawRole));
}
