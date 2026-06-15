/**
 * Trace Summary
 *
 * Generates summaries of traces for quick understanding.
 */

import { Trace } from './trace-writer';

export interface TraceSummary {
  traceId: string;
  reviewId: string;
  duration: string;
  status: 'success' | 'partial' | 'failure';
  keyMetrics: KeyMetrics;
  capabilities: string[];
  issues: string[];
  recommendations: string[];
}

export interface KeyMetrics {
  totalSpans: number;
  successfulSpans: number;
  failedSpans: number;
  successRate: number;
  avgSpanDuration: string;
  totalCost: number;
}

/**
 * Generate a trace summary
 */
export function generateTraceSummary(trace: Trace): TraceSummary {
  const status = determineStatus(trace);
  const keyMetrics = calculateKeyMetrics(trace);
  const capabilities = trace.summary.capabilitiesUsed;
  const issues = identifyIssues(trace);
  const recommendations = generateRecommendations(trace, issues);

  return {
    traceId: trace.traceId,
    reviewId: trace.reviewId,
    duration: formatDuration(trace.duration || 0),
    status,
    keyMetrics,
    capabilities,
    issues,
    recommendations
  };
}

function determineStatus(trace: Trace): 'success' | 'partial' | 'failure' {
  if (trace.summary.failedSpans === 0) return 'success';
  if (trace.summary.failedSpans < trace.summary.totalSpans / 2) return 'partial';
  return 'failure';
}

function calculateKeyMetrics(trace: Trace): KeyMetrics {
  const avgSpanDuration = trace.summary.totalSpans > 0
    ? trace.summary.totalDuration / trace.summary.totalSpans
    : 0;

  return {
    totalSpans: trace.summary.totalSpans,
    successfulSpans: trace.summary.successfulSpans,
    failedSpans: trace.summary.failedSpans,
    successRate: trace.summary.totalSpans > 0
      ? (trace.summary.successfulSpans / trace.summary.totalSpans) * 100
      : 100,
    avgSpanDuration: formatDuration(avgSpanDuration),
    totalCost: trace.summary.resourceUsage.cost || 0
  };
}

function identifyIssues(trace: Trace): string[] {
  const issues: string[] = [];

  // Check for failed spans
  if (trace.summary.failedSpans > 0) {
    issues.push(`${trace.summary.failedSpans} span${trace.summary.failedSpans === 1 ? '' : 's'} failed`);
  }

  // Check for slow spans
  const slowThreshold = 60000; // 1 minute
  const slowSpans = trace.spans.filter(s => (s.duration || 0) > slowThreshold);
  if (slowSpans.length > 0) {
    issues.push(`${slowSpans.length} span${slowSpans.length === 1 ? '' : 's'} exceeded 1 minute`);
  }

  // Check for high resource usage
  const memory = trace.summary.resourceUsage.memoryMB || 0;
  if (memory > 1024) {
    issues.push(`High memory usage: ${memory} MB`);
  }

  return issues;
}

function generateRecommendations(trace: Trace, issues: string[]): string[] {
  const recommendations: string[] = [];

  if (issues.length === 0) {
    recommendations.push('Review executed successfully with no issues');
    return recommendations;
  }

  // Generate recommendations based on issues
  for (const issue of issues) {
    if (issue.includes('failed')) {
      recommendations.push('Review failed spans and improve error handling');
    }
    if (issue.includes('exceeded 1 minute')) {
      recommendations.push('Consider optimizing slow operations or running them in parallel');
    }
    if (issue.includes('memory')) {
      recommendations.push('Investigate memory usage and consider streaming or batching');
    }
  }

  return recommendations;
}

function formatDuration(ms: number): string {
  if (ms < 1000) return `${Math.round(ms)}ms`;
  if (ms < 60000) return `${(ms / 1000).toFixed(1)}s`;
  if (ms < 3600000) return `${Math.floor(ms / 60000)}m ${Math.round((ms % 60000) / 1000)}s`;
  return `${Math.floor(ms / 3600000)}h ${Math.floor((ms % 3600000) / 60000)}m`;
}
