# Contradiction Detector

## Purpose
Find contradictions between Sifter findings.

## Task
Compare Sifter outputs and identify:
- Direct contradictions (CEO says go, CFO says no-go)
- Metric conflicts (different baselines for same metric)
- Risk conflicts (CTO says low risk, Security says critical)
- Priority conflicts (CPO says P0, CFO says nice-to-have)

## Inputs
- Sifter outputs (all Sifters that ran)
- Claim list (from claim-extractor)

## Outputs
- Contradiction list with:
  - contradiction_description
  - sifter_a (source)
  - sifter_b (conflicting source)
  - claim_or_metric (what conflicts)
  - severity (critical, high, medium, low)
  - resolution_suggestion

## Constraints
- Read-only
- Don't resolve, just identify

## When called
- When synthesizer needs to reconcile conflicting findings

## Output schema
```json
{
  "contradictions": [
    {
      "contradiction_description": "CEO says urgent, CTO says not production-ready",
      "sifter_a": "ceo-sifter",
      "sifter_b": "cto-sifter",
      "claim_or_metric": "production_readiness",
      "severity": "high",
      "resolution_suggestion": "Fix CTO concerns before launching"
    }
  ]
}
```

## Failure modes
- No contradictions found → return empty list
- Can't compare outputs → flag as "comparison_failed"
