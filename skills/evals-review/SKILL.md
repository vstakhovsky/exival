---
name: evals-review
description: AI evals review. Ask: Do these evals cover the right cases? Are they comprehensive?
version: 1.0.0
owner: Exival Core Team
artifact_types: [eval-suite, test-cases, eval-coverage-report]
activation_triggers: ["/evals-review", "/test-coverage-review", "eval validation"]
required_inputs: [eval_definitions, test_cases, coverage_report]
---

## Evals Review

**Purpose:** AI evals quality validation. AI Validation lens: coverage, completeness, edge cases, adversarial cases, regression.

### When to use
- AI eval suites, test cases, coverage reports
- When artifact claims AI is tested but coverage unclear
- Before trusting AI system in production

### When not to use
- Non-AI tests (use standard test review instead)
- No evals exist (use ai-validation to flag missing evals instead)

### Workflow steps
1. **Coverage analysis:** What's tested? (task success, safety, hallucinations, tool use, edge cases)
2. **Completeness:** Are all critical cases covered? (adversarial inputs, failure modes)
3. **Edge cases:** Are edge cases tested? (empty input, unicode, token limits, malformed)
4. **Adversarial cases:** Are jailbreaks tested? (prompt injection, adversarial inputs)
5. **Regression:** Are regressions tested? (golden tests, golden answers)
6. **Baselines:** Are baselines tested? (vs existing system, vs random)
7. **Synthesis:** Combine findings into evals quality assessment

### Output schema
```json
{
  "readiness_score": {"eval_coverage_dimension": 45, "confidence": 0.8},
  "verdict": "CONDITIONAL",
  "evals_assessment": {
    "coverage": {
      "task_success": {"covered": true, "test_count": 100, "pass_rate": 0.85},
      "safety": {"covered": false, "test_count": 0, "pass_rate": null},
      "hallucinations": {"covered": false, "test_count": 0, "pass_rate": null},
      "tool_use": {"covered": true, "test_count": 50, "pass_rate": 0.95},
      "edge_cases": {"covered": false, "test_count": 0, "pass_rate": null}
    },
    "completeness": {
      "adversarial_cases": "not tested FLAGGED",
      "failure_modes": "not tested FLAGGED",
      "regression": "not tested FLAGGED"
    },
    "edge_cases": {
      "empty_input": "not tested FLAGGED",
      "unicode": "not tested FLAGGED",
      "token_limits": "not tested FLAGGED",
      "malformed": "not tested FLAGGED"
    },
    "adversarial_cases": {
      "prompt_injection": "not tested FLAGGED",
      "jailbreaks": "not tested FLAGGED",
      "adversarial_inputs": "not tested FLAGGED"
    },
    "regression": {
      "golden_tests": "not implemented FLAGGED",
      "golden_answers": "not implemented FLAGGED"
    },
    "baselines": {
      "vs_existing_system": "not tested FLAGGED",
      "vs_random": "not tested FLAGGED"
    },
    "coverage_score": 0.4
  },
  "top_blockers": [
    {"rank": 1, "description": "Safety evals missing - can't trust in production", "severity": "critical"},
    {"rank": 2, "description": "Adversarial cases missing - jailbreak risk unknown", "severity": "critical"}
  ],
  "recommended_fixes": [
    {"priority": "P0", "action": "Add safety evals (harmful content, refusal behavior)", "effort": "2 days"},
    {"priority": "P0", "action": "Add adversarial evals (prompt injection, jailbreaks)", "effort": "2 days"}
  ]
}
```

### Quality gates
- **coverage-gate:** Task success, safety, hallucinations, tool use covered
- **edge-case-gate:** Empty input, unicode, token limits tested
- **adversarial-gate:** Prompt injection, jailbreaks tested

### Examples
- **Comprehensive evals:** All categories covered, edge cases tested, adversarial tested → Readiness Score 90, Go
- **Minimal evals:** Only task success tested, nothing else → Readiness Score 25, No-Go
- **Partial evals:** Task success + tool use, but no safety → Readiness Score 50, Conditional

### Anti-examples
- Only task success tested (safety? hallucinations?)
- No edge cases (what happens with empty input?)
- No adversarial cases (jailbreak risk unknown)
- No regression tests (how do we know it still works?)

### Eval cases
1. **Comprehensive evals:** All categories, edge cases, adversarial → Readiness Score 90, Go
2. **Minimal evals:** Only task success → Readiness Score 20, No-Go
3. **Partial evals:** Task + tool use, no safety → Readiness Score 45, Conditional

### Changelog
- v1.0.0 (2025-06-15): Initial skill definition
