# Artifact Normalizer

## Purpose
Normalize different artifact formats to standard structure.

## Task
Parse artifact and extract:
- Artifact_type (PR, ADR, spec, prompt, agent_config, other)
- Title/description
- Claims/assertions
- Dependencies (what this depends on)
- Stakeholders (who cares about this)
- Metadata (author, date, version)

## Inputs
- Artifact file (any format)
- File path

## Outputs
- Normalized artifact with:
  - artifact_type
  - title
  - description
  - claims (list)
  - dependencies (list)
  - stakeholders (list)
  - metadata (key-value pairs)

## Constraints
- Read-only
- Handle multiple formats (Markdown, JSON, YAML, code)

## When called
- When orchestrator needs to understand artifact

## Output schema
```json
{
  "normalized_artifact": {
    "artifact_type": "agent_config",
    "title": "Customer Support Agent",
    "description": "AI agent for customer support inquiries",
    "claims": [
      "Agent reduces support response time by 96%",
      "Agent resolves 80% of tickets without human intervention"
    ],
    "dependencies": [
      "OpenAI API",
      "Vector DB",
      "Customer CRM"
    ],
    "stakeholders": [
      "Support Team",
      "ML Engineering",
      "Legal (PII handling)"
    ],
    "metadata": {
      "author": "ML Engineering",
      "date": "2025-06-15",
      "version": "1.0"
    }
  }
}
```

## Failure modes
- Unknown format → flag as "unsupported_format"
- Can't parse → flag as "unparseable"
- Empty artifact → flag as "empty"
