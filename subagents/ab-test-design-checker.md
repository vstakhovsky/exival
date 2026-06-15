# A/B Test Design Checker

## Purpose
Check A/B test design for validity.

## Task
Verify test design includes:
- Hypothesis (what are we testing?)
- Metrics (primary, secondary, guardrail)
- Sample size (power calculation)
- Randomization (how assigned?)
- Duration (how long?)
- Pre-registration (was hypothesis registered before test?)
- Statistical plan (what test, significance threshold?)

## Inputs
- Test design document
- Experiment config (if exists)

## Outputs
- Design review with:
  - hypothesis_defined (true/false)
  - metrics_defined (true/false)
  - sample_size_power_calculated (true/false)
  - randomization_method (method or "none")
  - duration_days (or "not_specified")
  - pre_registered (true/false)
  - statistical_plan_defined (true/false)
  - gaps (list of missing elements)
  - validity_score (0-1)

## Constraints
- Read-only
- Focus on experimental validity (not business impact)

## When called
- When Data Sifter reviews experiment/test

## Output schema
```json
{
  "design_review": {
    "hypothesis_defined": true,
    "metrics_defined": true,
    "sample_size_power_calculated": false,
    "randomization_method": "randomized_controlled_trial",
    "duration_days": 14,
    "pre_registered": false,
    "statistical_plan_defined": true,
    "gaps": ["no power calculation", "not pre-registered"],
    "validity_score": 0.6
  }
}
```

## Failure modes
- No test design → flag as "no_design"
- Can't parse → flag as "unparseable"
