/**
 * Readiness Report Schema
 *
 * Schema for the final readiness report.
 */

export interface ReadinessReport {
  // Artifact metadata
  artifactId: string;
  artifactType: string;
  destination: string;
  decision: string;
  audience: string[];

  // Review configuration
  sifters: string[];
  skills: string[];
  gates: string[];

  // Readiness Score
  readinessScore: number;
  verdict: 'approve' | 'approve_with_conditions' | 'reject';

  // Dimension breakdown
  dimensions: DimensionResult[];

  // Issues and fixes
  blockers: Blocker[];
  objections: Objection[];
  recommendedFixes: RecommendedFix[];

  // Executive-facing content
  executiveQuestions: ExecutiveQuestion[];
  nextSteps: NextStep[];

  // Observability
  traceId: string;
  reviewId: string;
  timestamp: Date;
}

export interface DimensionResult {
  name: string;
  score: number;
  status: 'strong' | 'needs_work' | 'blocker';
  explanation: string;
}

export interface Blocker {
  id: string;
  description: string;
  severity: 'high' | 'critical';
  source: string; // which sifter/gate identified it
  mustFix: boolean;
}

export interface Objection {
  audience: string;
  concern: string;
  likelihood: 'low' | 'medium' | 'high';
  mitigation: string;
}

export interface RecommendedFix {
  issue: string;
  fix: string;
  priority: 'high' | 'medium' | 'low';
  effort: 'low' | 'medium' | 'high';
}

export interface ExecutiveQuestion {
  question: string;
  context: string;
  suggestedAnswer?: string;
}

export interface NextStep {
  action: string;
  owner?: string;
  deadline?: Date;
}

/**
 * Generate a readiness report from review results
 *
 * TODO: Implement real report generation
 */
export function generateReadinessReport(
  results: ReviewResults
): ReadinessReport {
  return {
    artifactId: results.artifactId,
    artifactType: results.artifactType,
    destination: results.destination,
    decision: results.decision,
    audience: results.audience,
    sifters: results.sifters,
    skills: results.skills,
    gates: results.gates,
    readinessScore: results.readinessScore,
    verdict: results.verdict,
    dimensions: results.dimensions,
    blockers: results.blockers,
    objections: results.objections,
    recommendedFixes: results.recommendedFixes,
    executiveQuestions: results.executiveQuestions,
    nextSteps: [],
    traceId: results.traceId,
    reviewId: results.reviewId,
    timestamp: new Date()
  };
}

interface ReviewResults {
  artifactId: string;
  artifactType: string;
  destination: string;
  decision: string;
  audience: string[];
  sifters: string[];
  skills: string[];
  gates: string[];
  readinessScore: number;
  verdict: string;
  dimensions: DimensionResult[];
  blockers: Blocker[];
  objections: Objection[];
  recommendedFixes: RecommendedFix[];
  executiveQuestions: ExecutiveQuestion[];
  traceId: string;
  reviewId: string;
}
