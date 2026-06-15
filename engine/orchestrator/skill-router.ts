/**
 * Skill Router
 *
 * Selects relevant skills based on artifact and review plan.
 */

export interface SkillRouterInput {
  artifactType: string;
  destination: string;
  selectedSifters: string[];
  context: {
    hasClaims: boolean;
    hasEvidence: boolean;
    hasRisks: boolean;
  };
}

export interface SkillRouting {
  skills: string[];
  rationale: string;
}

/**
 * Route to appropriate skills
 *
 * TODO: Replace with real LLM-based routing
 */
export async function routeSkills(
  input: SkillRouterInput
): Promise<SkillRouting> {
  // Placeholder implementation
  const skills: string[] = [];

  // Always add evidence-check if there are claims
  if (input.context.hasClaims) {
    skills.push('evidence-check');
  }

  // Add prototype-review for prototypes
  if (input.artifactType === 'prototype') {
    skills.push('prototype-review');
  }

  // Add agent-skill-review for agent/skill specs
  if (input.artifactType === 'agent' || input.artifactType === 'skill') {
    skills.push('agent-skill-review');
  }

  // Add evals-review for experiments
  if (input.artifactType === 'experiment') {
    skills.push('evals-review');
  }

  return {
    skills,
    rationale: `Selected ${skills.length} skill${skills.length === 1 ? '' : 's'} based on artifact type and context`
  };
}
