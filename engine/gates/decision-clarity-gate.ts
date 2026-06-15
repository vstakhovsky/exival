/**
 * Decision Clarity Gate
 *
 * Purpose: Verify that the decision ask is clear and well-formed.
 */

export interface DecisionClarityGateInput {
  decisionClear: boolean;
  contextProvided: boolean;
  alternativesConsidered: boolean;
}

export interface DecisionClarityGateOutput {
  status: 'pass' | 'partial' | 'fail' | 'blocker';
  issues: string[];
  recommendedFixes: string[];
}

/**
 * Evaluate decision clarity gate
 *
 * TODO: Replace with real evaluation
 */
export async function evaluateDecisionClarityGate(
  input: DecisionClarityGateInput
): Promise<DecisionClarityGateOutput> {
  const issues: string[] = [];
  const recommendedFixes: string[] = [];

  if (!input.decisionClear) {
    issues.push('Decision ask is unclear');
    recommendedFixes.push('Clarify what decision is being requested');
  }

  if (!input.contextProvided) {
    issues.push('Context for decision is not provided');
    recommendedFixes.push('Provide context explaining why this decision is needed');
  }

  if (!input.alternativesConsidered) {
    issues.push('Alternatives are not discussed');
    recommendedFixes.push('Discuss alternative options and their trade-offs');
  }

  let status: DecisionClarityGateOutput['status'];

  if (issues.length === 0) {
    status = 'pass';
  } else if (issues.length <= 1) {
    status = 'partial';
  } else {
    status = 'fail';
  }

  return { status, issues, recommendedFixes };
}
