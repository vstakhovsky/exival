# Prototype Risk Scanner

## Purpose
Scan AI prototypes for production risks.

## Task
Check prototypes for:
- Hardcoded values (API keys, credentials, paths)
- Missing error handling (assume success, no try-catch)
- Unbounded loops (no timeout, no rate limit)
- Resource leaks (unclosed connections, unflushed buffers)
- Hard-coded assumptions (environment, dependencies, scale)

## Inputs
- Prototype code
- Config files

## Outputs
- Risk list with:
  - risk_description
  - risk_type (hardcoded_secrets, error_handling, unbounded, resource_leak, hardcoded_assumptions)
  - severity (critical, high, medium, low)
  - location (file, line)
  - fix_suggestion

## Constraints
- Read-only
- Conservative (assume prototype → production without review)

## When called
- When AI Chief Sifter reviews prototype

## Output schema
```json
{
  "risks": [
    {
      "risk_description": "API key hardcoded in source",
      "risk_type": "hardcoded_secrets",
      "severity": "critical",
      "location": "config.ts:12",
      "fix_suggestion": "Move to env var"
    },
    {
      "risk_description": "No timeout on LLM call",
      "risk_type": "unbounded",
      "severity": "high",
      "location": "agent.ts:45",
      "fix_suggestion": "Add timeout parameter"
    }
  ]
}
```

## Failure modes
- Can't analyze code → flag as "manual_review_required"
- No code → flag as "not_applicable"
