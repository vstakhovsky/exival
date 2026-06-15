/**
 * Review Plan Generator
 *
 * Generates review plans based on artifact type, destination, and decision.
 * The plan specifies which Sifters, skills, and gates to run.
 */

export interface ReviewPlan {
  planId: string;
  artifactId: string;
  artifactType: string;
  destination: string;
  decision: string;
  sifters: SelectedSifter[];
  skills: SelectedSkill[];
  gates: SelectedGate[];
  rationale: string;
  estimatedDuration: number; // in minutes
  confidence: number;
}

export interface SelectedSifter {
  name: string;
  version: string;
  rationale: string;
  capabilities: string[];
}

export interface SelectedSkill {
  name: string;
  version: string;
  rationale: string;
  procedures: string[];
}

export interface SelectedGate {
  name: string;
  version: string;
  rationale: string;
  criteria: string[];
}

export interface ReviewPlanInput {
  artifactId: string;
  artifactType: string;
  destination: string;
  decision: string;
  audience: string[];
  riskProfile: 'low' | 'medium' | 'high';
  context: {
    claims: number;
    assumptions: number;
    risks: number;
  };
}

/**
 * Generate a review plan
 *
 * TODO: Replace with real LLM-based plan generation
 */
export async function generateReviewPlan(
  input: ReviewPlanInput
): Promise<ReviewPlan> {
  // Placeholder implementation
  const planId = `plan-${Date.now()}`;

  // Select sifters based on artifact type and destination
  const sifters = selectSifters(input);

  // Select skills based on artifact type
  const skills = selectSkills(input);

  // Select gates based on destination and decision
  const gates = selectGates(input);

  // Generate rationale
  const rationale = generatePlanRationale(input, sifters, skills, gates);

  return {
    planId,
    artifactId: input.artifactId,
    artifactType: input.artifactType,
    destination: input.destination,
    decision: input.decision,
    sifters,
    skills,
    gates,
    rationale,
    estimatedDuration: calculateEstimatedDuration(sifters, skills, gates),
    confidence: 0.8
  };
}

function selectSifters(input: ReviewPlanInput): SelectedSifter[] {
  // Placeholder implementation
  const sifters: SelectedSifter[] = [];

  // Always add CTO Sifter for technical artifacts
  if (['agent', 'code', 'rollout-plan'].includes(input.artifactType)) {
    sifters.push({
      name: 'cto-sifter',
      version: '1.0.0',
      rationale: 'Review technical feasibility and execution risk',
      capabilities: ['feasibility', 'architecture', 'execution']
    });
  }

  // Add CFO Sifter for business decisions
  if (['prd', 'rollout-plan'].includes(input.artifactType)) {
    sifters.push({
      name: 'cfo-sifter',
      version: '1.0.0',
      rationale: 'Review ROI and economic assumptions',
      capabilities: ['roi', 'economics', 'resource-allocation']
    });
  }

  // Add Security Sifter for security-related destinations
  if (input.destination === 'security-review' || input.destination === 'ai-safety-review') {
    sifters.push({
      name: 'security-sifter',
      version: '1.0.0',
      rationale: 'Review security risks and data handling',
      capabilities: ['security', 'privacy', 'compliance']
    });
  }

  return sifters;
}

function selectSkills(input: ReviewPlanInput): SelectedSkill[] {
  // Placeholder implementation
  const skills: SelectedSkill[] = [];

  // Always add evidence-check
  skills.push({
    name: 'evidence-check',
    version: '1.0.0',
    rationale: 'Verify claims have supporting evidence',
    procedures: ['extract-claims', 'map-evidence', 'validate-sources']
  });

  return skills;
}

function selectGates(input: ReviewPlanInput): SelectedGate[] {
  // Placeholder implementation
  const gates: SelectedGate[] = [];

  // Always check decision clarity
  gates.push({
    name: 'decision-clarity-gate',
    version: '1.0.0',
    rationale: 'Ensure the decision ask is clear and well-formed',
    criteria: ['decision-type-defined', 'context-provided', 'alternatives-considered']
  });

  return gates;
}

function generatePlanRationale(
  input: ReviewPlanInput,
  sifters: SelectedSifter[],
  skills: SelectedSkill[],
  gates: SelectedGate[]
): string {
  return `I detected this as a ${input.artifactType} for ${input.destination}. ` +
    `I recommend ${sifters.length} Sifter${sifters.length === 1 ? '' : 's'}, ` +
    `${skills.length} skill${skills.length === 1 ? '' : 's'}, and ` +
    `${gates.length} gate${gates.length === 1 ? '' : 's'}.`;
}

function calculateEstimatedDuration(
  sifters: SelectedSifter[],
  skills: SelectedSkill[],
  gates: SelectedGate[]
): number {
  // Rough estimate: 2 minutes per sifter, 1 minute per skill, 0.5 minutes per gate
  return sifters.length * 2 + skills.length * 1 + gates.length * 0.5;
}
