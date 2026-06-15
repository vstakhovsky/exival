/**
 * Blocker Schema
 *
 * Schema for blockers identified during review.
 */

export interface Blocker {
  id: string;
  title: string;
  description: string;
  severity: 'high' | 'critical';
  category: string;
  source: string; // which capability identified this
  mustFixBefore: string; // e.g., "production", "approval"
  fix: BlockerFix;
  estimatedEffort?: string;
}

export interface BlockerFix {
  description: string;
  steps: string[];
  resources?: string[];
}

/**
 * Create a blocker
 */
export function createBlocker(
  title: string,
  description: string,
  severity: Blocker['severity'],
  source: string,
  fix: BlockerFix
): Blocker {
  return {
    id: `blocker-${Date.now()}`,
    title,
    description,
    severity,
    category: categorizeBlocker(description),
    source,
    mustFixBefore: determineFixThreshold(severity),
    fix,
    estimatedEffort: estimateEffort(description)
  };
}

function categorizeBlocker(description: string): string {
  const lower = description.toLowerCase();

  if (lower.includes('security') || lower.includes('privacy')) return 'security';
  if (lower.includes('timeline') || lower.includes('resource')) return 'execution';
  if (lower.includes('evidence') || lower.includes('data')) return 'evidence';
  if (lower.includes('monitoring') || lower.includes('rollback')) return 'operations';
  if (lower.includes('eval') || lower.includes('test')) return 'validation';

  return 'general';
}

function determineFixThreshold(severity: Blocker['severity']): string {
  return severity === 'critical' ? 'any-proceed' : 'approval';
}

function estimateEffort(description: string): string {
  const lower = description.toLowerCase();

  if (lower.includes('add monitoring') || lower.includes('add alerting')) return 'low';
  if (lower.includes('rewrite') || lower.includes('redesign')) return 'high';
  if (lower.includes('revise') || lower.includes('update')) return 'medium';

  return 'medium';
}
