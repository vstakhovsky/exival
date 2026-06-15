/**
 * Scorer: evidence-scorer.ts
 * Purpose: Score evidence quality in reviews
 *
 * Input interface:
 * - review: { claims: Claim[], evidence: Evidence[] }
 * - Claim: { text: string, hasEvidence: boolean }
 * - Evidence: { source: string, strength: string }
 *
 * Output interface:
 * - score: number (0-1)
 * - breakdown: { withEvidence: number, withoutEvidence: number, weakEvidence: number }
 * - issues: string[]
 *
 * TODO: Implement evidence strength analysis
 * TODO: Add source quality scoring
 * TODO: Add claim-evidence linkage validation
 */

export interface Claim {
  text: string;
  hasEvidence: boolean;
}

export interface Evidence {
  source: string;
  strength: 'strong' | 'weak' | 'none';
}

export interface Review {
  claims: Claim[];
  evidence: Evidence[];
}

export interface EvidenceScore {
  score: number;
  breakdown: {
    withEvidence: number;
    withoutEvidence: number;
    weakEvidence: number;
  };
  issues: string[];
}

export async function scoreEvidence(review: Review): Promise<EvidenceScore> {
  const claims = review.claims || [];
  const evidence = review.evidence || [];
  const issues: string[] = [];

  const withEvidence = claims.filter(c => c.hasEvidence).length;
  const withoutEvidence = claims.filter(c => !c.hasEvidence).length;
  const weakEvidence = evidence.filter(e => e.strength === 'weak').length;

  // Calculate score
  const totalClaims = claims.length;
  const evidenceRatio = totalClaims > 0 ? withEvidence / totalClaims : 0;
  const weakPenalty = totalClaims > 0 ? (weakEvidence / totalClaims) * 0.3 : 0;

  const score = Math.max(0, evidenceRatio - weakPenalty);

  // Identify issues
  if (withoutEvidence > 0) {
    issues.push(`${withoutEvidence} claims without evidence`);
  }
  if (weakEvidence > 0) {
    issues.push(`${weakEvidence} claims with weak evidence`);
  }

  return {
    score,
    breakdown: {
      withEvidence,
      withoutEvidence,
      weakEvidence
    },
    issues
  };
}
