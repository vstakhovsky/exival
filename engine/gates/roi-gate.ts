/**
 * ROI Gate
 *
 * Purpose: Verify that ROI analysis is sound and justified.
 */

export interface ROIGateInput {
  hasROIAnalysis: boolean;
  assumptionsValid: boolean;
  costsQuantified: boolean;
  benefitsQuantified: boolean;
}

export interface ROIGateOutput {
  status: 'pass' | 'partial' | 'fail' | 'blocker';
  issues: string[];
  recommendedFixes: string[];
}

/**
 * Evaluate ROI gate
 *
 * TODO: Replace with real evaluation
 */
export async function evaluateROIGate(
  input: ROIGateInput
): Promise<ROIGateOutput> {
  const issues: string[] = [];
  const recommendedFixes: string[] = [];

  if (!input.hasROIAnalysis) {
    return {
      status: 'blocker',
      issues: ['No ROI analysis provided'],
      recommendedFixes: ['Provide ROI analysis with quantified costs and benefits']
    };
  }

  if (!input.assumptionsValid) {
    issues.push('ROI assumptions are unrealistic');
    recommendedFixes.push('Revise ROI assumptions with realistic projections');
  }

  if (!input.costsQuantified) {
    issues.push('Costs are not quantified');
    recommendedFixes.push('Quantify all costs (development, infrastructure, maintenance)');
  }

  if (!input.benefitsQuantified) {
    issues.push('Benefits are not quantified');
    recommendedFixes.push('Quantify benefits (revenue, savings, efficiency gains)');
  }

  let status: ROIGateOutput['status'];

  if (issues.length === 0) {
    status = 'pass';
  } else if (issues.length <= 2) {
    status = 'partial';
  } else {
    status = 'fail';
  }

  return { status, issues, recommendedFixes };
}
