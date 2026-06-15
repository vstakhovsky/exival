# Risk Register Builder

## Purpose
Build risk register from artifact analysis.

## Task
Compile all risks identified:
- Technical risks (system failures, scalability, dependencies)
- Business risks (adoption, competition, timing)
- Financial risks (cost overruns, revenue shortfall)
- Security risks (data exposure, abuse vectors)
- Operational risks (rollout, support, ownership)

## Inputs
- Assumption list (from assumption-extractor)
- Sifter findings (from agent runs)
- Work Context Graph

## Outputs
- Risk register with:
  - risk_description
  - risk_category (technical, business, financial, security, operational)
  - risk_level (critical, high, medium, low)
  - probability (high, medium, low)
  - impact (high, medium, low)
  - mitigation (if suggested)

## Constraints
- Read-only
- Aggregate from multiple sources

## When called
- When synthesizer needs comprehensive risk view

## Output schema
```json
{
  "risks": [
    {
      "risk_description": "Agent tool permissions not validated",
      "risk_category": "security",
      "risk_level": "critical",
      "probability": "high",
      "impact": "high",
      "mitigation": "Add evals for tool permissions"
    }
  ]
}
```

## Failure modes
- No risks identified → flag as "no_risks" (suspicious)
