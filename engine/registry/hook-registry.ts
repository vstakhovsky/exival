/**
 * Hook Registry
 *
 * Manages hooks (lifecycle checks).
 */

export interface HookRegistration {
  id: string;
  name: string;
  owner: string;
  version: string;
  trigger: string;
  status: 'draft' | 'active' | 'deprecated';
}

const hooks: Map<string, HookRegistration> = new Map();

/**
 * Register a hook
 */
export function registerHook(hook: HookRegistration): void {
  hooks.set(hook.id, hook);
}

/**
 * Get a hook by ID
 */
export function getHook(id: string): HookRegistration | undefined {
  return hooks.get(id);
}

/**
 * List all hooks
 */
export function listHooks(): HookRegistration[] {
  return Array.from(hooks.values());
}

/**
 * Find hooks by trigger
 */
export function findHooksByTrigger(trigger: string): HookRegistration[] {
  return listHooks().filter(h => h.trigger === trigger);
}
