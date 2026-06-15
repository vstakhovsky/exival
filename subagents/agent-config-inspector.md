# Agent Config Inspector

## Purpose
Inspect AI agent configurations for safety issues.

## Task
Check agent config for:
- Tool permissions (what tools can agent access?)
- System prompt (any dangerous instructions?)
- Temperature/settings (deterministic vs random)
- Rate limits (are they set?)
- Fallback behavior (what happens on failure?)
- Guardrails (content filters, output validation)

## Inputs
- Agent config (JSON, YAML)
- Tool definitions (optional)

## Outputs
- Config analysis with:
  - tools_allowed (list)
  - dangerous_tools (list)
  - system_prompt_flags (concerns)
  - settings_review (temperature, max_tokens)
  - rate_limits_configured (true/false)
  - fallback_defined (true/false)
  - guardrails (list)

## Constraints
- Read-only
- Focus on safety-critical issues

## When called
- When AI Chief Sifter reviews agent config

## Output schema
```json
{
  "config_analysis": {
    "tools_allowed": ["read_file", "write_file", "execute_code"],
    "dangerous_tools": ["write_file", "execute_code"],
    "system_prompt_flags": ["no refusal for uncertain claims", "no citation requirement"],
    "settings_review": {
      "temperature": 0.7,
      "max_tokens": 4096,
      "concerns": ["temperature too high for deterministic output"]
    },
    "rate_limits_configured": false,
    "fallback_defined": false,
    "guardrails": ["OpenAI content moderation"]
  }
}
```

## Failure modes
- Can't parse config → flag as "unparseable"
- No config → flag as "not_found"
