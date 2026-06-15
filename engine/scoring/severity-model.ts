/**
 * Severity Model
 *
 * Determines severity of issues found during review.
 */

export type Severity = 'low' | 'medium' | 'high' | 'critical';

export interface IssueSeverity {
  issue: string;
  severity: Severity;
  rationale: string;
}

/**
 * Determine severity of an issue
 *
 * TODO: Implement real severity assessment
 */
export function determineSeverity(
  issue: string,
  context: {
    artifactType: string;
    destination: string;
    riskProfile: 'low' | 'medium' | 'high';
  }
): Severity {
  // Placeholder implementation
  if (issue.includes('security') || issue.includes('PII') || issue.includes('privacy')) {
    return 'critical';
  }

  if (issue.includes('timeline') || issue.includes('resource')) {
    return 'high';
  }

  if (issue.includes('evidence') || issue.includes('assumption')) {
    return 'medium';
  }

  return 'low';
}

/**
 * Categorize issues by severity
 */
export function categorizeIssuesBySeverity(
  issues: string[]
): Record<Severity, string[]> {
  const categorized: Record<Severity, string[]> = {
    low: [],
    medium: [],
    high: [],
    critical: []
  };

  for (const issue of issues) {
    const severity = determineSeverity(issue, {
      artifactType: 'unknown',
      destination: 'unknown',
      riskProfile: 'medium'
    });

    categorized[severity].push(issue);
  }

  return categorized;
}
