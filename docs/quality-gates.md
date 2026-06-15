# Quality Gates

This document describes the 16 quality gates that evaluate whether an artifact meets the bar for its intended destination.

## Overview

Quality gates are pass/partial/fail/blocker checks that determine if an artifact is ready to proceed. Each gate has specific criteria and evaluates a different aspect of readiness.

## Gate Statuses

- **Pass**: Artifact meets the criteria. No concerns.
- **Partial**: Artifact partially meets the criteria. Some concerns but not blocking.
- **Fail**: Artifact does not meet the criteria. Significant issues.
- **Blocker**: Artifact has a critical issue that prevents it from proceeding.

## The 16 Gates

### 1. Evidence Gate

**Purpose**: Verify that claims have supporting evidence.

**Input**: Work Context Graph with claims and evidence map.

**Output**:
```typescript
{
  status: 'pass' | 'partial' | 'fail' | 'blocker',
  claims: number,
  claimsWithEvidence: number,
  claimsWithoutEvidence: string[],
  missingEvidence: Claim[]
}
```

**Criteria**:
- **Pass**: All major claims have supporting evidence.
- **Partial**: Most claims have evidence, but some minor claims don't.
- **Fail**: Many claims lack evidence.
- **Blocker**: Critical claims (business impact, ROI, safety) have no evidence.

**Recommended Fixes**:
- "Add supporting evidence for claims: X, Y, Z"
- "Cite sources for data points: A, B, C"
- "Remove unsubstantiated claims or provide evidence"

### 2. ROI Gate

**Purpose**: Verify that ROI analysis is sound and justified.

**Input**: Work Context Graph with cost-benefit analysis.

**Output**:
```typescript
{
  status: 'pass' | 'partial' | 'fail' | 'blocker',
  hasROIAnalysis: boolean,
  assumptionsValid: boolean,
  costsQuantified: boolean,
  benefitsQuantified: boolean,
  issues: string[]
}
```

**Criteria**:
- **Pass**: ROI analysis is comprehensive with realistic assumptions. Costs and benefits are quantified.
- **Partial**: ROI analysis exists but some assumptions are questionable.
- **Fail**: ROI analysis is weak or incomplete.
- **Blocker**: No ROI analysis for a decision that requires it.

**Recommended Fixes**:
- "Provide ROI analysis with quantified costs and benefits"
- "Justify assumptions: X, Y, Z"
- "Consider opportunity costs"

### 3. Security Gate

**Purpose**: Verify that security risks are identified and addressed.

**Input**: Work Context Graph with risk map and security design.

**Output**:
```typescript
{
  status: 'pass' | 'partial' | 'fail' | 'blocker',
  hasThreatModel: boolean,
  securityRisksIdentified: boolean,
  mitigationsDefined: boolean,
  dataHandlingClear: boolean,
  issues: string[]
}
```

**Criteria**:
- **Pass**: Threat model exists, security risks are identified, mitigations are defined.
- **Partial**: Security risks are identified but mitigations are incomplete.
- **Fail**: Security risks are not adequately addressed.
- **Blocker**: No security consideration for a system that handles sensitive data.

**Recommended Fixes**:
- "Add threat model identifying security risks"
- "Define mitigations for risks: X, Y, Z"
- "Clarify data handling and storage"

### 4. Production Readiness Gate

**Purpose**: Verify that the artifact is ready for production deployment.

**Input**: Work Context Graph with rollout plan and monitoring strategy.

**Output**:
```typescript
{
  status: 'pass' | 'partial' | 'fail' | 'blocker',
  hasMonitoring: boolean,
  hasAlerting: boolean,
  hasRollback: boolean,
  hasTesting: boolean,
  issues: string[]
}
```

**Criteria**:
- **Pass**: Monitoring, alerting, rollback, and testing are comprehensive.
- **Partial**: Production readiness is planned but incomplete.
- **Fail**: Production readiness is inadequate.
- **Blocker**: No production readiness for a production deployment.

**Recommended Fixes**:
- "Define monitoring strategy with metrics and dashboards"
- "Add rollback procedure"
- "Expand testing coverage"

### 5. Eval Coverage Gate

**Purpose**: Verify that AI/ML components have comprehensive evals.

**Input**: Work Context Graph with eval reports and test coverage.

**Output**:
```typescript
{
  status: 'pass' | 'partial' | 'fail' | 'blocker',
  hasEvals: boolean,
  coverageSufficient: boolean,
  statisticalValidity: boolean,
  edgeCasesCovered: boolean,
  issues: string[]
}
```

**Criteria**:
- **Pass**: Comprehensive evals with statistical validity and edge case coverage.
- **Partial**: Evals exist but coverage is incomplete.
- **Fail**: Evals are inadequate.
- **Blocker**: No evals for AI/ML components.

**Recommended Fixes**:
- "Add eval cases covering dimensions: X, Y, Z"
- "Perform power analysis to ensure statistical validity"
- "Add edge case testing for scenarios: A, B"

### 6. Decision Clarity Gate

**Purpose**: Verify that the decision ask is clear and well-formed.

**Input**: Work Context Graph with decision ask.

**Output**:
```typescript
{
  status: 'pass' | 'partial' | 'fail' | 'blocker',
  decisionClear: boolean,
  contextProvided: boolean,
  alternativesConsidered: boolean,
  issues: string[]
}
```

**Criteria**:
- **Pass**: Decision is clear, context is provided, alternatives are discussed.
- **Partial**: Decision is clear but context or alternatives are missing.
- **Fail**: Decision ask is vague or incomplete.
- **Blocker**: Decision ask is not well-formed.

**Recommended Fixes**:
- "Clarify the decision being requested"
- "Provide context on why this decision is needed"
- "Discuss alternatives and their trade-offs"

### 7. Executive Narrative Gate

**Purpose**: Verify that the artifact tells a coherent story for executives.

**Input**: Artifact and Work Context Graph.

**Output**:
```typescript
{
  status: 'pass' | 'partial' | 'fail' | 'blocker',
  narrativeCoherent: boolean,
  executiveFriendly: boolean,
  jargonExplained: boolean,
  issues: string[]
}
```

**Criteria**:
- **Pass**: Coherent narrative, executive-friendly language, jargon is explained.
- **Partial**: Narrative exists but some jargon is not explained.
- **Fail**: Narrative is unclear or too technical.
- **Blocker**: No clear narrative for executive audience.

**Recommended Fixes**:
- "Add executive summary explaining what and why"
- "Define technical terms and acronyms"
- "Structure as a coherent story"

### 8. Ownership Gate

**Purpose**: Verify that ownership is clear and assigned.

**Input**: Artifact metadata and Work Context Graph.

**Output**:
```typescript
{
  status: 'pass' | 'partial' | 'fail' | 'blocker',
  ownerAssigned: boolean,
  responsibilitiesClear: boolean,
  contactProvided: boolean,
  issues: string[]
}
```

**Criteria**:
- **Pass**: Owner is assigned, responsibilities are clear, contact info is provided.
- **Partial**: Owner is assigned but responsibilities are vague.
- **Fail**: Ownership is unclear.
- **Blocker**: No owner assigned.

**Recommended Fixes**:
- "Assign an owner for this artifact"
- "Define owner's responsibilities"
- "Provide contact information"

### 9. Rollout Gate

**Purpose**: Verify that rollout is planned and safe.

**Input**: Work Context Graph with rollout plan.

**Output**:
```typescript
{
  status: 'pass' | 'partial' | 'fail' | 'blocker',
  hasRolloutPlan: boolean,
  phasedRollout: boolean,
  monitoringDefined: boolean,
  rollbackPlanned: boolean,
  issues: string[]
}
```

**Criteria**:
- **Pass**: Phased rollout, monitoring, and rollback are planned.
- **Partial**: Rollout is planned but some elements are missing.
- **Fail**: Rollout plan is inadequate.
- **Blocker**: No rollout plan for a production deployment.

**Recommended Fixes**:
- "Define phased rollout strategy"
- "Add monitoring for each phase"
- "Define rollback procedure"

### 10. Data Quality Gate

**Purpose**: Verify that data is reliable and well-sourced.

**Input**: Work Context Graph with evidence map and data sources.

**Output**:
```typescript
{
  status: 'pass' | 'partial' | 'fail' | 'blocker',
  dataReliable: boolean,
  sourcesCited: boolean,
  dataRecent: boolean,
  methodologyClear: boolean,
  issues: string[]
}
```

**Criteria**:
- **Pass**: Data is reliable, sources are cited, data is recent, methodology is clear.
- **Partial**: Data is mostly reliable but some sources are missing.
- **Fail**: Data quality is questionable.
- **Blocker**: Critical data points are unreliable or missing.

**Recommended Fixes**:
- "Cite sources for all data points"
- "Verify data recency and relevance"
- "Clarify data collection methodology"

### 11. ML Validation Gate

**Purpose**: Verify that ML components are properly validated.

**Input**: Work Context Graph with ML experiment reports.

**Output**:
```typescript
{
  status: 'pass' | 'partial' | 'fail' | 'blocker',
  hasValidation: boolean,
  resultsReproducible: boolean,
  methodologySound: boolean,
  overfittingChecked: boolean,
  issues: string[]
}
```

**Criteria**:
- **Pass**: Comprehensive validation, reproducible results, sound methodology, overfitting checks.
- **Partial**: Validation exists but some elements are missing.
- **Fail**: Validation is inadequate.
- **Blocker**: No validation for ML components.

**Recommended Fixes**:
- "Add validation set and report metrics"
- "Ensure reproducibility with seed and version info"
- "Check for overfitting with cross-validation"

### 12. AB Test Validity Gate

**Purpose**: Verify that A/B tests are statistically valid.

**Input**: Work Context Graph with A/B test reports.

**Output**:
```typescript
{
  status: 'pass' | 'partial' | 'fail' | 'blocker',
  hasPowerAnalysis: boolean,
  sampleSizeAdequate: boolean,
  randomizationValid: boolean,
  significanceCorrect: boolean,
  issues: string[]
}
```

**Criteria**:
- **Pass**: Power analysis performed, sample size adequate, randomization valid, significance correct.
- **Partial**: Most statistical validity checks pass but some are questionable.
- **Fail**: Statistical validity is inadequate.
- **Blocker**: No statistical validity for an A/B test.

**Recommended Fixes**:
- "Perform power analysis to determine sample size"
- "Verify randomization procedure"
- "Use appropriate significance level"

### 13. Tool Permission Gate

**Purpose**: Verify that tools have proper permission declarations.

**Input**: Agent/skill specifications with tool declarations.

**Output**:
```typescript
{
  status: 'pass' | 'partial' | 'fail' | 'blocker',
  toolsDeclared: boolean,
  permissionsSpecified: boolean,
  risksIdentified: boolean,
  issues: string[]
}
```

**Criteria**:
- **Pass**: All tools are declared, permissions are specified, risks are identified.
- **Partial**: Tools are declared but permissions are incomplete.
- **Fail**: Tool permissions are inadequately specified.
- **Blocker**: Tools are used without permission declarations.

**Recommended Fixes**:
- "Declare all tools used by this capability"
- "Specify required permissions for each tool"
- "Identify potential risks of tool usage"

### 14. Agent Safety Gate

**Purpose**: Verify that agents have appropriate safety controls.

**Input**: Agent specifications.

**Output**:
```typescript
{
  status: 'pass' | 'partial' | 'fail' | 'blocker',
  hasConstraints: boolean,
  hasHumanReview: boolean,
  hasOutputChecks: boolean,
  hasRateLimiting: boolean,
  issues: string[]
}
```

**Criteria**:
- **Pass**: Safety constraints, human review, output checks, and rate limiting are in place.
- **Partial**: Some safety controls exist but not all.
- **Fail**: Safety controls are inadequate.
- **Blocker**: No safety controls for an agent.

**Recommended Fixes**:
- "Add safety constraints to agent specification"
- "Implement human review for high-risk actions"
- "Add output validation checks"

### 15. Skill Quality Gate

**Purpose**: Verify that skills meet quality standards.

**Input**: Skill definitions.

**Output**:
```typescript
{
  status: 'pass' | 'partial' | 'fail' | 'blocker',
  hasExamples: boolean,
  hasAntiExamples: boolean,
  hasEvals: boolean,
  hasQualityReviewer: boolean,
  issues: string[]
}
```

**Criteria**:
- **Pass**: Examples, anti-examples, evals, and quality reviewer are defined.
- **Partial**: Some quality elements are missing.
- **Fail**: Quality standards are not met.
- **Blocker**: Critical quality elements are missing.

**Recommended Fixes**:
- "Add example inputs and outputs"
- "Add anti-examples for edge cases"
- "Add eval cases (minimum 3 required)"

### 16. Human Review Gate

**Purpose**: Determine if human review is required.

**Input**: Artifact metadata and gate results.

**Output**:
```typescript
{
  status: 'pass' | 'partial' | 'fail' | 'blocker',
  humanReviewRequired: boolean,
  reviewerIdentified: boolean,
  reviewCriteria: string[],
  issues: string[]
}
```

**Criteria**:
- **Pass**: No human review required (automated checks suffice).
- **Partial**: Human review recommended but not required.
- **Fail**: Human review required but not planned.
- **Blocker**: Human review is required but not configured.

**Recommended Fixes**:
- "Identify required human reviewer"
- "Define review criteria"
- "Schedule human review"

## Gate Execution Order

Gates execute in this order (when all are applicable):

1. Decision Clarity Gate (fail fast if decision is unclear)
2. Ownership Gate (fail fast if no owner)
3. Evidence Gate (check if claims have support)
4. Data Quality Gate (check if data is reliable)
5. ROI Gate (check if economics are sound)
6. Security Gate (check if risks are addressed)
7. Tool Permission Gate (check if tools are declared)
8. Agent Safety Gate (check if agents are safe)
9. Skill Quality Gate (check if skills meet standards)
10. ML Validation Gate (check if ML is validated)
11. AB Test Validity Gate (check if tests are valid)
12. Eval Coverage Gate (check if evals are comprehensive)
13. Executive Narrative Gate (check if story is coherent)
14. Production Readiness Gate (check if ready for prod)
15. Rollout Gate (check if rollout is planned)
16. Human Review Gate (determine if human review needed)

## Gate Selection

Not all gates run for every artifact. Gate selection is based on:

- **Artifact type**: Agent specs require Agent Safety Gate; experiments require ML Validation Gate
- **Destination**: Production deployments require Production Readiness Gate
- **Decision type**: Approve decisions require more gates than defer decisions
- **Risk profile**: High-risk artifacts require more gates

## Next Steps

- See [scoring-model.md](scoring-model.md) for scoring methodology
- See [review-flow.md](review-flow.md) for how gates fit into the review flow

---

**Quality Gates**: 16 gates, pass/partial/fail/blocker, comprehensive coverage.
