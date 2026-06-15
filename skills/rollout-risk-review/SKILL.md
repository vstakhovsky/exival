---
name: rollout-risk-review
description: Rollout risk review. Ask: Can we actually deploy this? What's the rollout plan?
version: 1.0.0
owner: Exival Core Team
artifact_types: [rollout-plan, deployment-plan, launch-plan]
activation_triggers: ["/rollout-review", "/deployment-review", "rollout risk check"]
required_inputs: [rollout_plan, deployment_config, rollback_plan]
---

## Rollout Risk Review

**Purpose:** Rollout feasibility validation. COO + CTO lenses: rollout plan, ownership, rollback, monitoring, stakeholder coordination.

### When to use
- Rollout plans, deployment plans, launch plans
- When artifact claims to launch without rollout details
- Before deploying to production

### When not to use
- Code-only changes (use code review instead)
- Documentation changes (no rollout risk)

### Workflow steps
1. **Rollout plan:** How does this launch? (phases, timeline, success criteria)
2. **Ownership:** Who owns this? (primary owner, backup, escalation)
3. **Rollback:** Can we undo this? (rollback method, time to restore)
4. **Monitoring:** Will we know if this breaks? (alerts, metrics, dashboards)
5. **Stakeholder coordination:** Who needs to know? (support, sales, customers)
6. **Risk mitigation:** What can go wrong? (dependencies, blockers, mitigations)
7. **Synthesis:** Combine findings into rollout risk assessment

### Output schema
```json
{
  "readiness_score": {"rollout_feasibility_dimension": 60, "confidence": 0.75},
  "verdict": "CONDITIONAL",
  "rollout_assessment": {
    "rollout_plan": {
      "phases": ["pilot (10% traffic)", "beta (50% traffic)", "full rollout"],
      "timeline": "pilot 2 weeks, beta 4 weeks, full immediate",
      "success_criteria": ["CSAT > 0.8", "response_time < 5min", "escalation < 5%"],
      "gaps": ["no success thresholds defined"]
    },
    "ownership": {
      "primary_owner": "ML Engineering",
      "backup_owner": "not defined FLAGGED",
      "escalation": "ML Manager → Director → VP",
      "decision_rights": "not defined FLAGGED"
    },
    "rollback": {
      "possible": true,
      "method": "feature flag disable, immediate",
      "time_to_restore": "5 minutes",
      "tested": false
    },
    "monitoring": {
      "alerts": "not configured FLAGGED",
      "metrics": "latency, error rate",
      "dashboards": "not created FLAGGED"
    },
    "stakeholder_coordination": {
      "support": "notified FLAGGED",
      "sales": "not informed FLAGGED",
      "customers": "not communicated FLAGGED"
    },
    "risk_mitigation": {
      "dependencies": ["Legal approval for PII", "Security review"],
      "blockers": ["Legal approval unknown"],
      "mitigations": ["Start Legal review early", "Prepare rollback plan"]
    }
  },
  "top_blockers": [
    {"rank": 1, "description": "No alerts configured - won't know if rollout fails", "severity": "high"},
    {"rank": 2, "description": "Legal approval unknown - may block rollout", "severity": "high"}
  ],
  "recommended_fixes": [
    {"priority": "P0", "action": "Configure alerts (latency SLO, error budget)", "effort": "4h"},
    {"priority": "P0", "action": "Confirm Legal approval for PII handling", "effort": "1 day"}
  ]
}
```

### Quality gates
- **rollout-plan-gate:** Phases, timeline, success criteria defined
- **ownership-gate:** Primary owner, backup, escalation defined
- **rollback-gate:** Rollback method tested and documented

### Examples
- **Safe rollout:** Clear phases, ownership defined, rollback tested, alerts configured → Readiness Score 90, Go
- **Risky rollout:** No phases, no ownership, no rollback, no alerts → Readiness Score 20, No-Go
- **Partial rollout:** Phases defined but no alerts → Readiness Score 60, Conditional

### Anti-examples
- No phases (big bang launch, high risk)
- No owner (who's responsible when this breaks?)
- No rollback (stuck in broken state)
- No alerts (won't know it failed)

### Eval cases
1. **Safe rollout:** Clear phases, ownership, rollback, alerts → Readiness Score 90, Go
2. **Risky rollout:** No phases, no ownership → Readiness Score 15, No-Go
3. **Partial rollout:** Phases defined but no alerts → Readiness Score 55, Conditional

### Changelog
- v1.0.0 (2025-06-15): Initial skill definition
