/**
 * Executive Narrative Gate
 *
 * Purpose: Verify that the artifact tells a coherent story for executives.
 */

export interface ExecutiveNarrativeGateInput {
  narrativeCoherent: boolean;
  executiveFriendly: boolean;
  jargonExplained: boolean;
}

export interface ExecutiveNarrativeGateOutput {
  status: 'pass' | 'partial' | 'fail' | 'blocker';
  issues: string[];
  recommendedFixes: string[];
}

/**
 * Evaluate executive narrative gate
 *
 * TODO: Replace with real evaluation
 */
export async function evaluateExecutiveNarrativeGate(
  input: ExecutiveNarrativeGateInput
): Promise<ExecutiveNarrativeGateOutput> {
  const issues: string[] = [];
  const recommendedFixes: string[] = [];

  if (!input.narrativeCoherent) {
    issues.push('Narrative is not coherent');
    recommendedFixes.push('Structure as a coherent story (problem, solution, impact)');
  }

  if (!input.executiveFriendly) {
    issues.push('Not executive-friendly (too technical)');
    recommendedFixes.push('Add executive summary and business-focused language');
  }

  if (!input.jargonExplained) {
    issues.push('Jargon is not explained');
    recommendedFixes.push('Define technical terms and acronyms on first use');
  }

  let status: ExecutiveNarrativeGateOutput['status'];

  if (issues.length === 0) {
    status = 'pass';
  } else if (issues.length <= 1) {
    status = 'partial';
  } else {
    status = 'fail';
  }

  return { status, issues, recommendedFixes };
}
