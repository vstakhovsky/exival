---
name: security-review
description: Security risk review. Ask: What can be abused, leaked, or misconfigured?
version: 1.0.0
owner: Exival Core Team
artifact_types: [code, config, infra-change, agent-config]
activation_triggers: ["/security-review", "/security-check", "security validation"]
required_inputs: [artifact_text, security_policies, threat_model]
---

## Security Review

**Purpose:** Security risk assessment. CISO lens: authentication, authorization, input validation, data exposure, abuse vectors, compliance.

### When to use
- Code, config, infra changes
- AI agents with tool permissions
- Any artifact that handles user data or external APIs

### When not to use
- Documentation-only changes (but still check for secrets)
- Internal mockups without production data

### Workflow steps
1. **Input validation:** Are inputs sanitized? (SQL injection, XSS, prompt injection)
2. **Auth/authz:** Who can do what? (authentication, authorization, least privilege)
3. **Data exposure:** What data leaves the boundary? (logs, telemetry, third-party APIs)
4. **Secrets management:** Are secrets secure? (hardcoded keys, env vars, rotation)
5. **Abuse vectors:** How can this be misused? (rate limiting, privilege escalation, DoS)
6. **Compliance:** Regulatory requirements? (SOC2, HIPAA, GDPR, CCPA)

### Output schema
```json
{
  "readiness_score": {"security_dimension": 25, "confidence": 0.9},
  "verdict": "NO-GO",
  "security_assessment": {
    "input_validation": "prompt injection not mitigated FLAGGED",
    "auth_authz": "role-based, but admin has all tools FLAGGED",
    "data_exposure": "PII in logs FLAGGED",
    "secrets": "API keys in env vars, rotation defined",
    "abuse_vectors": "no rate limiting FLAGGED, privilege escalation risk FLAGGED",
    "compliance": "GDPR/CCPA applicable, consent missing FLAGGED"
  },
  "top_blockers": [
    {"rank": 1, "description": "No rate limiting - DoS risk", "severity": "critical"},
    {"rank": 2, "description": "Prompt injection unmitigated - jailbreak risk", "severity": "critical"},
    {"rank": 3, "description": "PII in logs - GDPR violation", "severity": "high"}
  ],
  "recommended_fixes": [
    {"priority": "P0", "action": "Add rate limiting middleware", "effort": "1h"},
    {"priority": "P0", "action": "Implement prompt injection guardrails", "effort": "4h"},
    {"priority": "P0", "action": "Remove PII from logs", "effort": "2h"}
  ]
}
```

### Quality gates
- **security-gate:** Input validation, auth/authz, secrets management checked
- **data-exposure-gate:** PII in logs, telemetry leakage assessed
- **compliance-gate:** GDPR/HIPAA/SOC2 requirements checked

### Examples
- **Strong security:** Input validation, rate limiting, no PII in logs, secrets rotated → Readiness Score 90, Go
- **Weak security:** No input validation, secrets hardcoded, no rate limiting → Readiness Score 15, No-Go
- **Mixed security:** Good auth but prompt injection unmitigated → Readiness Score 40, Conditional

### Anti-examples
- "We'll add security later" (security must be built in)
- Secrets hardcoded in source code
- No rate limiting (DoS risk)
- PII in logs (data exposure risk)
- Prompt injection unmitigated (jailbreak risk)

### Eval cases
1. **Strong security:** All inputs validated, rate limited, no PII in logs, secrets rotated → Readiness Score 90, Go
2. **Weak security:** Hardcoded secrets, no input validation, no rate limiting → Readiness Score 10, No-Go
3. **Mixed security:** Good auth but missing rate limiting → Readiness Score 50, Conditional

### Changelog
- v1.0.0 (2025-06-15): Initial skill definition
