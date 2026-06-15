/**
 * Tool Policy
 *
 * Defines and enforces policies for tool usage.
 */

export interface ToolPolicy {
  toolName: string;
  allowedActions: string[];
  rateLimit?: RateLimit;
  resourceLimits?: ResourceLimits;
}

export interface RateLimit {
  maxCallsPerMinute: number;
  maxCallsPerHour: number;
}

export interface ResourceLimits {
  maxMemoryMB?: number;
  maxDurationSeconds?: number;
}

/**
 * Check if tool usage complies with policy
 */
export function checkToolPolicy(
  toolName: string,
  action: string,
  policies: ToolPolicy[]
): { compliant: boolean; reason?: string } {
  const policy = policies.find(p => p.toolName === toolName);

  if (!policy) {
    return {
      compliant: false,
      reason: `No policy defined for tool: ${toolName}`
    };
  }

  if (!policy.allowedActions.includes(action)) {
    return {
      compliant: false,
      reason: `Action '${action}' not allowed for tool: ${toolName}`
    };
  }

  return { compliant: true };
}
