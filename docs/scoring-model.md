# Scoring Model

This document describes the 10-dimensional scoring model used to calculate the Readiness Score.

## Overview

The Readiness Score is a 0–100 score that represents an artifact's readiness for its intended destination. It aggregates 10 dimensions, each scored independently, then combines them using a weighted average.

## The 10 Dimensions

### 1. Executive Clarity (0–100)

**What it measures**: How clear and comprehensible the artifact is to non-technical stakeholders.

**Scoring criteria**:
- **90–100 (Strong)**: Non-technical stakeholders can easily understand the purpose, approach, and implications. Jargon is explained. Acronyms are defined.
- **70–89 (Needs Work)**: Mostly clear, but some technical concepts are not explained. Some jargon is used without definition.
- **50–69 (Needs Work)**: Significant technical depth is assumed. Non-technical stakeholders would struggle to understand key points.
- **0–49 (Blocker)**: Artifact is incomprehensible to non-technical stakeholders. Heavy jargon, no explanations.

**Example evidence**:
- "PRD explains why this feature matters to customers in business terms"
- "Technical approach is summarized without implementation details"
- "Acronyms are defined on first use"

**Common blockers**:
- Unexplained technical jargon
- Missing business context
- No explanation of why this matters

### 2. Business Impact (0–100)

**What it measures**: How compelling the business case is and how clearly value is articulated.

**Scoring criteria**:
- **90–100 (Strong)**: Clear articulation of business value, customer impact, and strategic alignment. Quantified benefits where possible.
- **70–89 (Needs Work)**: Business case is clear but not compelling. Benefits are vague or not quantified.
- **50–69 (Needs Work)**: Weak business case. Benefits are assumed, not demonstrated.
- **0–49 (Blocker)**: No clear business case. Why this matters is not explained.

**Example evidence**:
- "Feature will increase conversion by 15% (based on A/B test results)"
- "Reduces support tickets by 30% (current baseline: 500/month)"
- "Aligns with Q3 strategic priority of customer retention"

**Common blockers**:
- No business case articulated
- Benefits are assumed, not demonstrated
- No connection to strategic priorities

### 3. Evidence Quality (0–100)

**What it measures**: How well claims are supported by evidence and how credible that evidence is.

**Scoring criteria**:
- **90–100 (Strong)**: All major claims are supported by credible evidence. Sources are cited. Evidence is recent and relevant.
- **70–89 (Needs Work)**: Most claims are supported, but some evidence is weak or missing. Sources are inconsistent.
- **50–69 (Needs Work)**: Many claims lack evidence. Evidence is anecdotal or dated.
- **0–49 (Blocker)**: Major claims are unsupported. No evidence provided.

**Example evidence**:
- "Claim: 'Customers want this feature' → Evidence: 'Interviews with 20 customers, 17 requested it'"
- "Claim: 'This will improve performance' → Evidence: 'Load test showing 40% improvement'"
- "Claim: 'No security risks' → Evidence: 'Security review completed, no critical findings'"

**Common blockers**:
- Major claims without evidence
- Reliance on anecdotal evidence
- Dated or irrelevant sources

### 4. ROI/Economics (0–100)

**What it measures**: How sound the economic analysis is and whether ROI is justified.

**Scoring criteria**:
- **90–100 (Strong)**: Clear ROI analysis with realistic assumptions. Costs and benefits are quantified. Opportunity costs are considered.
- **70–89 (Needs Work)**: ROI analysis exists but some assumptions are unrealistic. Costs or benefits are not fully quantified.
- **50–69 (Needs Work)**: Weak ROI analysis. Assumptions are not justified. Costs or benefits are vague.
- **0–49 (Blocker)**: No ROI analysis. Economics are not considered.

**Example evidence**:
- "Development cost: 4 engineer-months. ROI: 6 months (based on support cost reduction)"
- "Benefit: $500k/year in reduced support costs. Cost: $200k/year in infrastructure. Net: $300k/year"
- "Opportunity cost: Delays Feature X by 2 weeks. Justified by higher ROI."

**Common blockers**:
- No ROI analysis
- Unrealistic assumptions
- Missing opportunity cost consideration

### 5. Risk Handling (0–100)

**What it measures**: How well risks are identified, assessed, and mitigated.

**Scoring criteria**:
- **90–100 (Strong)**: Comprehensive risk identification. Clear mitigation strategies. Contingency plans in place.
- **70–89 (Needs Work)**: Major risks identified but some mitigations are weak. Contingency plans are vague.
- **50–69 (Needs Work)**: Some risks identified but many are missing. Mitigations are not well thought out.
- **0–49 (Blocker)**: Risks are not identified or addressed.

**Example evidence**:
- "Risk: Model hallucinations → Mitigation: Human review for all outputs, evals quarterly"
- "Risk: Integration failures → Mitigation: Phased rollout, feature flags, rollback plan"
- "Risk: Performance degrades → Mitigation: Load testing, monitoring, autoscaling"

**Common blockers**:
- No risk assessment
- Major risks not identified
- No mitigation strategies

### 6. Execution Realism (0–100)

**What it measures**: How realistic the execution plan is and whether timelines and resources are achievable.

**Scoring criteria**:
- **90–100 (Strong)**: Realistic timelines based on similar past work. Resources are allocated appropriately. Dependencies are identified.
- **70–89 (Needs Work)**: Timelines are optimistic but achievable with adjustments. Some dependencies are missing.
- **50–69 (Needs Work)**: Timelines are unrealistic. Resources are not properly allocated. Dependencies are not identified.
- **0–49 (Blocker)**: Execution plan is not feasible.

**Example evidence**:
- "Timeline: 8 weeks (based on similar feature that took 6 weeks)"
- "Team: 2 engineers (both available, no conflicting priorities)"
- "Dependencies: API team delivers new endpoint by week 4 (confirmed)"

**Common blockers**:
- Unrealistic timelines
- Resource conflicts not addressed
- Dependencies not identified

### 7. Technical Reviewability (0–100)

**What it measures**: How well the artifact can be technically validated and reviewed.

**Scoring criteria**:
- **90–100 (Strong)**: Technical details are sufficient for review. Architecture is clear. Trade-offs are discussed.
- **70–89 (Needs Work)**: Technical details are present but some areas are vague. Trade-offs are not discussed.
- **50–69 (Needs Work)**: Technical details are missing or insufficient. Architecture is not clear.
- **0–49 (Blocker)**: Cannot be technically reviewed.

**Example evidence**:
- "Architecture diagram shows components and data flows"
- "Trade-off discussion: Chose approach A over B because X, Y, Z"
- "Technical specs are linked for each component"

**Common blockers**:
- Insufficient technical detail
- No architecture documentation
- No discussion of trade-offs

### 8. Production Readiness (0–100)

**What it measures**: How ready the artifact is for production deployment.

**Scoring criteria**:
- **90–100 (Strong)**: Monitoring, alerting, rollback, and incident response are planned. Testing is comprehensive.
- **70–89 (Needs Work)**: Monitoring and alerting are planned but incomplete. Testing is adequate.
- **50–69 (Needs Work)**: Monitoring is not planned. Testing is minimal. Rollback is not considered.
- **0–49 (Blocker)**: Not production ready.

**Example evidence**:
- "Monitoring: Metrics for latency, error rate, success rate (dashboard linked)"
- "Rollback: Feature flag allows instant disable (docs linked)"
- "Testing: Unit tests (85% coverage), integration tests, load tests"

**Common blockers**:
- No monitoring plan
- No rollback strategy
- Inadequate testing

### 9. Eval Coverage (0–100)

**What it measures**: How comprehensive the evaluation coverage is for AI/ML components.

**Scoring criteria**:
- **90–100 (Strong)**: Comprehensive evals covering all major scenarios. Statistical validity is ensured. Coverage is quantified.
- **70–89 (Needs Work)**: Evals cover major scenarios but some edge cases are missing. Statistical validity is adequate.
- **50–69 (Needs Work)**: Evals are incomplete. Edge cases are not tested. Statistical validity is questionable.
- **0–49 (Blocker)**: No evals or evals are insufficient.

**Example evidence**:
- "Evals: 500 test cases covering 12 dimensions (accuracy, safety, fairness, etc.)"
- "Statistical validity: 95% confidence, power analysis performed"
- "Coverage: 90% of documented user journeys tested"

**Common blockers**:
- No evals
- Inadequate test coverage
- Statistical validity issues

### 10. Decision Ask (0–100)

**What it measures**: How clear and well-formed the decision request is.

**Scoring criteria**:
- **90–100 (Strong)**: Decision ask is clear and specific. Context is provided. Alternatives are discussed.
- **70–89 (Needs Work)**: Decision ask is clear but context is limited. Alternatives are not discussed.
- **50–69 (Needs Work)**: Decision ask is vague. Context is missing.
- **0–49 (Blocker)**: Decision ask is not well-formed.

**Example evidence**:
- "Decision: Approve for Q3 roadmap prioritization"
- "Context: Competing Feature A (ROI: 3 months) vs. Feature B (ROI: 6 months)"
- "Alternatives considered: (1) Build in-house, (2) Buy vendor, (3) Defer to Q4"

**Common blockers**:
- Unclear decision ask
- Missing context
- No alternatives considered

## Score Calculation

### Dimension Status

Each dimension receives a status:
- **Strong**: 80–100, no significant concerns
- **Needs Work**: 50–79, some concerns that should be addressed
- **Blocker**: 0–49, critical issues that must be addressed

### Final Readiness Score

The final Readiness Score is a weighted average of the 10 dimensions:

```
Readiness Score = (Σ (dimension_score × weight)) / Σ weights
```

**Default weights** (can be customized by destination):
- Executive Clarity: 1.0
- Business Impact: 1.2
- Evidence Quality: 1.5
- ROI/Economics: 1.2
- Risk Handling: 1.3
- Execution Realism: 1.0
- Technical Reviewability: 1.0
- Production Readiness: 1.3
- Eval Coverage: 1.5
- Decision Ask: 1.0

### Point Deltas

Point deltas show which dimensions most affected the final score:

```
Point Delta = (dimension_score - final_score) × weight
```

Positive deltas mean the dimension helped the score.
Negative deltas mean the dimension hurt the score.

## Example Calculation

**Artifact**: Customer Onboarding PRD

**Dimension Scores**:
- Executive Clarity: 85 (Strong)
- Business Impact: 82 (Strong)
- Evidence Quality: 65 (Needs Work)
- ROI/Economics: 78 (Needs Work)
- Risk Handling: 62 (Needs Work)
- Execution Realism: 75 (Needs Work)
- Technical Reviewability: 80 (Strong)
- Production Readiness: 55 (Needs Work)
- Eval Coverage: 40 (Blocker)
- Decision Ask: 88 (Strong)

**Weighted Sum**:
= (85 × 1.0) + (82 × 1.2) + (65 × 1.5) + (78 × 1.2) + (62 × 1.3) + (75 × 1.0) + (80 × 1.0) + (55 × 1.3) + (40 × 1.5) + (88 × 1.0)
= 85 + 98.4 + 97.5 + 93.6 + 80.6 + 75 + 80 + 71.5 + 60 + 88
= 829.6

**Total Weights**: 1.0 + 1.2 + 1.5 + 1.2 + 1.3 + 1.0 + 1.0 + 1.3 + 1.5 + 1.0 = 12

**Final Score**: 829.6 / 12 = **69.1**

**Point Deltas** (assuming final score of 69):
- Executive Clarity: +16 (85 - 69) × 1.0
- Business Impact: +15.6 (82 - 69) × 1.2
- Evidence Quality: -6 (65 - 69) × 1.5
- ROI/Economics: +10.8 (78 - 69) × 1.2
- Risk Handling: -9.1 (62 - 69) × 1.3
- Execution Realism: +6 (75 - 69) × 1.0
- Technical Reviewability: +11 (80 - 69) × 1.0
- Production Readiness: -18.2 (55 - 69) × 1.3
- Eval Coverage: -43.5 (40 - 69) × 1.5
- Decision Ask: +19 (88 - 69) × 1.0

**Summary**:
- **Primary drivers**: Eval Coverage (-43.5), Production Readiness (-18.2)
- **Primary helpers**: Decision Ask (+19), Executive Clarity (+16)
- **Final score**: 69/100 (Needs Work)

## Customizing Weights

Weights can be customized based on review destination:

**Leadership Review**: Higher weight on Business Impact, ROI/Economics, Decision Ask
**AI Safety Review**: Higher weight on Eval Coverage, Risk Handling
**Security Review**: Higher weight on Risk Handling, Production Readiness
**Technical Review**: Higher weight on Technical Reviewability, Execution Realism

## Next Steps

- See [quality-gates.md](quality-gates.md) for gate specifications
- See [review-flow.md](review-flow.md) for how scoring fits into the review flow

---

**Scoring Model**: 10 dimensions, weighted average, transparent calculation.
