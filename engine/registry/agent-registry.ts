/**
 * Agent Registry
 *
 * Manages Sifters (reviewer agents).
 */

export interface SifterRegistration {
  id: string;
  name: string;
  owner: string;
  version: string;
  lens: string;
  artifactTypes: string[];
  status: 'draft' | 'active' | 'deprecated';
}

const sifters: Map<string, SifterRegistration> = new Map();

/**
 * Register a Sifter
 */
export function registerSifter(sifter: SifterRegistration): void {
  sifters.set(sifter.id, sifter);
}

/**
 * Get a Sifter by ID
 */
export function getSifter(id: string): SifterRegistration | undefined {
  return sifters.get(id);
}

/**
 * List all Sifters
 */
export function listSifters(): SifterRegistration[] {
  return Array.from(sifters.values());
}

/**
 * Find Sifters by artifact type
 */
export function findSiftersByArtifactType(artifactType: string): SifterRegistration[] {
  return listSifters().filter(s => s.artifactTypes.includes(artifactType) || s.artifactTypes.includes('all'));
}
