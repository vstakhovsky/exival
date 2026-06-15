---
name: prototype-review
description: Production readiness for prototypes. Ask: What breaks when this goes to production?
version: 1.0.0
owner: Exival Core Team
artifact_types: [prototype, mvp, demo, proof-of-concept]
activation_triggers: ["/prototype-review", "/production-readiness", "prototype validation"]
required_inputs: [prototype_code, deployment_plan, production_context]
---

## Prototype Review

**Purpose:** Production readiness for prototypes. CTO lens: architecture, scalability, dependencies, failure modes, observability.

### When to use
- Prototypes, MVPs, demos, PoCs that might go to production
- When artifact "works in demos" but production readiness unknown
- Before scaling prototype beyond pilot

### When not to use
- Full production systems (use regular artifact review instead)
- Mockups without code (use design review process)

### Workflow steps
1. **Architecture fit:** Does this fit existing architecture? (monolith, microservices, event-driven)
2. **Scalability:** What breaks at 10x load? (stateful vs stateless, bottlenecks, blast radius)
3. **Dependencies:** New dependencies? (version lock, CVE risk, maintenance burden)
4. **Failure modes:** What can go wrong? (rollback path, blast radius, fallback behavior)
5. **Observability:** Can we debug production? (metrics, traces, logs, alerting)
6. **Synthesis:** Combine findings into production readiness assessment

### Output schema
```json
{
  "readiness_score": {"production_readiness_dimension": 50, "confidence": 0.7},
  "verdict": "CONDITIONAL",
  "production_assessment": {
    "architecture_fit": "good (fits microservices pattern)",
    "scalability": "bottleneck at database write IOPS at 10k QPS",
    "dependencies": [
      {"name": "langchain", "version": "0.1.0", "risk": "high CVE history"}
    ],
    "failure_modes": [
      {"mode": "agent timeout", "impact": "user sees error", "mitigation": "retry once"}
    ],
    "observability": {
      "metrics": "added (latency, error rate)",
      "traces": "not implemented FLAGGED",
      "logs": "structured logs exist",
      "alerting": "not configured FLAGGED"
    }
  },
  "top_blockers": [
    {"rank": 1, "description": "No traces - can't debug production issues", "severity": "high"},
    {"rank": 2, "description": "No alerting - won't know when production breaks", "severity": "high"}
  ],
  "recommended_fixes": [
    {"priority": "P0", "action": "Add distributed tracing (OpenTelemetry)", "effort": "1 day"},
    {"priority": "P0", "action": "Configure alerting (latency SLO, error rate budget)", "effort": "4h"}
  ]
}
```

### Quality gates
- **production-readiness-gate:** Architecture, scalability, failure modes assessed
- **observability-gate:** Metrics, traces, logs, alerting configured
- **dependency-gate:** Dependencies checked for CVE risk

### Examples
- **Production-ready prototype:** Clean architecture, traces added, alerting configured → Readiness Score 85, Go
- **Demo-only prototype:** Hardcoded values, no error handling, no observability → Readiness Score 20, No-Go
- **Pilot prototype:** Works but missing traces + alerting → Readiness Score 50, Conditional

### Anti-examples
- "It works in demos" (production ≠ demo environment)
- Hardcoded API keys or secrets (security risk)
- No observability (flying blind in production)
- No rollback path (can't undo failure)

### Eval cases
1. **Strong prototype:** Clean arch, traces, alerting, rollback path → Readiness Score 85, Go
2. **Weak prototype:** Hardcoded secrets, no error handling, no observability → Readiness Score 15, No-Go
3. **Pilot prototype:** Works but missing traces → Readiness Score 55, Conditional

### Changelog
- v1.0.0 (2025-06-15): Initial skill definition
