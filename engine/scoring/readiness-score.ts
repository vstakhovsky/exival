/**
 * Readiness Score
 *
 * Calculates the Readiness Score based on 10 dimensions.
 */

export interface DimensionScore {
  name: string;
  score: number; // 0-100
  status: 'strong' | 'needs_work' | 'blocker';
  explanation: string;
  evidence: string[];
  recommendedFix: string[];
  weight: number;
}

export interface ReadinessScore {
  totalScore: number; // 0-100
  dimensions: DimensionScore[];
  pointDeltas: PointDelta[];
  verdict: 'approve' | 'approve_with_conditions' | 'reject';
}

export interface PointDelta {
  dimension: string;
  delta: number; // positive = helped, negative = hurt
}

/**
 * Calculate Readiness Score from dimension scores
 */
export function calculateReadinessScore(
  dimensionScores: Omit<DimensionScore, 'weight'>[]
): ReadinessScore {
  // Default weights
  const weights: Record<string, number> = {
    'Executive Clarity': 1.0,
    'Business Impact': 1.2,
    'Evidence Quality': 1.5,
    'ROI/Economics': 1.2,
    'Risk Handling': 1.3,
    'Execution Realism': 1.0,
    'Technical Reviewability': 1.0,
    'Production Readiness': 1.3,
    'Eval Coverage': 1.5,
    'Decision Ask': 1.0
  };

  // Add weights to dimensions
  const dimensions: DimensionScore[] = dimensionScores.map(d => ({
    ...d,
    weight: weights[d.name] || 1.0
  }));

  // Calculate weighted average
  let weightedSum = 0;
  let totalWeight = 0;

  for (const dim of dimensions) {
    weightedSum += dim.score * dim.weight;
    totalWeight += dim.weight;
  }

  const totalScore = Math.round(weightedSum / totalWeight);

  // Calculate point deltas
  const pointDeltas: PointDelta[] = dimensions.map(dim => ({
    dimension: dim.name,
    delta: Math.round((dim.score - totalScore) * dim.weight)
  }));

  // Determine verdict
  const verdict = determineVerdict(dimensions);

  return { totalScore, dimensions, pointDeltas, verdict };
}

function determineVerdict(dimensions: DimensionScore[]): 'approve' | 'approve_with_conditions' | 'reject' {
  const hasBlocker = dimensions.some(d => d.status === 'blocker');
  const avgScore = dimensions.reduce((sum, d) => sum + d.score, 0) / dimensions.length;

  if (hasBlocker) return 'reject';
  if (avgScore >= 70) return 'approve';
  return 'approve_with_conditions';
}

/**
 * Calculate a single dimension score
 *
 * TODO: Implement real dimension scoring
 */
export function calculateDimensionScore(
  dimension: string,
  context: Record<string, unknown>
): Omit<DimensionScore, 'weight'> {
  // Placeholder implementation
  return {
    name: dimension,
    score: 75,
    status: 'needs_work',
    explanation: `${dimension} is adequate but could be improved`,
    evidence: [],
    recommendedFix: []
  };
}
