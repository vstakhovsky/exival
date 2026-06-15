---
name: roi-review
description: Financial model review. Ask: Where is the ROI model? What's the payback? What's the worst case?
version: 1.0.0
owner: Exival Core Team
artifact_types: [business-case, cost-benefit-analysis, financial-projection]
activation_triggers: ["/roi-review", "/financial-review", "cost-benefit check"]
required_inputs: [artifact_text, cost_model, revenue_model]
---

## ROI Review

**Purpose:** Financial model validation. CFO lens: TCO, revenue impact, payback period, sensitivity analysis, downside risk.

### When to use
- Business cases, cost-benefit analyses, financial projections
- When artifact claims financial benefit but lacks numbers
- When artifact allocates significant budget (> $50k)

### When not to use
- Non-financial artifacts (use artifact-specific review instead)
- Zero-cost changes (threshold too low)

### Workflow steps
1. **Extract financial claims:** What benefits are claimed? (revenue uplift, cost avoidance, efficiency)
2. **TCO analysis:** What's the total cost? (compute, storage, licenses, headcount, maintenance)
3. **Revenue/benefit model:** How is benefit calculated? (with assumptions explicit)
4. **Payback period:** When does this break even? (months, years)
5. **Sensitivity analysis:** What if revenue is 50% of projection? (downside case, worst case)
6. **Synthesis:** Combine findings into financial readiness assessment

### Output schema
```json
{
  "readiness_score": {"financial_dimension": 65, "confidence": 0.7},
  "verdict": "CONDITIONAL",
  "financial_assessment": {
    "tco": {
      "compute": 500000,
      "storage": 50000,
      "licenses": 100000,
      "headcount": 400000,
      "maintenance": 100000,
      "total": 1150000
    },
    "revenue_impact": {
      "type": "cost_avoidance",
      "amount": 2500000,
      "assumptions": ["agent resolves 80% of tickets", "10k tickets/week"],
      "confidence": "medium"
    },
    "payback_period_months": 6,
    "sensitivity_analysis": {
      "base_case": 1350000,
      "downside_50pct": 125000,
      "worst_case": -990000
    }
  },
  "top_blockers": [
    {"rank": 1, "description": "Worst-case loss -$990k - pilot before full rollout", "severity": "high"}
  ],
  "recommended_fixes": [
    {"priority": "P0", "action": "Run pilot with 10% traffic before full rollout", "effort": "2 weeks"},
    {"priority": "P1", "action": "Add A/B test to validate 80% resolution assumption", "effort": "1 week"}
  ]
}
```

### Quality gates
- **roi-gate:** ROI model defined with TCO + revenue/benefit
- **payback-gate:** Payback period calculated (< 12 months for most projects)
- **sensitivity-gate:** Downside and worst-case analyzed

### Examples
- **Strong ROI:** TCO $1.15M, benefit $2.5M, payback 6mo, downside manageable → Readiness Score 80, Go
- **Weak ROI:** "Huge savings" with no TCO, no payback, no sensitivity → Readiness Score 20, No-Go
- **Mixed ROI:** Clear benefit but worst-case -$990k → Readiness Score 65, Conditional (pilot first)

### Anti-examples
- "$1M savings" with no TCO breakdown (where does cost come from?)
- Revenue optimism (best case presented as base case)
- No downside case (what if this fails?)
- Payback undefined (when do we break even?)

### Eval cases
1. **Strong ROI:** TCO $1.15M, benefit $2.5M, payback 6mo, sensitivity analyzed → Readiness Score 80, Go
2. **Weak ROI:** "Huge ROI" with no numbers, no TCO, no payback → Readiness Score 15, No-Go
3. **Mixed ROI:** Clear model but worst-case loss high → Readiness Score 60, Conditional (pilot first)

### Changelog
- v1.0.0 (2025-06-15): Initial skill definition
