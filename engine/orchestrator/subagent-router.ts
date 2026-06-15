/**
 * Subagent Router
 *
 * Routes specific tasks to appropriate subagents.
 */

export interface SubagentRouterInput {
  task: string;
  context: Record<string, unknown>;
}

export interface SubagentRouting {
  subagent: string;
  params: Record<string, unknown>;
}

/**
 * Route to appropriate subagent
 *
 * TODO: Replace with real LLM-based routing
 */
export async function routeSubagent(
  input: SubagentRouterInput
): Promise<SubagentRouting> {
  // Placeholder implementation
  const taskToSubagent: Record<string, string> = {
    'extract-claims': 'claim-extractor',
    'extract-assumptions': 'assumption-extractor',
    'map-evidence': 'evidence-map-builder',
    'validate-metrics': 'metric-validator',
    'map-risks': 'risk-mapper',
    'extract-decision-ask': 'decision-ask-extractor',
    'map-audience': 'audience-mapper',
    'map-dependencies': 'dependency-mapper'
  };

  const subagent = taskToSubagent[input.task];

  if (!subagent) {
    throw new Error(`Unknown task: ${input.task}`);
  }

  return {
    subagent,
    params: input.context
  };
}
