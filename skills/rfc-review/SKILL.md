---
name: rfc-review
description: RFC (Request for Comments) review. Ask: Is this technically sound? Are tradeoffs analyzed?
version: 1.0.0
owner: Exival Core Team
artifact_types: [rfc, technical-proposal, design-doc]
activation_triggers: ["/rfc-review", "/design-review", "technical proposal review"]
required_inputs: [rfc_text, technical_context, stakeholders]
---

## RFC Review

**Purpose:** Technical proposal validation. CTO + architect lens: technical soundness, tradeoffs, implementation complexity, migration path.

### When to use
- RFCs, technical proposals, design docs
- When artifact proposes technical changes without full analysis
- Before committing to major technical direction

### When not to use
- Simple bug fixes (use code review instead)
- Business proposals without technical content (use executive-review instead)

### Workflow steps
1. **Problem statement:** Is the technical problem clearly defined?
2. **Proposed solution:** Is the solution technically sound? (architecture, algorithms, data structures)
3. **Tradeoffs:** Are alternatives considered? (pros/cons, why this approach vs others)
4. **Implementation complexity:** Can this be built? (effort, risk, dependencies)
5. **Migration path:** How do we get from current to proposed state? (rollback, compatibility)
6. **Synthesis:** Combine findings into technical readiness assessment

### Output schema
```json
{
  "readiness_score": {"technical_soundness_dimension": 70, "confidence": 0.8},
  "verdict": "CONDITIONAL",
  "technical_assessment": {
    "problem_statement": "clear (microservices communication latency)",
    "proposed_solution": "sound (event-driven architecture with message queue)",
    "tradeoffs": {
      "analyzed": true,
      "alternatives": ["REST polling", "GraphQL subscriptions"],
      "rationale": "event-driven chosen for scalability"
    },
    "implementation_complexity": {
      "effort": "8 weeks",
      "risk": "medium (new infrastructure, team learning curve)",
      "dependencies": ["message queue infrastructure", "service discovery"]
    },
    "migration_path": {
      "defined": true,
      "rollback": "feature flag to disable new architecture",
      "compatibility": "backward compatible during transition"
    }
  },
  "top_blockers": [
    {"rank": 1, "description": "No performance benchmark for event-driven vs current approach", "severity": "medium"}
  ],
  "recommended_fixes": [
    {"priority": "P1", "action": "Add performance benchmark (POC with 10k messages/sec)", "effort": "1 week"}
  ]
}
```

### Quality gates
- **technical-soundness-gate:** Solution technically viable, tradeoffs analyzed
- **implementation-gate:** Effort, risk, dependencies assessed
- **migration-gate:** Migration path with rollback defined

### Examples
- **Strong RFC:** Clear problem, sound solution, tradeoffs analyzed, migration path → Readiness Score 85, Go
- **Weak RFC:** Hand-wavy solution, no tradeoffs, no migration plan → Readiness Score 30, No-Go
- **Partial RFC:** Good solution but missing performance benchmark → Readiness Score 70, Conditional

### Anti-examples
- "We'll use microservices" without why (no tradeoff analysis)
- No migration path (how do we get there?)
- Alternatives not considered (why this approach?)
- Implementation complexity ignored (can we actually build this?)

### Eval cases
1. **Strong RFC:** Clear problem, sound solution, tradeoffs analyzed, migration path → Readiness Score 85, Go
2. **Weak RFC:** Hand-wavy solution, no tradeoffs → Readiness Score 25, No-Go
3. **Partial RFC:** Good solution but no migration plan → Readiness Score 60, Conditional

### Changelog
- v1.0.0 (2025-06-15): Initial skill definition
