/**
 * User Confirmation
 *
 * Handles user review and approval of the review plan.
 */

export interface UserConfirmationInput {
  plan: ReviewPlan;
  interactive: boolean;
}

export interface UserConfirmationOutput {
  approved: boolean;
  modifications: PlanModification[];
  reason?: string;
}

export interface PlanModification {
  action: 'add' | 'remove' | 'modify';
  type: 'sifter' | 'skill' | 'gate';
  item: string;
  reason?: string;
}

/**
 * Request user confirmation of review plan
 *
 * TODO: Implement real interactive confirmation
 */
export async function requestUserConfirmation(
  input: UserConfirmationInput
): Promise<UserConfirmationOutput> {
  // Placeholder implementation - always approve
  return {
    approved: true,
    modifications: []
  };
}

/**
 * Present review plan to user
 */
export function presentReviewPlan(plan: ReviewPlan): string {
  let output = `\nReview Plan for: ${plan.artifactId}\n\n`;
  output += `${plan.rationale}\n\n`;

  if (plan.sifters.length > 0) {
    output += `Sifters:\n`;
    for (const sifter of plan.sifters) {
      output += `  ✓ ${sifter.name} (${sifter.rationale})\n`;
    }
  }

  if (plan.skills.length > 0) {
    output += `\nSkills:\n`;
    for (const skill of plan.skills) {
      output += `  ✓ ${skill.name} (${skill.rationale})\n`;
    }
  }

  if (plan.gates.length > 0) {
    output += `\nGates:\n`;
    for (const gate of plan.gates) {
      output += `  ✓ ${gate.name} (${gate.rationale})\n`;
    }
  }

  output += `\nApprove, remove, or add reviewers?\n`;

  return output;
}

interface ReviewPlan {
  artifactId: string;
  sifters: Array<{ name: string; rationale: string }>;
  skills: Array<{ name: string; rationale: string }>;
  gates: Array<{ name: string; rationale: string }>;
  rationale: string;
}
