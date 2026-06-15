/**
 * Gate Registry
 *
 * Manages quality gates.
 */

export interface GateRegistration {
  id: string;
  name: string;
  owner: string;
  version: string;
  criteria: string[];
  artifactTypes: string[];
  status: 'draft' | 'active' | 'deprecated';
}

const gates: Map<string, GateRegistration> = new Map();

/**
 * Register a gate
 */
export function registerGate(gate: GateRegistration): void {
  gates.set(gate.id, gate);
}

/**
 * Get a gate by ID
 */
export function getGate(id: string): GateRegistration | undefined {
  return gates.get(id);
}

/**
 * List all gates
 */
export function listGates(): GateRegistration[] {
  return Array.from(gates.values());
}

/**
 * Find gates by artifact type
 */
export function findGatesByArtifactType(artifactType: string): GateRegistration[] {
  return listGates().filter(g => g.artifactTypes.includes(artifactType) || g.artifactTypes.includes('all'));
}
