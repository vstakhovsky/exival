/**
 * Score Explanation
 *
 * Generates human-readable explanations of scores.
 */

export interface ScoreExplanation {
  dimension: string;
  score: number;
  explanation: string;
  keyDrivers: string[];
  recommendedActions: string[];
}

/**
 * Generate explanation for a dimension score
 *
 * TODO: Implement real explanation generation
 */
export function generateScoreExplanation(
  dimension: string,
  score: number,
  context: Record<string, unknown>
): ScoreExplanation {
  let explanation: string;
  let status: string;

  if (score >= 80) {
    status = 'strong';
    explanation = `${dimension} is well-executed with no significant concerns.`;
  } else if (score >= 50) {
    status = 'needs work';
    explanation = `${dimension} has some areas that should be addressed before approval.`;
  } else {
    status = 'blocker';
    explanation = `${dimension} has critical issues that must be addressed.`;
  }

  const keyDrivers: string[] = [];
  const recommendedActions: string[] = [];

  if (score < 50) {
    recommendedActions.push(`Address critical issues in ${dimension}`);
  } else if (score < 80) {
    recommendedActions.push(`Improve ${dimension} before final approval`);
  }

  return {
    dimension,
    score,
    explanation,
    keyDrivers,
    recommendedActions
  };
}
