# ML Model Risk Checker

## Purpose
Check ML model for production risks.

## Task
Verify model has:
- Target metric defined (what are we predicting?)
- Baseline comparison (better than random/heuristic?)
- Performance metrics (precision, recall, FPR, FNR, calibration)
- Train/val/test split (temporal? randomized?)
- Data leakage check (is target in features?)
- Concept drift (is production like training?)
- Cost of errors (FP vs FN impact?)
- Monitoring plan (drift, decay, retraining)

## Inputs
- Model card (if exists)
- Training logs (if exists)
- Model metadata

## Outputs
- Risk assessment with:
  - target_metric_defined (true/false)
  - baseline_defined (true/false)
  - performance_metrics_reported (list)
  - train_val_test_split_defined (true/false)
  - data_leakage_risk (none, low, medium, high)
  - concept_drift_risk (none, low, medium, high)
  - error_cost_analysis (done, not_done)
  - monitoring_plan (exists, missing)
  - readiness_score (0-1)

## Constraints
- Read-only
- Conservative on ML risk (assume failure if not proven)

## When called
- When ML/DS Chief Sifter reviews model

## Output schema
```json
{
  "risk_assessment": {
    "target_metric_defined": true,
    "baseline_defined": true,
    "performance_metrics_reported": ["precision", "recall", "auc"],
    "train_val_test_split_defined": true,
    "data_leakage_risk": "low",
    "concept_drift_risk": "medium",
    "error_cost_analysis": "not_done",
    "monitoring_plan": "missing",
    "readiness_score": 0.5
  }
}
```

## Failure modes
- No model info → flag as "no_model_info"
- Can't assess → flag as "manual_review_required"
