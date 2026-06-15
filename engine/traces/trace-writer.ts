/**
 * Trace Writer
 *
 * Records execution traces for observability and learning.
 */

export interface Trace {
  traceId: string;
  reviewId: string;
  startTime: Date;
  endTime?: Date;
  duration?: number; // in milliseconds
  spans: Span[];
  summary: TraceSummary;
  metadata: TraceMetadata;
}

export interface Span {
  id: string;
  parentSpanId?: string;
  spanName: SpanName;
  startTime: Date;
  endTime?: Date;
  duration?: number;
  status: 'success' | 'error' | 'blocked';
  input?: any;
  output?: any;
  metadata?: SpanMetadata;
  errors?: Error[];
}

export type SpanName =
  | 'intake'
  | 'context-graph'
  | 'review-plan'
  | 'sifter'
  | 'subagent'
  | 'skill'
  | 'hook'
  | 'gate'
  | 'synthesis'
  | 'score'
  | 'report'
  | 'human-review';

export interface SpanMetadata {
  capability?: string;
  version?: string;
  toolsUsed?: string[];
  resourceUsage?: ResourceUsage;
}

export interface ResourceUsage {
  memoryMB?: number;
  tokens?: number;
  cost?: number;
}

export interface TraceSummary {
  totalSpans: number;
  successfulSpans: number;
  failedSpans: number;
  totalDuration: number;
  capabilitiesUsed: string[];
  resourceUsage: ResourceUsage;
}

export interface TraceMetadata {
  artifactId: string;
  artifactType: string;
  destination: string;
  decision: string;
  userId?: string;
}

/**
 * Create a new trace
 */
export function createTrace(
  reviewId: string,
  metadata: TraceMetadata
): Trace {
  return {
    traceId: `trace-${Date.now()}`,
    reviewId,
    startTime: new Date(),
    spans: [],
    summary: {
      totalSpans: 0,
      successfulSpans: 0,
      failedSpans: 0,
      totalDuration: 0,
      capabilitiesUsed: [],
      resourceUsage: {}
    },
    metadata
  };
}

/**
 * Add a span to a trace
 */
export function addSpan(
  trace: Trace,
  span: Omit<Span, 'id' | 'endTime' | 'duration'>
): Trace {
  const newSpan: Span = {
    ...span,
    id: `span-${Date.now()}`,
    endTime: new Date(),
    duration: 0 // placeholder
  };

  // Calculate duration
  if (newSpan.endTime) {
    newSpan.duration = newSpan.endTime.getTime() - newSpan.startTime.getTime();
  }

  // Update summary
  const summary = {
    ...trace.summary,
    totalSpans: trace.summary.totalSpans + 1,
    successfulSpans: newSpan.status === 'success'
      ? trace.summary.successfulSpans + 1
      : trace.summary.successfulSpans,
    failedSpans: newSpan.status === 'error'
      ? trace.summary.failedSpans + 1
      : trace.summary.failedSpans,
    totalDuration: trace.summary.totalDuration + (newSpan.duration || 0),
    capabilitiesUsed: newSpan.metadata?.capability
      ? [...trace.summary.capabilitiesUsed, newSpan.metadata.capability]
      : trace.summary.capabilitiesUsed
  };

  return {
    ...trace,
    spans: [...trace.spans, newSpan],
    summary,
    endTime: new Date(),
    duration: 0 // placeholder
  };
}

/**
 * Finalize a trace
 */
export function finalizeTrace(trace: Trace): Trace {
  const endTime = new Date();
  const duration = endTime.getTime() - trace.startTime.getTime();

  return {
    ...trace,
    endTime,
    duration,
    summary: {
      ...trace.summary,
      totalDuration: duration
    }
  };
}
