/**
 * Permissions
 *
 * Manages and enforces permissions for capabilities.
 */

export interface Permission {
  resource: string;
  actions: string[];
}

export interface PermissionCheck {
  permitted: boolean;
  reason?: string;
}

/**
 * Check if a permission is granted
 */
export function checkPermission(
  required: Permission,
  granted: Permission[]
): PermissionCheck {
  const matching = granted.find(g => g.resource === required.resource);

  if (!matching) {
    return {
      permitted: false,
      reason: `No permissions granted for resource: ${required.resource}`
    };
  }

  for (const action of required.actions) {
    if (!matching.actions.includes(action)) {
      return {
        permitted: false,
        reason: `Action '${action}' not granted for resource: ${required.resource}`
      };
    }
  }

  return { permitted: true };
}

/**
 * Validate all required permissions
 */
export function validatePermissions(
  required: Permission[],
  granted: Permission[]
): { valid: boolean; issues: string[] } {
  const issues: string[] = [];

  for (const perm of required) {
    const check = checkPermission(perm, granted);
    if (!check.permitted) {
      issues.push(check.reason || 'Permission denied');
    }
  }

  return {
    valid: issues.length === 0,
    issues
  };
}
