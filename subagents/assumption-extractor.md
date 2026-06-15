# Assumption Extractor

## Purpose
Extract unstated assumptions from artifact.

## Task
Identify what is assumed but not proven:
- Technical assumptions (system will scale, dependencies work)
- Business assumptions (users will adopt, market exists)
- Data assumptions (metrics are accurate, sample is representative)
- Resource assumptions (team available, budget approved)

## Inputs
- Artifact text
- Claim list (from claim-extractor, optional)

## Outputs
- List of assumptions with:
  - assumption_text
  - assumption_type (technical, business, data, resource)
  - risk_level (low, medium, high)
  - source_line

## Constraints
- Read-only
- Distinguish claims from assumptions

## When called
- When agent needs to validate artifact's foundations

## Output schema
```json
{
  "assumptions": [
    {
      "assumption_text": "Agent will achieve 80% resolution rate",
      "assumption_type": "technical",
      "risk_level": "high",
      "source_line": 37
    }
  ]
}
```

## Failure modes
- Can't distinguish claim vs assumption → flag with "uncertain"
