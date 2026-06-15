/**
 * Gate Router
 *
 * Determines which gates apply based on artifact and destination.
 */

export interface GateRouterInput {
  artifactType: string;
  destination: string;
  decision: string;
  riskProfile: 'low' | 'medium' | 'high';
}

export interface GateRouting {
  gates: string[];
  rationale: string;
}

/**
 * Route to appropriate gates
 *
 * TODO: Replace with real LLM-based routing
 */
export async function routeGates(
  input: GateRouterInput
): Promise<GateRouting> {
  // Placeholder implementation
  const gates: string[] = [];

  // Always check decision clarity
  gates.push('decision-clarity-gate');

  // Add evidence gate if this is a business decision
  if (input.decision === 'prioritize' || input.decision === 'approve') {
    gates.push('evidence-gate');
  }

  // Add ROI gate for prioritize decisions
  if (input.decision === 'prioritize') {
    gates.push('roi-gate');
  }

  // Add security gate for security reviews
  if (input.destination === 'security-review') {
    gates.push('security-gate');
  }

  // Add production readiness gate for agent/skill artifacts
  if (input.artifactType === 'agent' || input.artifactType === 'skill') {
    gates.push('production-readiness-gate');
    gates.push('tool-permission-gate');
    gates.push('agent-safety-gate');
  }

  // Add eval coverage gate for experiments
  if (input.artifactType === 'experiment') {
    gates.push('eval-coverage-gate');
    gates.push('ab-test-validity-gate');
  }

  // Add rollout gate for rollout plans
  if (input.artifactType === 'rollout-plan') {
    gates.push('rollout-gate');
  }

  return {
    gates,
    rationale: `Selected ${gates.length} gate${gates.length === 1 ? '' : 's'} based on artifact type, destination, and decision`
  };
}
