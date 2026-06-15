/**
 * Recommendation Schema
 *
 * Schema for recommendations in the readiness report.
 */

export interface Recommendation {
  id: string;
  type: 'fix' | 'enhancement' | 'consideration';
  title: string;
  description: string;
  rationale: string;
  priority: 'high' | 'medium' | 'low';
  effort: 'low' | 'medium' | 'high';
  impact: 'low' | 'medium' | 'high';
  category: string;
}

/**
 * Create a recommendation
 */
export function createRecommendation(
  type: Recommendation['type'],
  title: string,
  description: string,
  rationale: string,
  priority: Recommendation['priority'] = 'medium',
  effort: Recommendation['effort'] = 'medium',
  impact: Recommendation['impact'] = 'medium'
): Recommendation {
  return {
    id: `rec-${Date.now()}`,
    type,
    title,
    description,
    rationale,
    priority,
    effort,
    impact,
    category: categorizeRecommendation(title)
  };
}

function categorizeRecommendation(title: string): string {
  const lower = title.toLowerCase();

  if (lower.includes('security') || lower.includes('privacy')) return 'security';
  if (lower.includes('monitoring') || lower.includes('operational')) return 'operations';
  if (lower.includes('evidence') || lower.includes('data')) return 'evidence';
  if (lower.includes('documentation') || lower.includes('communication')) return 'documentation';

  return 'general';
}

/**
 * Prioritize recommendations
 */
export function prioritizeRecommendations(
  recommendations: Recommendation[]
): Recommendation[] {
  return recommendations.sort((a, b) => {
    // Sort by priority first
    const priorityOrder = { high: 3, medium: 2, low: 1 };
    const priorityDiff = priorityOrder[b.priority] - priorityOrder[a.priority];
    if (priorityDiff !== 0) return priorityDiff;

    // Then by impact
    const impactOrder = { high: 3, medium: 2, low: 1 };
    const impactDiff = impactOrder[b.impact] - impactOrder[a.impact];
    if (impactDiff !== 0) return impactDiff;

    // Finally by effort (lower effort first)
    const effortOrder = { low: 3, medium: 2, high: 1 };
    return effortOrder[a.effort] - effortOrder[b.effort];
  });
}
