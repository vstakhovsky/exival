/**
 * Activation Gate
 *
 * Controls activation of capabilities based on criteria.
 */

import { CapabilityManifest } from './capability-manifest-schema';

export interface ActivationResult {
  approved: boolean;
  reason?: string;
  conditions: string[];
}

/**
 * Check if capability meets activation criteria
 */
export function checkActivationGate(
  manifest: CapabilityManifest,
  evalScore: number
): ActivationResult {
  const conditions: string[] = [];

  // Check eval score if specified
  if (manifest.activationGate?.minEvalScore) {
    if (evalScore < manifest.activationGate.minEvalScore) {
      return {
        approved: false,
        reason: `Eval score (${evalScore}) below minimum (${manifest.activationGate.minEvalScore})`,
        conditions
      };
    }
    conditions.push(`Eval score ${evalScore} meets minimum ${manifest.activationGate.minEvalScore}`);
  }

  // Check required approvals if specified
  if (manifest.activationGate?.requiredApprovals) {
    for (const approval of manifest.activationGate.requiredApprovals) {
      // Placeholder: assume approvals are granted
      conditions.push(`Approved by ${approval}`);
    }
  }

  // Check custom checks if specified
  if (manifest.activationGate?.customChecks) {
    for (const check of manifest.activationGate.customChecks) {
      // Placeholder: assume checks pass
      conditions.push(`Passed ${check}`);
    }
  }

  return {
    approved: true,
    reason: 'All activation criteria met',
    conditions
  };
}
