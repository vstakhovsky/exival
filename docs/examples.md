# Examples

This document provides examples of using Exival for various review scenarios.

## Overview

These examples show how to use Exival's CLI and what to expect from reviews.

## CLI Usage

### Basic Review

Review a PRD for leadership approval:

```bash
exival review ./features/customer-onboarding-prd.md \
  --artifact prd \
  --destination leadership-review \
  --audience ceo,cto,cfo \
  --decision prioritize
```

**Output**:

```
Starting review for: customer-onboarding-prd.md

Classification: PRD (confidence: 94%)

Building Work Context Graph...
- Claims found: 15
- Assumptions extracted: 8
- Metrics identified: 5
- Risks identified: 7

Review Plan:
I detected this as a PRD for customer onboarding feature.
I recommend:
  Sifters:
    ✓ CTO Sifter (technical feasibility, execution risk)
    ✓ CFO Sifter (ROI, resource allocation)
    ✓ CPO Sifter (product strategy, user impact)

  Skills:
    ✓ evidence-check (verify claims have evidence)

  Gates:
    ✓ decision-clarity-gate (is the ask clear?)
    ✓ roi-gate (are the economics sound?)
    ✓ execution-realism-gate (is the plan achievable?)

Approve, remove, or add reviewers? [Approve]

Running harness...

[========================================] 100%

CTO Sifter: Complete (1m 23s)
- Technical feasibility: CONCERN
  "Architecture is sound but execution timeline is optimistic"
- Execution risk: HIGH
  "Team has limited experience with ML components"

CFO Sifter: Complete (0m 58s)
- ROI analysis: NEEDS WORK
  "ROI calculation is based on optimistic conversion assumptions"
- Resource allocation: ACCEPTABLE
  "Team allocation is realistic"

CPO Sifter: Complete (1m 05s)
- Product strategy: STRONG
  "Aligns well with Q3 strategic priority of customer retention"
- User impact: CLEAR
  "Benefits to user experience are well articulated"

evidence-check: Complete (0m 32s)
- Claims with evidence: 12/15 (80%)
- Missing evidence for:
  - "Will increase conversion by 25%" (no source provided)
  - "Will reduce support tickets by 40%" (based on anecdotal evidence)

Gate Results:
- decision-clarity-gate: PASS
- roi-gate: PARTIAL (assumptions are optimistic)
- execution-realism-gate: FAIL (timeline is unrealistic)

Readiness Score: 62/100

Dimension Breakdown:
- Executive Clarity: 82 (Strong)
- Business Impact: 88 (Strong)
- Evidence Quality: 65 (Needs Work)
- ROI/Economics: 58 (Needs Work)
- Risk Handling: 60 (Needs Work)
- Execution Realism: 45 (Blocker)
- Technical Reviewability: 78 (Needs Work)
- Production Readiness: 55 (Needs Work)
- Eval Coverage: N/A (no ML components)
- Decision Ask: 92 (Strong)

Primary Score Drivers:
- +20 from Business Impact
- -15 from Execution Realism (timeline issues)
- -12 from ROI/Economics (optimistic assumptions)

Verdict: APPROVE WITH CONDITIONS

Blockers (must fix before approval):
1. Execution timeline is unrealistic
   - Current: 8 weeks
   - Recommended: 12 weeks (based on similar past projects)
   - Action: Revise timeline or reduce scope

2. Key claims lack supporting evidence
   - "Will increase conversion by 25%"
   - "Will reduce support tickets by 40%"
   - Action: Provide data sources or remove claims

Likely Objections:
- CFO: "ROI calculation is too optimistic. Need sensitivity analysis."
- CTO: "Team doesn't have ML experience. This is a risk."

Recommended Fixes:
1. Revise execution timeline to 12 weeks (or reduce scope)
2. Add sensitivity analysis to ROI calculation
3. Provide sources for conversion and support ticket claims
4. Add risk mitigation for ML experience gap (e.g., hire consultant)
5. Add monitoring and rollback plan for production launch

Executive Questions:
- What happens if ML component fails? Can we ship without it?
- What's the contingency if timeline extends beyond Q3?
- How will we measure success after launch?

Trace ID: trace-abc123
Review ID: review-def456

View full trace:
  exival trace view --trace-id trace-abc123
```

### Agent Spec Review

Review an agent specification for AI safety approval:

```bash
exival review ./agents/customer-support-bot.md \
  --artifact agent \
  --destination ai-safety-review \
  --audience cto,vp-engineering,ai-safety-lead \
  --decision approve-for-prod
```

**Output**:

```
Starting review for: customer-support-bot.md

Classification: Agent Specification (confidence: 98%)

Building Work Context Graph...
- Claims found: 8
- Assumptions extracted: 4
- Metrics identified: 3
- Risks identified: 6

Review Plan:
I detected this as an agent specification for customer support bot.
I recommend:
  Sifters:
    ✓ AI Chief Sifter (AI strategy, model selection)
    ✓ AI Validation Sifter (reliability, evals)
    ✓ Security Sifter (data handling, PII)

  Skills:
    ✓ agent-skill-review (completeness check)
    ✓ evidence-check (verify claims)

  Gates:
    ✓ tool-permission-gate (permissions declared?)
    ✓ agent-safety-gate (safety controls in place?)
    ✓ eval-coverage-gate (evals sufficient?)

Approve, remove, or add reviewers? [Approve]

Running harness...

[========================================] 100%

AI Chief Sifter: Complete (1m 45s)
- Model selection: APPROPRIATE
  "Claude 3.5 Sonnet is good choice for customer support"
- Capability fit: STRONG
  "Well-scoped to specific support tasks"

AI Validation Sifter: Complete (2m 12s)
- Hallucination risk: MEDIUM
  "No grounding provided. Bot may hallucinate policies."
- Eval coverage: INSUFFICIENT
  "Only 3 eval cases. Need coverage for edge cases and adversarial inputs."

Security Sifter: Complete (1m 30s)
- Data handling: CONCERN
  "Logs may contain customer PII (emails, names)"
- PII exposure: RISK
  "No redaction strategy for sensitive data in logs"

agent-skill-review: Complete (0m 25s)
- Metadata: PRESENT
- Owner: DEFINED (AI Team)
- Tools: DECLARED
- Evals: INSUFFICIENT (only 3, minimum 10 recommended for prod)
- Examples: PRESENT (2 examples)

evidence-check: Complete (0m 30s)
- Claims with evidence: 5/8 (62%)
- Missing evidence for:
  - "Will reduce support tickets by 30%"
  - "Response time < 2 seconds"
  - "99% uptime"

Gate Results:
- tool-permission-gate: PASS
- agent-safety-gate: PARTIAL (missing output validation)
- eval-coverage-gate: FAIL (only 3 eval cases)

Readiness Score: 55/100

Dimension Breakdown:
- Executive Clarity: 75 (Needs Work)
- Business Impact: 70 (Needs Work)
- Evidence Quality: 58 (Needs Work)
- ROI/Economics: N/A
- Risk Handling: 52 (Needs Work)
- Execution Realism: N/A
- Technical Reviewability: 82 (Strong)
- Production Readiness: 48 (Blocker)
- Eval Coverage: 35 (Blocker)
- Decision Ask: 90 (Strong)

Verdict: REJECT (for production)

Blockers (must fix before production approval):
1. Eval coverage is insufficient for production
   - Current: 3 eval cases
   - Recommended: 20+ eval cases covering:
     * Normal queries
     * Edge cases (typos, ambiguous requests)
     * Adversarial inputs (prompt injection, jailbreaks)
     * Hallucination scenarios
     * Out-of-scope queries

2. No safety controls for hallucination
   - Risk: Bot may provide incorrect information
   - Recommended: Add human review for high-risk queries, confidence scores

3. PII exposure in logs
   - Risk: Customer data in logs violates privacy policy
   - Recommended: Implement PII redaction or anonymization

Likely Objections:
- AI Safety Lead: "Insufficient eval coverage. Can't approve for prod."
- CTO: "No grounding strategy. How do we prevent hallucinations?"

Recommended Fixes:
1. Expand eval suite to 20+ cases (see AI Validation Sifter feedback)
2. Add grounding strategy (e.g., RAG with knowledge base)
3. Implement PII redaction for logs
4. Add human review for high-risk queries
5. Add output validation and confidence scores
6. Create adversarial test suite

Executive Questions:
- What's the rollback plan if the bot starts hallucinating?
- How do we detect when the bot is providing wrong information?
- What's the escalation path for unresolved queries?

Cannot approve for production. Consider approving for sandbox/pilot instead?
[Re-submit as pilot request]

Trace ID: trace-xyz789
Review ID: review-uvw456
```

## Canvas Fixes

After a review, you can use the Canvas to fix issues:

```bash
exival canvas open --review-id review-def456
```

The Canvas shows:
- Original artifact on the left
- Issues highlighted in context
- Suggested fixes on the right
- Real-time score updates as you make changes

**Example Canvas Session**:

```
Opening Canvas for review-def456...

Current Readiness Score: 62/100

Issue #1: Execution timeline is unrealistic (Blocker)
Location: Line 45
Current: "Timeline: 8 weeks"
Suggested Fix: "Timeline: 12 weeks (based on similar past projects)"
[Apply Fix] [Edit Manually] [Dismiss]

> Applying Fix...
✓ Fix applied
Readiness Score updated: 62 → 68/100

Issue #2: Missing evidence for conversion claim (Blocker)
Location: Line 12
Current: "Will increase conversion by 25%"
Suggested Fix: "Will increase conversion by 25% (based on A/B test of similar feature, see experiment-exp-123)"
[Apply Fix] [Edit Manually] [Dismiss]

> Applying Fix...
✓ Fix applied
Readiness Score updated: 68 → 74/100

Issue #3: Optimistic ROI assumptions (Needs Work)
Location: Line 23
Current: "ROI: 3 months (based on 25% conversion increase)"
Suggested Fix: "ROI: 3-6 months (sensitivity analysis: 3 months at 25%, 6 months at 15%)"
[Apply Fix] [Edit Manually] [Dismiss]

> Applying Fix...
✓ Fix applied
Readiness Score updated: 74 → 79/100

All blockers addressed. New score: 79/100
Verdict: APPROVE (was APPROVE WITH CONDITIONS)

Save changes? [Yes]
Artifact updated: customer-onboarding-prd-revised.md
Re-run review? [Yes]

Running review with revised artifact...
Readiness Score: 79/100
Verdict: APPROVE

Review complete. Ready for leadership review.
```

## Review Plan Editing

You can edit the review plan before running it:

```bash
exival review ./prd.md \
  --artifact prd \
  --destination leadership-review \
  --audience ceo,cto,cfo \
  --decision prioritize \
  --edit-plan
```

**Interactive Plan Editor**:

```
Proposed Review Plan:

Sifters:
  [1] CTO Sifter (technical feasibility, execution risk)
  [2] CFO Sifter (ROI, resource allocation)
  [3] CPO Sifter (product strategy, user impact)

Skills:
  [4] evidence-check (verify claims have evidence)

Gates:
  [5] decision-clarity-gate (is the ask clear?)
  [6] roi-gate (are the economics sound?)
  [7] execution-realism-gate (is the plan achievable?)

Actions:
  [a]dd reviewer    [r]emove reviewer    [e]dit reviewer instructions
  [A]pprove plan   [q]uit

> a
Add reviewer (sifter/skill/gate): sifter
Available Sifters:
  cto (already selected)
  cfo (already selected)
  cpo (already selected)
  security
  ai-chief
  ai-validation
  ops
> security
Added Security Sifter (security risks, data handling)

> r
Remove reviewer (number): 3
Removed CPO Sifter

> A
Plan approved. Running review...
```

## Trace Inspection

Inspect traces to understand how decisions were made:

```bash
exival trace view --trace-id trace-abc123
```

**Trace Output**:

```
Trace: trace-abc123
Review: review-def456
Duration: 15m 23s

Span Timeline:
  [00:00] intake (45s) - Classified as PRD (94% confidence)
  [00:45] context-graph (1m 45s) - Built graph with 15 claims, 8 assumptions
  [02:30] review-plan (45s) - Generated plan with 3 Sifters, 1 skill, 3 gates
  [03:15] cto-sifter (1m 23s) - Identified timeline concerns
  [04:38] cfo-sifter (58s) - Found ROI assumptions optimistic
  [05:36] cpo-sifter (1m 5s) - Confirmed strong product strategy
  [06:41] evidence-check (32s) - Found 3 claims without evidence
  [07:13] decision-clarity-gate (15s) - PASS
  [07:28] roi-gate (22s) - PARTIAL (optimistic assumptions)
  [07:50] execution-realism-gate (18s) - FAIL (unrealistic timeline)
  [08:08] synthesis (2m 15s) - Combined all feedback
  [10:23] scoring (25s) - Calculated Readiness Score: 62/100
  [10:48] reporting (4m 35s) - Generated Readiness Report

Tool Usage:
  - claude-api: 125,000 tokens ($0.75)

Resource Usage:
  - Peak memory: 512MB
  - Duration: 15m 23s

Capability Performance:
  - CTO Sifter: Identified 2 concerns (1 blocker)
  - CFO Sifter: Identified 1 concern (1 partial)
  - CPO Sifter: No concerns

Download trace:
  exival trace download --trace-id trace-abc123 --output trace.json
```

## Batch Reviews

Review multiple artifacts at once:

```bash
exival review-batch ./features/*.md \
  --artifact prd \
  --destination leadership-review \
  --audience ceo,cto,cfo \
  --decision prioritize
```

**Output**:

```
Reviewing 5 PRDs...

[1/5] customer-onboarding-prd.md
  Readiness Score: 62/100
  Verdict: APPROVE WITH CONDITIONS
  Time: 15m 23s

[2/5] new-pricing-prd.md
  Readiness Score: 78/100
  Verdict: APPROVE
  Time: 12m 45s

[3/5] api-v2-prd.md
  Readiness Score: 45/100
  Verdict: REJECT
  Time: 18m 10s

[4/5] mobile-app-redesign-prd.md
  Readiness Score: 85/100
  Verdict: APPROVE
  Time: 14m 20s

[5/5] analytics-dashboard-prd.md
  Readiness Score: 58/100
  Verdict: APPROVE WITH CONDITIONS
  Time: 16m 05s

Batch Summary:
  Total: 5
  Approve: 2
  Approve with Conditions: 2
  Reject: 1
  Average Score: 65.6/100
  Total Time: 1h 16m 43s

View detailed results:
  exival review results --batch batch-abc123
```

## Next Steps

- See [review-flow.md](review-flow.md) for the complete review flow
- See [scoring-model.md](scoring-model.md) for scoring details
- See [user-flow.md](user-flow.md) for user-facing flow

---

**Examples**: Real-world usage patterns, expected outputs, and workflows.
