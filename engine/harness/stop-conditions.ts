/**
 * Stop Conditions
 *
 * Defines conditions that halt execution.
 */

export interface StopCondition {
  type: 'error' | 'timeout' | 'resource-limit' | 'manual';
  threshold: number;
  action: 'stop' | 'continue' | 'escalate';
}

export interface StopConditionCheck {
  shouldStop: boolean;
  reason?: string;
}

/**
 * Check if stop conditions are met
 */
export function checkStopConditions(
  conditions: StopCondition[],
  state: {
    errorCount: number;
    duration: number;
    resourceUsage: number;
  }
): StopConditionCheck {
  for (const condition of conditions) {
    switch (condition.type) {
      case 'error':
        if (state.errorCount >= condition.threshold) {
          return {
            shouldStop: true,
            reason: `Error count (${state.errorCount}) exceeded threshold (${condition.threshold})`
          };
        }
        break;

      case 'timeout':
        if (state.duration >= condition.threshold * 1000) {
          return {
            shouldStop: true,
            reason: `Duration (${state.duration}ms) exceeded threshold (${condition.threshold}s)`
          };
        }
        break;

      case 'resource-limit':
        if (state.resourceUsage >= condition.threshold) {
          return {
            shouldStop: true,
            reason: `Resource usage (${state.resourceUsage}) exceeded threshold (${condition.threshold})`
          };
        }
        break;
    }
  }

  return { shouldStop: false };
}

/**
 * Create default stop conditions
 */
export function createDefaultStopConditions(): StopCondition[] {
  return [
    { type: 'error', threshold: 5, action: 'stop' },
    { type: 'timeout', threshold: 1800, action: 'stop' }, // 30 minutes
    { type: 'resource-limit', threshold: 4096, action: 'stop' } // 4GB memory
  ];
}
