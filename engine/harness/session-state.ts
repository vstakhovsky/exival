/**
 * Session State
 *
 * Manages state for a review session.
 */

export interface SessionState {
  sessionId: string;
  reviewId: string;
  status: 'initializing' | 'running' | 'completed' | 'error';
  startTime: Date;
  endTime?: Date;
  context: SessionContext;
}

export interface SessionContext {
  artifactId: string;
  artifactType: string;
  destination: string;
  decision: string;
  audience: string[];
  plan?: ReviewPlan;
}

/**
 * Create a new session state
 */
export function createSessionState(reviewId: string, context: SessionContext): SessionState {
  return {
    sessionId: `session-${Date.now()}`,
    reviewId,
    status: 'initializing',
    startTime: new Date(),
    context
  };
}

/**
 * Update session status
 */
export function updateSessionStatus(
  state: SessionState,
  status: SessionState['status']
): SessionState {
  return {
    ...state,
    status,
    endTime: status === 'completed' || status === 'error' ? new Date() : undefined
  };
}

interface ReviewPlan {
  // placeholder
}
