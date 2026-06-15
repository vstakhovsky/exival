---
name: pm-os-workflow-review
description: PM/OS workflow automation review. Ask: Is this automation safe? What happens when it breaks?
version: 1.0.0
owner: Exival Core Team
artifact_types: [workflow, automation, pm-os-script, integration]
activation_triggers: ["/workflow-review", "/automation-review", "workflow validation"]
required_inputs: [workflow_definition, integration_context, failure_modes]
---

## PM/OS Workflow Review

**Purpose:** Workflow automation safety. COO + security lenses: failure modes, blast radius, rollback, monitoring, permissions.

### When to use
- PM/OS workflows, automation scripts, integrations
- When artifact automates actions without safety analysis
- Before deploying workflow to production

### When not to use
- Manual workflows (no automation risk)
- Non-automation artifacts (use artifact-specific review instead)

### Workflow steps
1. **Failure modes:** What can go wrong? (API failures, data corruption, cascading errors)
2. **Blast radius:** What breaks when this fails? (affected systems, users, data)
3. **Rollback:** Can we undo this? (manual rollback, automated rollback, revert)
4. **Monitoring:** Will we know when this breaks? (alerts, logs, health checks)
5. **Permissions:** What access does this have? (API keys, data access, system access)
6. **Data safety:** Can this corrupt data? (idempotent, transactions, backups)
7. **Synthesis:** Combine findings into workflow safety assessment

### Output schema
```json
{
  "readiness_score": {"workflow_safety_dimension": 50, "confidence": 0.75},
  "verdict": "CONDITIONAL",
  "workflow_assessment": {
    "failure_modes": [
      {"mode": "API timeout", "impact": "workflow stalls, user sees error", "probability": "medium"},
      {"mode": "data corruption", "impact": "incorrect customer data sent to CRM", "probability": "low"}
    ],
    "blast_radius": {
      "affected_systems": ["CRM", "customer database"],
      "affected_users": "all customers in workflow",
      "data_impact": "customer records updated"
    },
    "rollback": {
      "possible": true,
      "method": "manual (revert customer records in CRM)",
      "time_to_restore": "2 hours",
      "automated": false
    },
    "monitoring": {
      "alerts": "not configured FLAGGED",
      "logs": "structured logs exist",
      "health_checks": "not implemented FLAGGED"
    },
    "permissions": {
      "api_keys": "CRM API key stored in env vars",
      "data_access": "read/write customer database",
      "system_access": "no system access"
    },
    "data_safety": {
      "idempotent": false,
      "transactions": "not used FLAGGED",
      "backups": "database backups exist, but not workflow-specific"
    }
  },
  "top_blockers": [
    {"rank": 1, "description": "Not idempotent - rerunning corrupts data", "severity": "critical"},
    {"rank": 2, "description": "No alerts - won't know when workflow fails", "severity": "high"}
  ],
  "recommended_fixes": [
    {"priority": "P0", "action": "Make idempotent (check if already processed before updating)", "effort": "1 day"},
    {"priority": "P0", "action": "Add alerts (workflow failure, data anomaly)", "effort": "4h"}
  ]
}
```

### Quality gates
- **failure-mode-gate:** Failure modes documented and mitigated
- **rollback-gate:** Rollback path defined (manual or automated)
- **monitoring-gate:** Alerts, logs, health checks configured

### Examples
- **Safe workflow:** Idempotent, alerts configured, rollback defined → Readiness Score 85, Go
- **Unsafe workflow:** Not idempotent, no alerts, no rollback → Readiness Score 20, No-Go
- **Partial workflow:** Failure modes documented but no alerts → Readiness Score 55, Conditional

### Anti-examples
- Not idempotent (rerunning corrupts data)
- No alerts (won't know when it breaks)
- No rollback (stuck in broken state)
- Blast radius unknown (what breaks when this fails?)

### Eval cases
1. **Safe workflow:** Idempotent, alerts, rollback → Readiness Score 85, Go
2. **Unsafe workflow:** Not idempotent, no alerts → Readiness Score 15, No-Go
3. **Partial workflow:** Failure modes analyzed but no monitoring → Readiness Score 50, Conditional

### Changelog
- v1.0.0 (2025-06-15): Initial skill definition
