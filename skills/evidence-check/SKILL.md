---
name: evidence-check
description: Evidence quality check. Ask: What evidence proves these claims? Is the data reliable?
version: 1.0.0
owner: Exival Core Team
artifact_types: [spec, proposal, analysis, experiment-report]
activation_triggers: ["/evidence-check", "/data-check", "evidence validation"]
required_inputs: [artifact_text, claims_list, data_sources]
---

## Evidence Check

**Purpose:** Evidence quality validation. Data lens: source quality, data quality, metrics validity, causal claims validity.

### When to use
- Any artifact that makes claims without evidence
- When artifact cites data but quality is unclear
- When causal claims are made (X causes Y) without experimental design

### When not to use
- Purely technical specs (use CTO Sifter instead)
- Opinion pieces without data claims (use artifact-specific review)

### Workflow steps
1. **Extract claims:** What does this artifact assert as true?
2. **Source quality:** Where does data come from? (production analytics, experiments, benchmarks, anecdotes)
3. **Data quality:** Is data reliable? (sample size, selection bias, measurement error, freshness)
4. **Metrics validity:** Are metrics valid? (definitions, denominators, normalization, seasonality)
5. **Causal claims:** Is causality justified? (A/B test, quasi-experiment, or just correlation?)
6. **Synthesis:** Combine findings into evidence quality assessment

### Output schema
```json
{
  "readiness_score": {"evidence_dimension": 45, "confidence": 0.6},
  "verdict": "CONDITIONAL",
  "evidence_assessment": {
    "source_quality": "strong (production analytics, A/B test)",
    "data_quality": "mixed (good sample size, US-only selection bias)",
    "metrics_validity": "good (CSAT defined, denominators correct)",
    "causal_claims": "strong (randomized experiment justifies causality)"
  },
  "top_blockers": [
    {"rank": 1, "description": "US-only data generalized globally - selection bias", "severity": "medium"}
  ],
  "recommended_fixes": [
    {"priority": "P1", "action": "Add global sample to validate US findings", "effort": "2 weeks"},
    {"priority": "P2", "action": "Document selection bias as limitation", "effort": "30min"}
  ]
}
```

### Quality gates
- **evidence-gate:** Every claim has evidence source or is flagged as assumption
- **data-quality-gate:** Sample size, selection bias, measurement error assessed
- **causality-gate:** Causal claims justified by experiment or flagged as correlation

### Examples
- **Strong evidence:** Production analytics, randomized A/B test, valid metrics, sufficient sample → Readiness Score 85, Go
- **Weak evidence:** Anecdotes ("sales team says"), no data, correlation as causality → Readiness Score 20, No-Go
- **Mixed evidence:** Good experiment but selection bias → Readiness Score 55, Conditional (address bias)

### Anti-examples
- Anecdotes as data (sales team claims vs actual metrics)
- Correlation as causation (users adopted feature → feature caused adoption)
- Undefined metrics ("engagement" without definition)
- No denominators (absolute numbers without context)
- Selection bias ignored (US-only results generalized globally)

### Eval cases
1. **Strong evidence:** Production analytics, A/B test, valid metrics, 10k sample → Readiness Score 85, Go
2. **Weak evidence:** Sales team anecdotes, no data, correlation=causation → Readiness Score 15, No-Go
3. **Mixed evidence:** Good experiment but US-only bias → Readiness Score 50, Conditional

### Changelog
- v1.0.0 (2025-06-15): Initial skill definition
