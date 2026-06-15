---
name: ab-test-review
description: A/B test design review. Ask: Is this experiment well-designed? Will results be valid?
version: 1.0.0
owner: Exival Core Team
artifact_types: [ab-test-plan, experiment-design, experiment-proposal]
activation_triggers: ["/ab-test-review", "/experiment-review", "A/B test validation"]
required_inputs: [experiment_design, hypothesis, metrics_plan]
---

## A/B Test Review

**Purpose:** A/B experiment validity. Data + ML/DS lenses: hypothesis, metrics, sample size, randomization, confounders, pre-registration.

### When to use
- A/B test plans, experiment designs, experiment proposals
- When artifact claims to test but design unclear
- Before running experiment (design review) or analyzing results (validity check)

### When not to use
- Non-experimental artifacts (use artifact-specific review instead)
- Retrospective analysis (use causal inference review instead)

### Workflow steps
1. **Hypothesis:** What are we testing? (clear, falsifiable hypothesis)
2. **Metrics:** Are metrics valid? (primary metric, secondary metrics, guardrail metrics)
3. **Sample size:** Is power adequate? (power calculation, minimum detectable effect)
4. **Randomization:** How are users assigned? (randomization method, stratification)
5. **Confounders:** Are confounders controlled? (day-of-week, seasonality, user segments)
6. **Pre-registration:** Was hypothesis registered before test? (pre-registration, p-hacking risk)
7. **Statistical plan:** What test will be used? (statistical test, significance threshold)
8. **Synthesis:** Combine findings into experiment validity assessment

### Output schema
```json
{
  "readiness_score": {"experiment_validity_dimension": 65, "confidence": 0.8},
  "verdict": "CONDITIONAL",
  "experiment_assessment": {
    "hypothesis": {
      "defined": true,
      "falsifiable": true,
      "hypothesis": "AI agent reduces support response time from 8h to 5min"
    },
    "metrics": {
      "primary_metric": "response_time (minutes)",
      "secondary_metrics": ["CSAT", "resolution_rate"],
      "guardrail_metrics": ["escalation_rate", "customer_complaints"],
      "valid": true
    },
    "sample_size": {
      "power_calculation": "not done FLAGGED",
      "minimum_detectable_effect": "not specified FLAGGED",
      "planned_sample_size": 1000
    },
    "randomization": {
      "method": "randomized_controlled_trial (50/50 split)",
      "stratification": "not used FLAGGED"
    },
    "confounders": {
      "controlled": ["day_of_week"],
      "uncontrolled": ["seasonality", "user_segment"] FLAGGED
    },
    "pre_registration": {
      "pre_registered": false,
      "p_hacking_risk": "medium"
    },
    "statistical_plan": {
      "statistical_test": "t-test",
      "significance_threshold": 0.05,
      "defined": true
    }
  },
  "top_blockers": [
    {"rank": 1, "description": "No power calculation - can't detect effect if it exists", "severity": "high"}
  ],
  "recommended_fixes": [
    {"priority": "P0", "action": "Add power calculation (80% power for 5min reduction)", "effort": "2h"},
    {"priority": "P1", "action": "Control for seasonality and user segment", "effort": "1 day"}
  ]
}
```

### Quality gates
- **hypothesis-gate:** Clear, falsifiable hypothesis defined
- **metrics-gate:** Primary, secondary, guardrail metrics defined and valid
- **power-gate:** Power calculation done, sample size adequate

### Examples
- **Valid experiment:** Clear hypothesis, valid metrics, power calculated, confounders controlled → Readiness Score 90, Go
- **Invalid experiment:** No hypothesis, no power, confounders ignored → Readiness Score 25, No-Go
- **Partial experiment:** Hypothesis clear but no power calculation → Readiness Score 60, Conditional

### Anti-examples
- "We'll test and see what happens" (no hypothesis)
- No power calculation (can't detect effect)
- Confounders ignored (biased results)
- No pre-registration (p-hacking risk)

### Eval cases
1. **Valid experiment:** Clear hypothesis, power calculated, confounders controlled → Readiness Score 90, Go
2. **Invalid experiment:** No hypothesis, no power → Readiness Score 20, No-Go
3. **Partial experiment:** Hypothesis clear but no power → Readiness Score 55, Conditional

### Changelog
- v1.0.0 (2025-06-15): Initial skill definition
