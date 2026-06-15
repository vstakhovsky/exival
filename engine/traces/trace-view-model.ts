/**
 * Trace View Model
 *
 * View model for displaying traces.
 */

import { Trace, Span } from './trace-writer';

export interface TraceViewModel {
  traceId: string;
  reviewId: string;
  duration: string;
  timeline: TimelineView[];
  summary: SummaryView;
  capabilities: CapabilityView[];
  errors: ErrorView[];
}

export interface TimelineView {
  spanId: string;
  name: string;
  start: number; // offset from trace start in ms
  duration: number; // in ms
  status: 'success' | 'error' | 'blocked';
  depth: number; // for nested visualization
}

export interface SummaryView {
  totalDuration: string;
  totalSpans: number;
  successfulSpans: number;
  failedSpans: number;
  successRate: number;
  resourceUsage: ResourceUsageView;
}

export interface ResourceUsageView {
  memory: string;
  tokens: number;
  cost: string;
}

export interface CapabilityView {
  capability: string;
  spans: number;
  totalDuration: string;
  successRate: number;
  avgDuration: string;
}

export interface ErrorView {
  spanId: string;
  spanName: string;
  error: string;
  timestamp: Date;
}

/**
 * Create view model from trace
 */
export function createTraceViewModel(trace: Trace): TraceViewModel {
  const timeline = createTimeline(trace);
  const summary = createSummary(trace);
  const capabilities = createCapabilityViews(trace);
  const errors = createErrorViews(trace);

  return {
    traceId: trace.traceId,
    reviewId: trace.reviewId,
    duration: formatDuration(trace.duration || 0),
    timeline,
    summary,
    capabilities,
    errors
  };
}

function createTimeline(trace: Trace): TimelineView[] {
  const startTime = trace.startTime.getTime();

  return trace.spans.map(span => {
    const parentSpan = span.parentSpanId
      ? trace.spans.find(s => s.id === span.parentSpanId)
      : undefined;
    const depth = parentSpan ? getDepth(trace, parentSpan.id) + 1 : 0;

    return {
      spanId: span.id,
      name: span.spanName,
      start: span.startTime.getTime() - startTime,
      duration: span.duration || 0,
      status: span.status,
      depth
    };
  });
}

function getDepth(trace: Trace, spanId: string): number {
  const span = trace.spans.find(s => s.id === spanId);
  if (!span || !span.parentSpanId) return 0;
  return 1 + getDepth(trace, span.parentSpanId);
}

function createSummary(trace: Trace): SummaryView {
  const successRate = trace.summary.totalSpans > 0
    ? (trace.summary.successfulSpans / trace.summary.totalSpans) * 100
    : 100;

  return {
    totalDuration: formatDuration(trace.summary.totalDuration),
    totalSpans: trace.summary.totalSpans,
    successfulSpans: trace.summary.successfulSpans,
    failedSpans: trace.summary.failedSpans,
    successRate,
    resourceUsage: {
      memory: `${trace.summary.resourceUsage.memoryMB || 0} MB`,
      tokens: trace.summary.resourceUsage.tokens || 0,
      cost: `$${(trace.summary.resourceUsage.cost || 0).toFixed(2)}`
    }
  };
}

function createCapabilityViews(trace: Trace): CapabilityView[] {
  const capabilityMap = new Map<string, {
    spans: number;
    totalDuration: number;
    successes: number;
  }>();

  for (const span of trace.spans) {
    const capability = span.metadata?.capability;
    if (!capability) continue;

    const existing = capabilityMap.get(capability) || {
      spans: 0,
      totalDuration: 0,
      successes: 0
    };

    existing.spans++;
    existing.totalDuration += span.duration || 0;
    if (span.status === 'success') existing.successes++;

    capabilityMap.set(capability, existing);
  }

  return Array.from(capabilityMap.entries()).map(([capability, data]) => ({
    capability,
    spans: data.spans,
    totalDuration: formatDuration(data.totalDuration),
    successRate: data.spans > 0 ? (data.successes / data.spans) * 100 : 100,
    avgDuration: formatDuration(data.totalDuration / data.spans)
  }));
}

function createErrorViews(trace: Trace): ErrorView[] {
  const errors: ErrorView[] = [];

  for (const span of trace.spans) {
    if (span.errors && span.errors.length > 0) {
      for (const error of span.errors) {
        errors.push({
          spanId: span.id,
          spanName: span.spanName,
          error: error.message || String(error),
          timestamp: span.startTime
        });
      }
    }
  }

  return errors;
}

function formatDuration(ms: number): string {
  if (ms < 1000) return `${ms}ms`;
  if (ms < 60000) return `${(ms / 1000).toFixed(1)}s`;
  if (ms < 3600000) return `${Math.floor(ms / 60000)}m ${Math.round((ms % 60000) / 1000)}s`;
  return `${Math.floor(ms / 3600000)}h ${Math.floor((ms % 3600000) / 60000)}m`;
}
