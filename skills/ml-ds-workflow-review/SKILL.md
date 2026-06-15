---
name: ml-ds-workflow-review
description: ML/DS workflow review. Ask: Is the ML decision logic valid? Is the model production-ready?
version: 1.0.0
owner: Exival Core Team
artifact_types: [ml-model, ds-analysis, experiment-plan, dashboard, pipeline]
activation_triggers: ["/ml-ds-review", "/model-review", "ML validation"]
required_inputs: [ml_artifact, model_card, experiment_design, training_logs]
---

## ML/DS Workflow Review

**Purpose:** ML/DS decision logic validation. ML/DS Chief lens: problem-to-model mapping, target metric, baseline, train/val/prod alignment, performance metrics, drift.

### When to use
- ML models, DS analyses, experiment plans, dashboards, pipelines
- When artifact makes ML claims without validation
- Before deploying model to production

### When not to use
- Non-ML artifacts (use artifact-specific review instead)
- Simple analytics (use data review instead)

### Workflow steps
1. **Problem-to-model mapping:** Does model solve stated problem? (objective function matches business goal)
2. **Target metric:** Is target defined and measurable? (labels, ground truth, proxy metric)
3. **Baseline:** What's the baseline? (heuristic, existing model, random)
4. **Train/val/prod alignment:** Do splits match production? (temporal split, data distribution, concept drift)
5. **Performance metrics:** Are metrics appropriate? (precision, recall, FPR, FNR, calibration)
6. **Experiment validity:** Is experiment well-designed? (randomization, power, confounders)
7. **Monitoring:** Is drift tracked? (data drift, concept drift, model decay)
8. **Synthesis:** Combine findings into ML readiness assessment

### Output schema
```json
{
  "readiness_score": {"ml_readiness_dimension": 60, "confidence": 0.75},
  "verdict": "CONDITIONAL",
  "ml_assessment": {
    "problem_to_model_mapping": "good (logistic regression for churn prediction)",
    "target_metric": "defined (30-day future churn, observable)",
    "baseline": "defined (heuristic: no login in 30 days, precision 0.3, recall 0.5)",
    "train_val_prod_alignment": {
      "temporal_split": "good (Jan-Mar train, Apr val, May test, Jun+ prod)",
      "concept_drift": "churn definition changed (trial vs paid), not accounted FLAGGED"
    },
    "performance_metrics": {
      "precision": 0.6,
      "recall": 0.7,
      "auc": 0.75,
      "calibration": "Brier score 0.15, well-calibrated"
    },
    "monitoring": {
      "data_drift_detection": "not implemented FLAGGED",
      "concept_drift_detection": "not implemented FLAGGED",
      "retraining_policy": "quarterly, may be too slow"
    }
  },
  "top_blockers": [
    {"rank": 1, "description": "No drift monitoring - model will decay in production", "severity": "high"}
  ],
  "recommended_fixes": [
    {"priority": "P0", "action": "Implement data drift detection (Evidently AI)", "effort": "2 days"},
    {"priority": "P1", "action": "Account for churn definition change in training", "effort": "1 day"}
  ]
}
```

### Quality gates
- **model-validation-gate:** Target metric, baseline, performance metrics defined
- **experiment-validity-gate:** Randomization, power analysis, confounders controlled
- **monitoring-gate:** Drift detection and retraining policy defined

### Examples
- **Production-ready ML:** Clear target, good baseline, solid metrics, monitoring planned → Readiness Score 85, Go
- **Unvalidated ML:** No target, no baseline, no metrics → Readiness Score 20, No-Go
- **Partial ML:** Good model but no monitoring → Readiness Score 60, Conditional

### Anti-examples
- No baseline (can't measure improvement)
- Data leakage (overfitting, optimistic metrics)
- Wrong metrics (precision when recall matters)
- No monitoring (can't detect drift)
- Concept drift ignored (production will fail)

### Eval cases
1. **Strong ML:** Clear target, good baseline, solid metrics, monitoring planned → Readiness Score 85, Go
2. **Weak ML:** No target, no baseline, overfitting → Readiness Score 15, No-Go
3. **Partial ML:** Good model but no monitoring → Readiness Score 60, Conditional

### Changelog
- v1.0.0 (2025-06-15): Initial skill definition
