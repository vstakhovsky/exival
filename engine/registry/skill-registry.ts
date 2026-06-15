/**
 * Skill Registry
 *
 * Manages skills (reusable review playbooks).
 */

export interface SkillRegistration {
  id: string;
  name: string;
  owner: string;
  version: string;
  procedure: string[];
  artifactTypes: string[];
  status: 'draft' | 'active' | 'deprecated';
}

const skills: Map<string, SkillRegistration> = new Map();

/**
 * Register a skill
 */
export function registerSkill(skill: SkillRegistration): void {
  skills.set(skill.id, skill);
}

/**
 * Get a skill by ID
 */
export function getSkill(id: string): SkillRegistration | undefined {
  return skills.get(id);
}

/**
 * List all skills
 */
export function listSkills(): SkillRegistration[] {
  return Array.from(skills.values());
}

/**
 * Find skills by artifact type
 */
export function findSkillsByArtifactType(artifactType: string): SkillRegistration[] {
  return listSkills().filter(s => s.artifactTypes.includes(artifactType) || s.artifactTypes.includes('all'));
}
