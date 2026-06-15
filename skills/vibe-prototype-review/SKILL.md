---
name: vibe-prototype-review
description: Vibe-coded prototype review. Ask: Is this prototype ready for real engineering? Or just a demo?
version: 1.0.0
owner: Exival Core Team
artifact_types: [vibe-prototype, demo, mockup, proof-of-concept]
activation_triggers: ["/vibe-review", "/prototype-review", "demo validation"]
required_inputs: [prototype_code, demo_context, production_readiness_criteria]
---

## Vibe Prototype Review

**Purpose:** Vibe-coded prototype assessment. AI Chief lens: problem fit, ownership, metric impact, production readiness gap analysis.

### When to use
- Vibe-coded prototypes (Lovable, Replit, Claude Code, quick demos)
- When artifact "works in demos" but production readiness unknown
- Before deciding: build for real vs discard prototype

### When not to use
- Production systems (use prototype-review instead)
- Static mockups without code (use design review instead)

### Workflow steps
1. **Problem fit:** What problem does this solve? (user pain, business value)
2. **Ownership:** Who owns this after the demo? (maintenance, incidents, evolution)
3. **Metric impact:** What metric improves? (quantifiable, measurable)
4. **Production readiness gap:** What's missing for production? (tests, monitoring, rollback, scalability)
5. **Build vs buy:** Should we build this or use existing tools? (duplication check)
6. **Synthesis:** Combine findings into production readiness recommendation

### Output schema
```json
{
  "readiness_score": {"production_readiness_dimension": 35, "confidence": 0.8},
  "verdict": "NO-GO (for production), CONSIDER (for pilot)",
  "prototype_assessment": {
    "problem_fit": {
      "defined": true,
      "user_pain": "support response time too slow (8h average)",
      "business_value": "$2.5M/yr cost avoidance"
    },
    "ownership": {
      "defined": false,
      "gap": "no owner assigned for post-demo maintenance FLAGGED"
    },
    "metric_impact": {
      "metric": "support response time",
      "current": "8h",
      "target": "5min",
      "measurable": true
    },
    "production_readiness_gap": {
      "tests": "not implemented FLAGGED",
      "monitoring": "not implemented FLAGGED",
      "rollback": "not defined FLAGGED",
      "scalability": "not assessed FLAGGED",
      "gap_score": 0.2
    },
    "build_vs_buy": {
      "existing_alternatives": ["Zendesk AI", "Intercom Fin"],
      "duplication_risk": "medium (build vs buy decision unclear)"
    }
  },
  "top_blockers": [
    {"rank": 1, "description": "No owner assigned - prototype will become orphaned", "severity": "critical"},
    {"rank": 2, "description": "Production readiness gap 80% - needs full engineering", "severity": "high"}
  ],
  "recommended_fixes": [
    {"priority": "P0", "action": "Assign owner before proceeding", "effort": "30min"},
    {"priority": "P0", "action": "Decide: build for production vs buy vs discard", "effort": "1 day"}
  ],
  "recommendation": "Run pilot with 10% traffic to validate value, then decide: full engineering or discard"
}
```

### Quality gates
- **problem-fit-gate:** Problem and value clearly defined
- **ownership-gate:** Owner assigned for maintenance
- **production-readiness-gate:** Tests, monitoring, rollback planned

### Examples
- **Production-worthy prototype:** Clear problem, owner assigned, readiness gap small → Readiness Score 75, Consider for engineering
- **Demo-only prototype:** No owner, no metrics, large readiness gap → Readiness Score 20, Discard
- **Pilot candidate:** Clear problem, no owner yet, readiness gap medium → Readiness Score 40, Pilot then decide

### Anti-examples
- "It's just a prototype" (but then it becomes production without ownership)
- No owner (who maintains this?)
- No metrics (how do we know it works?)
- Build vs buy not considered (wasting engineering on commodity tools)

### Eval cases
1. **Strong prototype:** Clear problem, owner assigned, small readiness gap → Readiness Score 75, Consider
2. **Weak prototype:** No owner, no metrics, large gap → Readiness Score 15, Discard
3. **Pilot candidate:** Good problem but ownership unclear → Readiness Score 40, Pilot first

### Changelog
- v1.0.0 (2025-06-15): Initial skill definition
