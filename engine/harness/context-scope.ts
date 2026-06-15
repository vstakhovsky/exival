/**
 * Context Scope
 *
 * Controls what context is available to each capability.
 */

export interface ContextScope {
  capabilityId: string;
  allowedContext: string[];
  deniedContext: string[];
}

/**
 * Filter context based on scope
 */
export function filterContext(
  fullContext: Record<string, unknown>,
  scope: ContextScope
): Record<string, unknown> {
  const filtered: Record<string, unknown> = {};

  for (const key of scope.allowedContext) {
    if (fullContext[key] !== undefined && !scope.deniedContext.includes(key)) {
      filtered[key] = fullContext[key];
    }
  }

  return filtered;
}

/**
 * Create default context scope for a capability
 */
export function createDefaultScope(capabilityId: string): ContextScope {
  return {
    capabilityId,
    allowedContext: ['artifactId', 'artifactType', 'claims', 'assumptions'],
    deniedContext: []
  };
}
