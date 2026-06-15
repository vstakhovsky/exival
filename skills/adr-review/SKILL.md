---
name: adr-review
description: ADR (Architecture Decision Record) review. Ask: Is this decision well-documented and reversible?
version: 1.0.0
owner: Exival Core Team
artifact_types: [adr, architecture-decision, technical-decision-record]
activation_triggers: ["/adr-review", "/architecture-decision-review", "decision record review"]
required_inputs: [adr_text, technical_context, alternatives]
---

## ADR Review

**Purpose:** Architecture decision validation. Architect lens: decision clarity, context completeness, alternatives analysis, consequences.

### When to use
- ADRs, architecture decisions, technical decision records
- When artifact makes architectural choices without justification
- Before committing to irreversible technical decisions

### When not to use
- Reversible decisions (use RFC review instead)
- Business decisions (use executive-review instead)

### Workflow steps
1. **Decision clarity:** Is the decision clearly stated? (what are we choosing?)
2. **Context completeness:** Why is this decision needed now? (drivers, constraints)
3. **Alternatives analysis:** What options were considered? (at least 2-3 alternatives)
4. **Consequences:** What are the outcomes? (positive, negative, risks)
5. **Reversibility:** Can this be undone? (cost of reversal, migration path)
6. **Synthesis:** Combine findings into decision quality assessment

### Output schema
```json
{
  "readiness_score": {"decision_quality_dimension": 75, "confidence": 0.85},
  "verdict": "GO",
  "decision_assessment": {
    "decision_clarity": "clear (adopt event-driven architecture for inter-service communication)",
    "context_completeness": {
      "drivers": ["current synchronous communication causes cascading failures", "need fault isolation"],
      "constraints": ["must maintain backward compatibility", "team has Kafka experience"]
    },
    "alternatives_analyzed": [
      {"option": "event-driven (message queue)", "pros": "fault isolation, scalability", "cons": "complexity, learning curve"},
      {"option": "REST polling", "pros": "simple, familiar", "cons": "polling overhead, tight coupling"},
      {"option": "GraphQL subscriptions", "pros": "real-time, efficient", "cons": "GraphQL complexity"}
    ],
    "consequences": {
      "positive": ["fault isolation", "better scalability"],
      "negative": ["increased complexity", "debugging harder"],
      "risks": ["message queue infrastructure", "team learning curve"]
    },
    "reversibility": {
      "reversible": true,
      "cost_of_reversal": "medium (feature flag to revert, 2 weeks)",
      "migration_path": "gradual migration with feature flags"
    }
  },
  "top_blockers": [],
  "recommended_fixes": []
}
```

### Quality gates
- **decision-clarity-gate:** Decision clearly stated
- **alternatives-gate:** At least 2-3 alternatives analyzed with pros/cons
- **consequences-gate:** Positive, negative, risks documented

### Examples
- **Strong ADR:** Clear decision, full context, alternatives analyzed, consequences documented → Readiness Score 90, Go
- **Weak ADR:** Decision unclear, no alternatives, no consequences → Readiness Score 25, No-Go
- **Partial ADR:** Clear decision but missing consequences → Readiness Score 65, Conditional

### Anti-examples
- "We decided to use X" without why (no alternatives analysis)
- No context (why this decision now?)
- No consequences (what happens if we do this?)
- Irreversible decision without reversal cost

### Eval cases
1. **Strong ADR:** Clear decision, 3 alternatives analyzed, full consequences → Readiness Score 90, Go
2. **Weak ADR:** No alternatives, no consequences → Readiness Score 20, No-Go
3. **Partial ADR:** Clear decision but no context → Readiness Score 55, Conditional

### Changelog
- v1.0.0 (2025-06-15): Initial skill definition
