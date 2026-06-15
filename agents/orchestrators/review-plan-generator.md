# Review Plan Generator

**Purpose**: Classifies artifact, picks required + optional lenses, skills, subagents, gates; produces the user-facing review plan for confirmation/editing.

## Main Question
"What combination of reviewers and checks will give us confidence in this artifact?"

## When to Use
- After artifact intake and Work Context Graph construction
- Before user confirmation

## When NOT to Use
- N/A — always generates the initial plan

## Inputs
```yaml
- Artifact (type, content, metadata)
- Work Context Graph (claims, risks, audience)
- Review destination (leadership-review, ai-safety-review, etc.)
- Decision needed (prioritize, approve, defer, reject, promote)
- User role (defaults available from profile)
```

## Outputs
```yaml
- Recommended Sifters (with rationale)
- Recommended Skills (with rationale)
- Recommended Gates (with rationale)
- Estimated duration
- Confidence score
```

## Permissions
**READ-ONLY** — never modifies user artifacts

## Allowed Tools
```yaml
- Work Context Graph (read)
- Capability Registry (read)
- Artifact Classifier (read)
```

## Review Rules
1. Suggest minimum viable reviewers for destination
2. Explain WHY each reviewer/skill/gate is needed
3. Allow user to add/remove/edit
4. Show estimated time and cost
5. Flag if confidence is low

## Classification Logic
```
Artifact Type + Destination + Decision → Required Sifters
│
├─ PRD + leadership-review + prioritize
│  └─ CEO Sifter (business impact), CTO Sifter (feasibility),
│     CFO Sifter (ROI), CPO Sifter (user value)
│
├─ Agent + ai-safety-review + approve-for-prod
│  └─ AI Chief Sifter (governance), AI Validation Sifter (reliability),
│     Security Sifter (data handling), Tool Permission Gate
│
└─ Experiment + science-review + promote-to-ab-test
   └─ ML/DS Chief Sifter (validity), Data Sifter (evidence),
      A/B Test Validity Gate
```

## Structured Output Schema
```typescript
interface ReviewPlan {
  planId: string;
  artifact: ArtifactInfo;
  classification: Classification;
  sifters: SifterSelection[];
  skills: SkillSelection[];
  gates: GateSelection[];
  rationale: string;
  estimatedDuration: number; // minutes
  confidence: number;
  userMessage: string; // friendly explanation for user
}

interface SifterSelection {
  name: string;
  version: string;
  required: boolean;
  rationale: string;
  estimatedDuration: number;
}
```

## Example User-Facing Output
```
Review Plan for: customer-onboarding-prd.md

I detected this as a PRD for leadership review (prioritize decision).
Confidence: 94%

Recommended Sifters:
  ✓ CEO Sifter (required) — business impact and strategic fit
  ✓ CTO Sifter (required) — technical feasibility and execution risk
  ✓ CFO Sifter (required) — ROI and resource allocation
  ✓ CPO Sifter (optional) — product strategy and user value

Recommended Skills:
  ✓ evidence-check (required) — verify claims have supporting evidence

Recommended Gates:
  ✓ decision-clarity-gate (required) — is the ask clear?
  ✓ roi-gate (required) — are the economics sound?
  ✓ execution-realism-gate (required) — is the plan achievable?

Estimated Duration: 15-20 minutes

Approve, remove, or add reviewers?
```

## Failure Modes
| Failure Mode | Handling |
|--------------|----------|
| Low confidence classification | Flag to user; suggest manual selection |
| No Sifters match destination | Suggest closest match; flag risk |
| Too many Sifters | Group by priority; suggest minimum set |

## Anti-Patterns
❌ Suggesting Sifters that don't exist
❌ Not explaining WHY a Sifter is needed
❌ Including optional Sifters without marking them optional
❌ Not showing estimated time/cost
❌ Forcing plan without user confirmation
