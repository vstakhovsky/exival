# Review Flow

This document describes the end-to-end flow of a review in Exival, from creation to completion.

## Overview

The review flow is a structured process that ensures artifacts are thoroughly validated before being approved for their intended destination. The flow balances automation with human judgment, ensuring efficiency while maintaining quality.

## End-to-End Flow

```
┌─────────────────────────────────────────────────────────────────┐
│ 1. User Creates Review                                          │
└──────────────────────────────────────────┬──────────────────────┘
                                           │
                                           ▼
┌─────────────────────────────────────────────────────────────────┐
│ 2. Specify Role, Upload/Describe Artifact                      │
└──────────────────────────────────────────┬──────────────────────┘
                                           │
                                           ▼
┌─────────────────────────────────────────────────────────────────┐
│ 3. Specify Audience + Decision Needed                           │
└──────────────────────────────────────────┬──────────────────────┘
                                           │
                                           ▼
┌─────────────────────────────────────────────────────────────────┐
│ 4. Classify Artifact                                            │
└──────────────────────────────────────────┬──────────────────────┘
                                           │
                                           ▼
┌─────────────────────────────────────────────────────────────────┐
│ 5. Build Work Context Graph                                     │
└──────────────────────────────────────────┬──────────────────────┘
                                           │
                                           ▼
┌─────────────────────────────────────────────────────────────────┐
│ 6. Propose Review Plan                                          │
└──────────────────────────────────────────┬──────────────────────┘
                                           │
                                           ▼
┌─────────────────────────────────────────────────────────────────┐
│ 7. User Confirms/Edits Plan                                      │
└──────────────────────────────────────────┬──────────────────────┘
                                           │
                                           ▼
┌─────────────────────────────────────────────────────────────────┐
│ 8. Run Harness                                                   │
│    - Execute Sifters                                             │
│    - Execute Subagents                                          │
│    - Execute Skills                                              │
│    - Execute Hooks                                               │
│    - Execute Gates                                               │
└──────────────────────────────────────────┬──────────────────────┘
                                           │
                                           ▼
┌─────────────────────────────────────────────────────────────────┐
│ 9. Calculate Readiness Score                                    │
└──────────────────────────────────────────┬──────────────────────┘
                                           │
                                           ▼
┌─────────────────────────────────────────────────────────────────┐
│ 10. Synthesize Readiness Report                                 │
└──────────────────────────────────────────┬──────────────────────┘
                                           │
                                           ▼
┌─────────────────────────────────────────────────────────────────┐
│ 11. Fix in Canvas (Optional)                                    │
└──────────────────────────────────────────┬──────────────────────┘
                                           │
                                           ▼
┌─────────────────────────────────────────────────────────────────┐
│ 12. Record Trace                                                │
└──────────────────────────────────────────┬──────────────────────┘
                                           │
                                           ▼
┌─────────────────────────────────────────────────────────────────┐
│ 13. Update Evals Dataset                                        │
└─────────────────────────────────────────────────────────────────┘
```

## Detailed Steps

### Step 1: User Creates Review

**User Action**: Create a new review in Siftmark.

**What Happens**:
- User selects their role (CEO, CTO, CFO, VP Engineering, Staff Engineer, etc.)
- Role determines what review options are available and what defaults are applied

**Example**:
> "I'm the VP Engineering reviewing a new agent specification"

### Step 2: Specify Role, Upload/Describe Artifact

**User Action**: Upload the artifact or describe it.

**What Happens**:
- User uploads a file (PRD, slide deck, code, etc.) or provides a URL
- OR user describes the artifact in natural language
- Intake module begins processing the artifact

**Example**:
> "Upload this PRD: `./features/customer-onboarding-prd.md`"

### Step 3: Specify Audience + Decision Needed

**User Action**: Specify who needs to review this and what decision is needed.

**What Happens**:
- User selects the audience (CEO, CTO, CFO, CPO, Board, etc.)
- User specifies the decision (prioritize, approve, defer, reject, promote)
- Orchestrator uses these to select appropriate Sifters and gates

**Example**:
> "Audience: CEO, CTO, CFO. Decision: Prioritize for Q3 roadmap"

### Step 4: Classify Artifact

**System Action**: Intake module classifies the artifact.

**What Happens**:
- Artifact classifier determines artifact type (PRD, agent spec, experiment, etc.)
- Metadata extractor pulls out key information (owner, version, date, tags)
- Classification confidence is calculated
- Low-confidence classifications are flagged for user confirmation

**Example**:
> "Detected: PRD for customer onboarding feature. Confidence: 92%"

### Step 5: Build Work Context Graph

**System Action**: Context module builds a structured understanding.

**What Happens**:
- Claim extractor identifies all claims in the artifact
- Assumption extractor identifies stated and unstated assumptions
- Evidence map links claims to supporting evidence
- Metric map extracts and validates metrics
- Risk map identifies and categorizes risks
- Decision ask extractor clarifies what decision is needed
- Audience mapper identifies relevant stakeholders
- Dependency mapper identifies dependencies and blockers

**Output**: A Work Context Graph that structures everything known about the artifact.

### Step 6: Propose Review Plan

**System Action**: Orchestrator proposes a review plan.

**What Happens**:
- Review plan generator analyzes artifact type, destination, and decision
- Reviewer router selects appropriate Sifters
- Skill router selects relevant skills
- Gate router selects applicable gates
- Plan is assembled with rationale for each component

**Example Review Plan Copy**:

> **Review Plan for: Customer Onboarding PRD**
>
> I detected this as a **vibe-coded prototype for pilot rollout**. I recommend:
>
> **Sifters:**
> - CTO Sifter (technical feasibility, architecture)
> - Security Sifter (data handling, PII concerns)
> - AI Chief Sifter (if AI components are planned)
> - CFO Sifter (resource allocation, ROI)
> - CPO Sifter (product strategy, user value)
>
> **Skills:**
> - prototype-review (assess prototype completeness)
> - evidence-check (validate claims have evidence)
>
> **Gates:**
> - production-readiness-gate (is this ready for pilot?)
> - decision-clarity-gate (is the ask clear?)
> - security-gate (are security risks addressed?)
>
> **Approve, remove, or add reviewers:**
>
> [ ] Approve this plan
> [ ] Remove specific reviewers
> [ ] Add additional reviewers
> [ ] Request different plan

### Step 7: User Confirms/Edits Plan

**User Action**: User reviews the plan and makes changes.

**What Happens**:
- User can approve the plan as-is
- User can remove specific Sifters, skills, or gates
- User can add additional reviewers
- User can request a different plan
- Orchestrator updates the plan based on user feedback

**Example**:
> "Remove the CFO Sifter (we have budget already). Add the Ops Sifter (we need to assess monitoring). Approve the rest."

### Step 8: Run Harness

**System Action**: Validation harness executes the plan.

**What Happens**:
1. **Session Setup**: Harness creates a session with proper state management
2. **Permission Enforcement**: All tool uses are checked against declared permissions
3. **Context Scope**: Each component receives only the context it needs
4. **Stop Conditions**: Resource limits and error conditions are enforced
5. **Sifter Execution**: Each Sifter runs and provides feedback
6. **Subagent Execution**: Subagents execute narrow tasks and return results
7. **Skill Execution**: Skills apply their procedures and checklists
8. **Hook Execution**: Hooks enforce lifecycle checks
9. **Gate Execution**: Gates evaluate quality criteria and return status

**Execution Model**:
- Some components run in parallel (when independent)
- Some components run sequentially (when dependent)
- Execution is monitored for errors and timeouts
- Results are collected as they complete

### Step 9: Calculate Readiness Score

**System Action**: Scoring module calculates the Readiness Score.

**What Happens**:
- Each dimension is scored (0–100)
- Dimension status is determined (strong/needs_work/blocker)
- Point deltas are calculated to show what affected the score most
- Final Readiness Score (0–100) is calculated as a weighted average

**10 Dimensions**:
1. Executive Clarity (0–100)
2. Business Impact (0–100)
3. Evidence Quality (0–100)
4. ROI/Economics (0–100)
5. Risk Handling (0–100)
6. Execution Realism (0–100)
7. Technical Reviewability (0–100)
8. Production Readiness (0–100)
9. Eval Coverage (0–100)
10. Decision Ask (0–100)

**Example**:
> "Readiness Score: 68/100
>
> Strong dimensions: Business Impact (85), Executive Clarity (82)
> Needs work: Evidence Quality (65), Risk Handling (62)
> Blockers: Execution Realism (45), Eval Coverage (40)
>
> Primary drivers: -15 points from Execution Realism, -12 points from Eval Coverage"

### Step 10: Synthesize Readiness Report

**System Action**: Chief synthesizer creates the final report.

**What Happens**:
- All Sifter feedback is aggregated and prioritized
- Objections are ranked by severity and audience
- Blockers are identified and explained
- Recommended fixes are generated
- Executive questions are formulated
- Trace ID is assigned

**Readiness Report Contents**:
- Artifact metadata (type, audience, decision)
- Selected Sifters, skills, gates
- Readiness Score with dimension breakdown
- Verdict (approve/approve_with_conditions/reject)
- Blockers (must-fix items)
- Likely objections (by audience)
- Recommended fixes
- Executive questions
- Fix checklist
- Trace ID

### Step 11: Fix in Canvas (Optional)

**User Action**: User can fix issues in an interactive canvas.

**What Happens**:
- User opens the Canvas UI
- Issues are highlighted in context
- Suggested fixes are available
- User can apply fixes or make custom edits
- Readiness Score updates in real-time as changes are made
- Version history tracks all revisions

**Example**:
> "The Canvas is open. I'm applying the suggested fix for the missing threat model. The Readiness Score increased from 68 to 74."

### Step 12: Record Trace

**System Action**: Trace module records the execution.

**What Happens**:
- All execution details are recorded
- Spans are created for each component
- Timing and resource usage are captured
- Trace is stored for audit and learning

**Trace Contents**:
- Intake span (classification, metadata)
- Context graph span (extractors)
- Review plan span (generation, confirmation)
- Sifter spans (one per Sifter)
- Subagent spans (one per subagent)
- Skill spans (one per skill)
- Hook spans (one per hook)
- Gate spans (one per gate)
- Synthesis span (chief synthesizer)
- Score span (calculation details)
- Report span (generation)
- Human review span (if applicable)

### Step 13: Update Evals Dataset

**System Action**: Results are added to the evals dataset.

**What Happens**:
- The review is logged with its outcome
- Trace data is linked to the review
- Capability performance is updated
- Patterns are analyzed for learning

**What This Enables**:
- Measure which capabilities are most effective
- Identify where failures cluster
- Detect patterns that predict success
- Improve quality gates over time

## Example: Full PRD Review

Here's a complete example of a PRD review flow:

```
1. User (VP Engineering) creates a review
2. Uploads: ./features/ai-customer-support.md
3. Audience: CTO, CFO, VP Engineering. Decision: Approve for Q3 roadmap
4. Classified: PRD with AI components. Confidence: 89%
5. Work Context Graph built:
   - 12 claims identified
   - 8 assumptions extracted
   - 5 metrics found
   - 7 risks identified
6. Review Plan proposed:
   - Sifters: CTO, CFO, AI Chief, AI Validation, Security
   - Skills: agent-skill-review, evidence-check
   - Gates: production-readiness, security, tool-permission
7. User edits: Remove CFO Sifter, add Ops Sifter
8. Harness runs: All Sifters execute, skills apply, gates check
9. Readiness Score calculated: 72/100
10. Readiness Report synthesized:
    - Verdict: Approve with conditions
    - 2 blockers identified
    - 5 likely objections
    - 8 recommended fixes
11. User opens Canvas, applies 3 fixes
12. Trace recorded: trace-abc123
13. Evals dataset updated with results
```

## Next Steps

- See [user-flow.md](user-flow.md) for user-facing flow details
- See [scoring-model.md](scoring-model.md) for scoring methodology
- See [quality-gates.md](quality-gates.md) for gate specifications

---

**Review Flow**: From creation to decision, with transparency at every step.
