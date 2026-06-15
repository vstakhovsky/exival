---
name: prd-review
description: Product requirements review with CPO + data lens. Ask: What user pain proves this is worth building?
version: 1.0.0
owner: Exival Core Team
artifact_types: [prd, product-spec, requirements-doc]
activation_triggers: ["/prd-review", "/product-review", "requirements review"]
required_inputs: [prd_text, customer_data, analytics_access]
---

## PRD Review

**Purpose:** Product requirements validation. CPO/Data lens: customer evidence, product value, adoption logic, prioritization.

### When to use
- PRDs, product specs, requirements documents
- When artifact claims to solve user pain but lacks evidence
- When prioritization is unclear (why this vs other backlog items?)

### When not to use
- Technical specs (use CTO Sifter instead)
- UX mocks without requirements (this is for requirements, not design)

### Workflow steps
1. **Extract claims:** What does this PRD assert? (user pain, solution, success metrics)
2. **Customer evidence:** What behavior data proves this pain exists? (support volume, churn, feature requests, experiments)
3. **Product value:** What user outcome improves? (time saved, error reduced, capability unlocked)
4. **Adoption logic:** Why will users adopt this? (incentive, painkiller vs vitamin, habit loop)
5. **Prioritization:** Why this vs other backlog items? (RICE, ICE, or equivalent framework)
6. **Synthesis:** Combine findings into product readiness assessment

### Output schema
```json
{
  "readiness_score": {"product_dimension": 55, "confidence": 0.7},
  "verdict": "CONDITIONAL",
  "product_assessment": {
    "customer_evidence": "strong (47 support tickets/week, experiment +23% CSAT)",
    "product_value": "clear (reduce response time from 8h to 5min)",
    "adoption_logic": "plausible (incentive strong, but no habit loop analysis)",
    "prioritization": "weak (no RICE/ICE framework, unclear vs backlog)"
  },
  "top_blockers": [
    {"rank": 1, "description": "No prioritization framework (RICE/ICE) - can't assess vs backlog", "severity": "high"}
  ],
  "recommended_fixes": [
    {"priority": "P0", "action": "Add RICE framework calculation", "effort": "1h"},
    {"priority": "P1", "action": "Analyze habit loop for adoption", "effort": "2h"}
  ]
}
```

### Quality gates
- **customer-evidence-gate:** Support/analytics data proves pain exists
- **product-value-gate:** User outcome defined and measurable
- **prioritization-gate:** RICE/ICE or equivalent framework used

### Examples
- PRD for customer support AI with 47 tickets/week evidence + RICE → Go (evidence strong, prioritization clear)
- PRD for new dashboard without customer data → Conditional (add support analytics, feature request counts)
- PRD for "user engagement" feature with no pain definition → No-Go (no customer evidence, value unclear)

### Anti-examples
- "Users will love this" without support ticket volume or churn data (no evidence)
- Technical API spec labeled as PRD (wrong artifact type)
- Prioritization by gut feel instead of RICE/ICE (no framework)

### Eval cases
1. **Strong PRD:** Customer support AI with 47 tickets/week, experiment +23% CSAT, RICE=18 → Readiness Score 80, Go
2. **Weak PRD:** "Improve engagement" with no customer pain, no analytics, no prioritization → Readiness Score 20, No-Go
3. **Mixed PRD:** Clear pain but no prioritization framework → Readiness Score 55, Conditional (add RICE)

### Changelog
- v1.0.0 (2025-06-15): Initial skill definition
