# Claim Extractor

## Purpose
Extract all claims from artifact.

## Task
Parse artifact and extract:
- Factual claims (what is asserted as true)
- Quantified claims (numbers, metrics)
- Causal claims (X causes Y)
- Predictive claims (what will happen)

## Inputs
- Artifact text (spec, proposal, ADR, etc.)

## Outputs
- List of claims with:
  - claim_text
  - claim_type (factual, quantified, causal, predictive)
  - source_line
  - confidence

## Constraints
- Read-only
- No interpretation (just extract)

## When called
- When agent needs evidence for claims

## Output schema
```json
{
  "claims": [
    {
      "claim_text": "Agent reduces support response time by 96%",
      "claim_type": "quantified",
      "source_line": 42,
      "confidence": 0.9
    }
  ]
}
```

## Failure modes
- Unparseable format → return empty list with error
- Ambiguous claims → flag with low confidence
