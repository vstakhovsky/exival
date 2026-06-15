# Security Threat Checker

## Purpose
Identify security threats in artifact.

## Task
Check for:
- Input validation issues (SQL injection, XSS, prompt injection)
- Authentication/authorization gaps (who can do what)
- Data exposure (PII in logs, telemetry leakage)
- Secrets management (hardcoded secrets, env var risks)
- Abuse vectors (rate limiting, privilege escalation)

## Inputs
- Artifact (code, config, infra changes)
- Security policies (optional)

## Outputs
- Threat list with:
  - threat_description
  - threat_type (injection, auth, exposure, secrets, abuse)
  - severity (critical, high, medium, low)
  - location (file, line, config)
  - remediation

## Constraints
- Read-only
- Conservative (assume risk if not proven safe)

## When called
- When Security Sifter needs technical threat analysis

## Output schema
```json
{
  "threats": [
    {
      "threat_description": "No rate limiting on agent endpoint",
      "threat_type": "abuse",
      "severity": "high",
      "location": "api/routes/agent.ts:45",
      "remediation": "Add rate limiting middleware"
    }
  ]
}
```

## Failure modes
- Can't analyze code → flag as "manual_review_required"
- No security policies → use OWASP baseline
