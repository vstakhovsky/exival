---
name: roadmap-review
description: Roadmap review with CPO + CTO lenses. Ask: Is this roadmap achievable? Are dependencies realistic?
version: 1.0.0
owner: Exival Core Team
artifact_types: [roadmap, product-roadmap, technical-roadmap, quarterly-plan]
activation_triggers: ["/roadmap-review", "/quarterly-plan-review", "roadmap validation"]
required_inputs: [roadmap_text, team_capacity, dependencies]
---

## Roadmap Review

**Purpose:** Roadmap feasibility validation. CPO + CTO lenses: strategic alignment, dependencies, team capacity, risk management.

### When to use
- Product roadmaps, technical roadmaps, quarterly plans
- When artifact commits to timelines without feasibility analysis
- Before communicating roadmap to stakeholders

### When not to use
- Single feature specs (use PRD review instead)
- Backlog lists (use prioritization review instead)

### Workflow steps
1. **Strategic alignment:** Does roadmap align with priorities? (OKRs, business goals)
2. **Dependencies:** Are dependencies realistic? (cross-team, external, technical)
3. **Team capacity:** Can the team deliver this? (headcount, skill gaps, velocity)
4. **Risk management:** What can go wrong? (delay risks, blockers, mitigations)
5. **Milestone sequencing:** Are milestones in the right order? (dependencies, value delivery)
6. **Synthesis:** Combine findings into roadmap feasibility assessment

### Output schema
```json
{
  "readiness_score": {"roadmap_feasibility_dimension": 65, "confidence": 0.7},
  "verdict": "CONDITIONAL",
  "roadmap_assessment": {
    "strategic_alignment": {
      "okrs_aligned": true,
      "business_goals": ["AI-first support", "reduce support cost"],
      "gaps": []
    },
    "dependencies": {
      "cross_team": ["Infrastructure team for message queue"],
      "external": [],
      "technical": ["OpenAI API stability", "vector DB scaling"],
      "risks": ["Infrastructure team has competing priorities FLAGGED"]
    },
    "team_capacity": {
      "headcount": "4 engineers",
      "skill_gaps": ["ML ops experience", "Kubernetes expertise"],
      "velocity_assumption": "2 weeks per epic, optimistic FLAGGED"
    },
    "risk_management": {
      "delay_risks": ["Infrastructure dependencies", "ML skill gap"],
      "blockers": ["Infrastructure team unavailable"],
      "mitigations": ["Hire ML consultant", "Partner with Infrastructure team early"]
    },
    "milestone_sequencing": {
      "order_correct": true,
      "dependencies_satisfied": true,
      "value_delivery": "pilot delivers value early, good"
    }
  },
  "top_blockers": [
    {"rank": 1, "description": "Infrastructure team dependency uncertain - may block Q2 milestone", "severity": "high"}
  ],
  "recommended_fixes": [
    {"priority": "P0", "action": "Confirm Infrastructure team availability for Q2", "effort": "1 day"},
    {"priority": "P1", "action": "Add ML ops training plan", "effort": "ongoing"}
  ]
}
```

### Quality gates
- **strategic-alignment-gate:** Roadmap aligns with OKRs and business goals
- **dependency-gate:** Dependencies documented and realistic
- **capacity-gate:** Team capacity matches roadmap commitments

### Examples
- **Feasible roadmap:** Aligned, realistic dependencies, sufficient capacity → Readiness Score 85, Go
- **Unrealistic roadmap:** Dependencies ignored, capacity overcommitted → Readiness Score 30, No-Go
- **Partial roadmap:** Aligned but infrastructure dependency uncertain → Readiness Score 65, Conditional

### Anti-examples
- No dependencies documented (what blocks this?)
- Capacity ignored (can the team actually deliver this?)
- Optimistic timelines (2 weeks per epic?)
- No risk mitigation (what if dependencies fail?)

### Eval cases
1. **Strong roadmap:** Aligned, realistic deps, sufficient capacity → Readiness Score 85, Go
2. **Weak roadmap:** No deps, capacity overcommitted → Readiness Score 25, No-Go
3. **Partial roadmap:** Aligned but dependency uncertain → Readiness Score 60, Conditional

### Changelog
- v1.0.0 (2025-06-15): Initial skill definition
