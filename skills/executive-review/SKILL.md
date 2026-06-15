---
name: executive-review
description: Leadership lens for business artifacts. Ask: Why now, what's the business case, what breaks if we don't do this?
version: 1.0.0
owner: Exival Core Team
artifact_types: [spec, proposal, board-memo, strategy-doc, business-case]
activation_triggers: ["/executive-review", "/exec-review", "leadership review requested", "board review"]
required_inputs: [artifact_text, stakeholder_context]
---

## Executive Review

**Purpose:** Business impact assessment for leadership decisions. CEO/CFO lens: urgency, strategic fit, ROI, opportunity cost.

### When to use
- Board memos, strategy docs, business cases, major proposals
- When artifact needs sign-off from C-level execs
- When artifact allocates significant resources (> $100k or > 3 months)

### When not to use
- Purely technical changes (use CTO Sifter instead)
- Minor optimizations (threshold too low for exec attention)

### Workflow steps
1. **Classify artifact:** What decision is being made? (go/no-go, funding, pilot, strategy)
2. **CEO lens:** Why now? What's the urgency vs next quarter? Strategic fit? Opportunity cost?
3. **CFO lens:** What's the ROI model? Payback period? Downside risk?
4. **Synthesis:** Combine CEO + CFO findings into executive summary
5. **Output:** Readiness Score (executive dimension), verdict, top blockers, exec questions

### Output schema
```json
{
  "readiness_score": {"executive_dimension": 42, "confidence": 0.85},
  "verdict": "CONDITIONAL",
  "executive_summary": "Strong ROI ($2.5M) but urgency unproven. Competitor threat in Q3 needs verification.",
  "top_blockers": [
    {"rank": 1, "description": "No competitive intelligence cited for urgency claim", "severity": "high"}
  ],
  "executive_questions": [
    {"role": "CEO", "question": "Why is this urgent vs next quarter?", "intent": "opportunity_cost"}
  ],
  "recommended_fixes": [
    {"priority": "P0", "action": "Add competitive intelligence report", "effort": "2h"}
  ]
}
```

### Quality gates
- **roi-gate:** ROI model defined with payback period
- **urgency-gate:** "Why now" answered with evidence
- **strategic-fit-gate:** Alignment with stated priorities (OKRs, roadmap)

### Examples
- Board memo for $2M AI platform investment → Conditional (add competitive analysis)
- Strategy for entering EU market → Go (strong ROI, regulatory analysis complete)
- Business case for new dashboard → No-Go (opportunity cost too high, low priority)

### Anti-examples
- Technical API spec (wrong artifact type, use CTO Sifter)
- Minor UI polish (threshold too low, doesn't need exec attention)
- "Users will love it" without business case (no ROI, no urgency)

### Eval cases
1. **Strong artifact:** Board memo with quantified ROI, competitive analysis, strategic alignment → Readiness Score 85, Go
2. **Weak artifact:** Business case with "huge opportunity" but no numbers, no urgency justification → Readiness Score 25, No-Go
3. **Mixed artifact:** Strategy with clear ROI but missing competitive threat analysis → Readiness Score 60, Conditional (add competitor intel)

### Changelog
- v1.0.0 (2025-06-15): Initial skill definition
