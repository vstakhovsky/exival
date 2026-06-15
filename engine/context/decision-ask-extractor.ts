/**
 * Decision Ask Extractor
 *
 * Extracts and structures the decision being requested.
 */

export interface DecisionAsk {
  type: 'prioritize' | 'approve' | 'defer' | 'reject' | 'promote';
  context: string;
  alternatives: Alternative[];
  criteria: string[];
  urgency: 'low' | 'medium' | 'high' | 'critical';
}

export interface Alternative {
  name: string;
  description: string;
  pros: string[];
  cons: string[];
}

export interface DecisionAskInput {
  content: string;
  artifactId: string;
}

/**
 * Extract decision ask from artifact content
 *
 * TODO: Replace with real LLM-based extraction
 */
export async function extractDecisionAsk(
  input: DecisionAskInput
): Promise<DecisionAsk | null> {
  // Placeholder implementation
  return null;
}
