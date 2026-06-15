/**
 * Evidence Gate
 *
 * Purpose: Verify that claims have supporting evidence.
 */

export interface EvidenceGateInput {
  claims: Array<{ id: string; statement: string; hasEvidence: boolean }>;
}

export interface EvidenceGateOutput {
  status: 'pass' | 'partial' | 'fail' | 'blocker';
  claims: number;
  claimsWithEvidence: number;
  claimsWithoutEvidence: string[];
  recommendedFixes: string[];
}

/**
 * Evaluate evidence gate
 *
 * TODO: Replace with real evaluation
 */
export async function evaluateEvidenceGate(
  input: EvidenceGateInput
): Promise<EvidenceGateOutput> {
  const claimsWithoutEvidence = input.claims
    .filter(c => !c.hasEvidence)
    .map(c => c.statement);

  const claimsWithEvidence = input.claims.length - claimsWithoutEvidence.length;
  const percentage = claimsWithEvidence / input.claims.length;

  let status: EvidenceGateOutput['status'];

  if (claimsWithoutEvidence.length === 0) {
    status = 'pass';
  } else if (percentage >= 0.8) {
    status = 'partial';
  } else if (percentage >= 0.5) {
    status = 'fail';
  } else {
    status = 'blocker';
  }

  return {
    status,
    claims: input.claims.length,
    claimsWithEvidence,
    claimsWithoutEvidence,
    recommendedFixes: claimsWithoutEvidence.map(c => `Provide evidence for: "${c}"`)
  };
}
