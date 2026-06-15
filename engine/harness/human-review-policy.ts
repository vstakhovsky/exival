/**
 * Human Review Policy
 *
 * Determines when human review is required.
 */

export interface HumanReviewPolicy {
  requireFor: HumanReviewTrigger[];
  escalationPath: string[];
  approvalCriteria: ApprovalCriteria;
}

export interface HumanReviewTrigger {
  type: 'blocker' | 'high-risk' | 'low-confidence' | 'conflict' | 'always';
  threshold?: number;
}

export interface ApprovalCriteria {
  minApprovals: number;
  requiredRoles: string[];
}

/**
 * Check if human review is required
 */
export function requiresHumanReview(
  triggers: HumanReviewTrigger[],
  context: {
    hasBlockers: boolean;
    riskLevel: 'low' | 'medium' | 'high';
    confidence: number;
    hasConflicts: boolean;
  }
): { required: boolean; reason?: string } {
  for (const trigger of triggers) {
    switch (trigger.type) {
      case 'always':
        return { required: true, reason: 'Human review always required' };

      case 'blocker':
        if (context.hasBlockers) {
          return { required: true, reason: 'Blockers detected' };
        }
        break;

      case 'high-risk':
        if (context.riskLevel === 'high') {
          return { required: true, reason: 'High risk artifact' };
        }
        break;

      case 'low-confidence':
        if (trigger.threshold !== undefined && context.confidence < trigger.threshold) {
          return { required: true, reason: `Confidence (${context.confidence}) below threshold (${trigger.threshold})` };
        }
        break;

      case 'conflict':
        if (context.hasConflicts) {
          return { required: true, reason: 'Conflicting feedback detected' };
        }
        break;
    }
  }

  return { required: false };
}

/**
 * Create default human review policy
 */
export function createDefaultHumanReviewPolicy(): HumanReviewPolicy {
  return {
    requireFor: [
      { type: 'blocker' },
      { type: 'high-risk' },
      { type: 'low-confidence', threshold: 0.5 }
    ],
    escalationPath: ['owner', 'quality-reviewer', 'stakeholder'],
    approvalCriteria: {
      minApprovals: 1,
      requiredRoles: []
    }
  };
}
