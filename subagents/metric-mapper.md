# Metric Mapper

## Purpose
Map claimed metrics to definitions and data sources.

## Task
For each quantified claim, find:
- Metric definition (what it measures)
- Metric formula (how calculated)
- Metric denominator (what normalized by)
- Data source (where it comes from)
- Current baseline (what it is today)

## Inputs
- Claim list (from claim-extractor, filtered for quantified claims)
- Metric catalog (optional, if org has one)

## Outputs
- Metric mappings with:
  - claim_text
  - metric_name
  - metric_definition
  - metric_formula
  - metric_denominator
  - data_source
  - current_baseline

## Constraints
- Read-only
- Flag undefined metrics

## When called
- When agent needs to validate quantified claims

## Output schema
```json
{
  "metric_mappings": [
    {
      "claim_text": "CSAT will improve by 23%",
      "metric_name": "CSAT",
      "metric_definition": "Customer satisfaction score",
      "metric_formula": "sum(satisfied_responses) / total_responses",
      "metric_denominator": "total_responses",
      "data_source": "post-interaction survey",
      "current_baseline": 0.65
    }
  ]
}
```

## Failure modes
- Metric undefined → flag as "undefined"
- No baseline → flag as "no_baseline"
