/**
 * Hook: require-evidence-for-claims.ts
 * Location: pre-synthesis
 * Purpose: Ensure all claims have evidence before synthesizing Readiness Score
 *
 * Input interface:
 * - claims: { text: string, evidence: any[] }[]
 * - sifterFindings: any[]
 *
 * Output interface:
 * - ready: boolean
 * - unevidencedClaims: { text: string, severity: string }[]
 * - warnings: string[]
 *
 * TODO: Implement evidence quality checking
 * TODO: Add evidence strength scoring
 * TODO: Add claim-evidence linkage validation
 *
 * Example failure condition:
 * - Critical claim has no evidence
 * - High-severity blocker claim has weak evidence
 * - Quantified claim has no data source
 */

export async function requireEvidenceForClaims(claims: any[], sifterFindings: any[]) {
  const unevidencedClaims: { text: string, severity: string }[] = [];
  const warnings: string[] = [];

  claims?.forEach((claim: any) => {
    if (!claim.evidence || claim.evidence.length === 0) {
      // Check severity based on claim type
      const isCritical = claim.text.toLowerCase().includes('critical') ||
                        claim.text.toLowerCase().includes('blocker') ||
                        claim.text.includes('$'); // Financial claims

      unevidencedClaims.push({
        text: claim.text,
        severity: isCritical ? 'critical' : 'medium'
      });

      if (isCritical) {
        warnings.push(`Critical claim without evidence: ${claim.text.substring(0, 50)}...`);
      }
    }
  });

  const ready = !unevidencedClaims.some(c => c.severity === 'critical');

  return {
    ready,
    unevidencedClaims,
    warnings
  };
}
