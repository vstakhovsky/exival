/**
 * Run Manifest
 *
 * Tracks what was run during a review session.
 */

export interface RunManifest {
  sessionId: string;
  reviewId: string;
  capabilities: CapabilityExecution[];
  timeline: TimelineEvent[];
  summary: ExecutionSummary;
}

export interface CapabilityExecution {
  capabilityId: string;
  type: 'sifter' | 'skill' | 'gate' | 'subagent' | 'hook';
  status: 'success' | 'partial' | 'failure';
  startTime: Date;
  endTime: Date;
  duration: number;
  output?: unknown;
}

export interface TimelineEvent {
  timestamp: Date;
  type: 'start' | 'complete' | 'error';
  capabilityId?: string;
  message: string;
}

export interface ExecutionSummary {
  totalCapabilities: number;
  successfulCapabilities: number;
  failedCapabilities: number;
  totalDuration: number;
  resourceUsage: ResourceUsage;
}

export interface ResourceUsage {
  peakMemoryMB: number;
  totalTokens: number;
  totalCost: number;
}

/**
 * Create a new run manifest
 */
export function createRunManifest(sessionId: string, reviewId: string): RunManifest {
  return {
    sessionId,
    reviewId,
    capabilities: [],
    timeline: [],
    summary: {
      totalCapabilities: 0,
      successfulCapabilities: 0,
      failedCapabilities: 0,
      totalDuration: 0,
      resourceUsage: {
        peakMemoryMB: 0,
        totalTokens: 0,
        totalCost: 0
      }
    }
  };
}

/**
 * Add a capability execution to the manifest
 */
export function addCapabilityExecution(
  manifest: RunManifest,
  execution: CapabilityExecution
): RunManifest {
  return {
    ...manifest,
    capabilities: [...manifest.capabilities, execution],
    summary: {
      ...manifest.summary,
      totalCapabilities: manifest.summary.totalCapabilities + 1,
      successfulCapabilities: execution.status === 'success'
        ? manifest.summary.successfulCapabilities + 1
        : manifest.summary.successfulCapabilities,
      failedCapabilities: execution.status === 'failure'
        ? manifest.summary.failedCapabilities + 1
        : manifest.summary.failedCapabilities,
      totalDuration: manifest.summary.totalDuration + execution.duration
    }
  };
}
