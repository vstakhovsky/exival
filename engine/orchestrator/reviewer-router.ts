/**
 * Reviewer Router
 *
 * Selects appropriate Sifters based on artifact and destination.
 */

export interface ReviewerRouterInput {
  artifactType: string;
  destination: string;
  decision: string;
  audience: string[];
  riskProfile: 'low' | 'medium' | 'high';
}

export interface ReviewerRouting {
  sifters: string[];
  rationale: string;
}

/**
 * Route to appropriate Sifters
 *
 * TODO: Replace with real LLM-based routing
 */
export async function routeReviewers(
  input: ReviewerRouterInput
): Promise<ReviewerRouting> {
  // Placeholder implementation
  const sifters: string[] = [];

  // Route based on artifact type
  switch (input.artifactType) {
    case 'prd':
      sifters.push('cto-sifter', 'cfo-sifter', 'cpo-sifter');
      break;
    case 'agent':
      sifters.push('ai-chief-sifter', 'ai-validation-sifter', 'security-sifter');
      break;
    case 'experiment':
      sifters.push('data-science-sifter', 'ai-validation-sifter');
      break;
    case 'security-design':
      sifters.push('security-sifter', 'cto-sifter');
      break;
    case 'rollout-plan':
      sifters.push('ops-sifter', 'cto-sifter', 'cfo-sifter');
      break;
    default:
      sifters.push('cto-sifter');
  }

  // Adjust based on destination
  if (input.destination === 'leadership-review') {
    if (!sifters.includes('cto-sifter')) sifters.push('cto-sifter');
    if (!sifters.includes('cfo-sifter')) sifters.push('cfo-sifter');
  }

  if (input.destination === 'ai-safety-review') {
    if (!sifters.includes('ai-validation-sifter')) sifters.push('ai-validation-sifter');
    if (!sifters.includes('security-sifter')) sifters.push('security-sifter');
  }

  return {
    sifters,
    rationale: `Selected ${sifters.length} Sifter${sifters.length === 1 ? '' : 's'} based on artifact type (${input.artifactType}) and destination (${input.destination})`
  };
}
