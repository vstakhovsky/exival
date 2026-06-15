/**
 * Work Context Graph
 *
 * The Work Context Graph is a structured representation of everything
 * known about an artifact, including claims, assumptions, evidence,
 * metrics, risks, and more.
 */

export interface WorkContextGraph {
  artifactId: string;
  artifactType: string;
  claims: Claim[];
  assumptions: Assumption[];
  evidence: EvidenceMap;
  metrics: MetricMap;
  risks: RiskMap;
  decisionAsk: DecisionAsk | null;
  audience: AudienceMap;
  dependencies: DependencyMap;
  metadata: WorkContextMetadata;
}

export interface Claim {
  id: string;
  statement: string;
  sourceLocation?: string; // Reference to location in artifact
  confidence: number;
  supportedBy: string[]; // IDs of evidence items
  contradictedBy: string[]; // IDs of evidence items
  tags: string[];
}

export interface Assumption {
  id: string;
  statement: string;
  type: 'stated' | 'unstated';
  criticality: 'low' | 'medium' | 'high' | 'critical';
  validated: boolean;
  validationMethod?: string;
}

export interface EvidenceMap {
  items: EvidenceItem[];
  claimEvidenceMap: Record<string, string[]>; // claim ID -> evidence IDs
}

export interface EvidenceItem {
  id: string;
  type: 'data' | 'document' | 'experiment' | 'expert' | 'anecdote';
  source: string;
  credibility: 'high' | 'medium' | 'low';
  relevance: 'high' | 'medium' | 'low';
  summary: string;
  claimsSupported: string[]; // Claim IDs
  date?: Date;
}

export interface MetricMap {
  metrics: Metric[];
  sources: Record<string, string>; // metric name -> data source
}

export interface Metric {
  name: string;
  definition: string;
  currentValue?: number;
  targetValue?: number;
  unit?: string;
  source?: string;
  timeframe?: string;
  confidence: number;
}

export interface RiskMap {
  risks: Risk[];
  mitigations: Record<string, Mitigation[]>; // risk ID -> mitigations
}

export interface Risk {
  id: string;
  category: 'technical' | 'security' | 'business' | 'operational' | 'legal';
  description: string;
  likelihood: 'very-low' | 'low' | 'medium' | 'high' | 'very-high';
  impact: 'very-low' | 'low' | 'medium' | 'high' | 'very-high';
  severity: 'low' | 'medium' | 'high' | 'critical';
  owner?: string;
}

export interface Mitigation {
  strategy: string;
  effectiveness: 'high' | 'medium' | 'low';
  status: 'planned' | 'in-progress' | 'complete';
  owner?: string;
}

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
  roi?: string;
}

export interface AudienceMap {
  primary: Stakeholder[];
  secondary: Stakeholder[];
  decisionMakers: Stakeholder[];
}

export interface Stakeholder {
  role: string;
  name?: string;
  concerns: string[];
  interests: string[];
  influence: 'low' | 'medium' | 'high';
}

export interface DependencyMap {
  dependencies: Dependency[];
  blockers: Blocker[];
}

export interface Dependency {
  id: string;
  name: string;
  type: 'artifact' | 'capability' | 'resource' | 'team';
  status: 'available' | 'unavailable' | 'partial';
  criticality: 'low' | 'medium' | 'high' | 'critical';
  description: string;
}

export interface Blocker {
  id: string;
  description: string;
  type: 'technical' | 'resource' | 'decision' | 'external';
  severity: 'low' | 'medium' | 'high' | 'critical';
  resolution?: string;
  estimatedResolution?: Date;
}

export interface WorkContextMetadata {
  createdAt: Date;
  updatedAt: Date;
  version: string;
  confidence: number; // Overall confidence in the graph
  completeness: number; // How complete the graph is (0-1)
  sources: string[]; // Data sources used to build the graph
}

/**
 * Build a Work Context Graph from artifact content
 *
 * TODO: Replace with real LLM-based extraction
 */
export async function buildWorkContextGraph(
  artifactId: string,
  artifactType: string,
  content: string
): Promise<WorkContextGraph> {
  // Placeholder implementation
  return {
    artifactId,
    artifactType,
    claims: [],
    assumptions: [],
    evidence: {
      items: [],
      claimEvidenceMap: {}
    },
    metrics: {
      metrics: [],
      sources: {}
    },
    risks: {
      risks: [],
      mitigations: {}
    },
    decisionAsk: null,
    audience: {
      primary: [],
      secondary: [],
      decisionMakers: []
    },
    dependencies: {
      dependencies: [],
      blockers: []
    },
    metadata: {
      createdAt: new Date(),
      updatedAt: new Date(),
      version: '0.1.0',
      confidence: 0.5,
      completeness: 0.3,
      sources: []
    }
  };
}

/**
 * Merge two Work Context Graphs
 */
export function mergeWorkContextGraphs(
  graph1: WorkContextGraph,
  graph2: WorkContextGraph
): WorkContextGraph {
  // Placeholder implementation
  return graph1;
}

/**
 * Validate a Work Context Graph
 */
export function validateWorkContextGraph(
  graph: WorkContextGraph
): { valid: boolean; issues: string[] } {
  const issues: string[] = [];

  if (!graph.artifactId) {
    issues.push('Artifact ID is missing');
  }

  if (!graph.artifactType) {
    issues.push('Artifact type is missing');
  }

  if (graph.metadata.confidence < 0.3) {
    issues.push(`Graph confidence is low (${graph.metadata.confidence})`);
  }

  return {
    valid: issues.length === 0,
    issues
  };
}
