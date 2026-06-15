---
name: mcp-tool-review
description: MCP (Model Context Protocol) tool review. Ask: Is this tool safe? Are permissions appropriate?
version: 1.0.0
owner: Exival Core Team
artifact_types: [mcp-tool, tool-definition, tool-config]
activation_triggers: ["/mcp-review", "/tool-review", "MCP tool validation"]
required_inputs: [tool_definition, tool_permissions, safety_checks]
---

## MCP Tool Review

**Purpose:** MCP tool safety validation. Security + AI lenses: permissions, safety checks, abuse prevention, data handling.

### When to use
- MCP tool definitions, tool configs, new tools
- When tool exposes dangerous capabilities (file system, external APIs)
- Before registering tool with AI agent

### When not to use
- Read-only tools (low risk, use standard review instead)
- Non-MCP artifacts (use artifact-specific review instead)

### Workflow steps
1. **Permissions:** What can this tool do? (read, write, execute, delete)
2. **Danger level:** Is tool dangerous? (file system, code execution, external APIs)
3. **Safety checks:** Are there guardrails? (input validation, output validation, rate limits)
4. **Abuse prevention:** Can this be misused? (prompt injection, privilege escalation)
5. **Data handling:** Does tool expose sensitive data? (PII, secrets, internal data)
6. **Synthesis:** Combine findings into tool safety assessment

### Output schema
```json
{
  "readiness_score": {"tool_safety_dimension": 40, "confidence": 0.85},
  "verdict": "NO-GO",
  "tool_assessment": {
    "permissions": {
      "operations": ["read_file", "write_file", "execute_code"],
      "dangerous": ["write_file", "execute_code"],
      "risk_level": "high"
    },
    "safety_checks": {
      "input_validation": "not implemented FLAGGED",
      "output_validation": "not implemented FLAGGED",
      "rate_limits": "not configured FLAGGED",
      "authorization": "not implemented FLAGGED"
    },
    "abuse_prevention": {
      "prompt_injection_protection": "not implemented FLAGGED",
      "privilege_escalation_risk": "high (tool can execute arbitrary code) FLAGGED",
      "data_exfiltration_risk": "medium (tool can read any file)"
    },
    "data_handling": {
      "pii_access": "true (can read files containing PII) FLAGGED",
      "secrets_access": "true (can read .env files) FLAGGED",
      "audit_logging": "not implemented FLAGGED"
    }
  },
  "top_blockers": [
    {"rank": 1, "description": "No input validation - prompt injection risk", "severity": "critical"},
    {"rank": 2, "description": "No authorization - tool can access any file", "severity": "critical"},
    {"rank": 3, "description": "No audit logging - can't track tool usage", "severity": "high"}
  ],
  "recommended_fixes": [
    {"priority": "P0", "action": "Add input validation (sanitize file paths, command strings)", "effort": "4h"},
    {"priority": "P0", "action": "Add authorization (allowlist of accessible paths)", "effort": "4h"},
    {"priority": "P0", "action": "Add audit logging (log all tool calls with user context)", "effort": "2h"}
  ]
}
```

### Quality gates
- **permission-gate:** Tool permissions documented and appropriate
- **safety-check-gate:** Input validation, output validation, rate limits implemented
- **abuse-prevention-gate:** Prompt injection protection, authorization defined

### Examples
- **Safe tool:** Read-only, input validation, authorization, audit logging → Readiness Score 90, Go
- **Dangerous tool:** Write + execute, no safety checks, no authorization → Readiness Score 15, No-Go
- **Partial tool:** Dangerous but partial safety → Readiness Score 45, Conditional

### Anti-examples
- Tool with execute_code but no input validation (code injection risk)
- Tool that reads any file without authorization (data exfiltration)
- No audit logging (can't track abuse)

### Eval cases
1. **Safe tool:** Read-only, validated, authorized, audited → Readiness Score 90, Go
2. **Dangerous tool:** No safety checks, dangerous operations → Readiness Score 10, No-Go
3. **Partial tool:** Dangerous but partial safety → Readiness Score 40, Conditional

### Changelog
- v1.0.0 (2025-06-15): Initial skill definition
