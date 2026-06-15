/**
 * Subagent Registry
 *
 * Manages subagents (narrow task workers).
 */

export interface SubagentRegistration {
  id: string;
  name: string;
  owner: string;
  version: string;
  task: string;
  status: 'draft' | 'active' | 'deprecated';
}

const subagents: Map<string, SubagentRegistration> = new Map();

/**
 * Register a subagent
 */
export function registerSubagent(subagent: SubagentRegistration): void {
  subagents.set(subagent.id, subagent);
}

/**
 * Get a subagent by ID
 */
export function getSubagent(id: string): SubagentRegistration | undefined {
  return subagents.get(id);
}

/**
 * List all subagents
 */
export function listSubagents(): SubagentRegistration[] {
  return Array.from(subagents.values());
}

/**
 * Find subagent by task
 */
export function findSubagentByTask(task: string): SubagentRegistration | undefined {
  return listSubagents().find(s => s.task === task);
}
