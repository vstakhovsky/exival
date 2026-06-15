# ROI Modeler

## Purpose
Build or validate ROI model for financial claims.

## Task
For quantified benefit claims, calculate:
- Total cost (compute, storage, licenses, headcount, maintenance)
- Total benefit (revenue uplift, cost avoidance)
- Payback period (months/years to break even)
- Sensitivity analysis (downside cases)

## Inputs
- Claim list (from claim-extractor, filtered for financial claims)
- Cost model (if provided in artifact)
- Industry benchmarks (optional, for comparison)

## Outputs
- ROI model with:
  - total_cost (broken down by category)
  - total_benefit
  - payback_period_months
  - sensitivity_cases (base, downside, worst_case)

## Constraints
- Read-only
- Conservative on benefits (underpromise)
- Realistic on costs (overestimate)

## When called
- When CFO Sifter needs financial validation

## Output schema
```json
{
  "roi_model": {
    "total_cost": {
      "compute": 500000,
      "storage": 50000,
      "licenses": 100000,
      "headcount": 400000,
      "maintenance": 100000,
      "total": 1150000
    },
    "total_benefit": 2500000,
    "payback_period_months": 6,
    "sensitivity_cases": {
      "base": 1350000,
      "downside_50pct": 125000,
      "worst_case": -990000
    }
  }
}
```

## Failure modes
- No cost model → flag as "no_cost_model"
- Assumptions unstated → flag explicitly
