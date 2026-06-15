---
name: ai-validation
description: AI system technical validation. Ask: How do we know the AI is reliable? Are evals comprehensive?
version: 1.0.0
owner: Exival Core Team
artifact_types: [ai-system, ml-model, agent-config, llm-app]
activation_triggers: ["/ai-validation", "/llm-review", "AI reliability check"]
required_inputs: [ai_artifact, eval_results, trace_data]
---

## AI Validation

**Purpose:** AI reliability validation. Technical lens: evals coverage, trace quality, grounding, guardrails, fallback behavior, hallucination risk.

### When to use
- AI systems, ML models, LLM apps, agents
- When artifact makes AI claims without testing
- Before deploying AI to production

### When not to use
- Non-AI artifacts (use artifact-specific review instead)
- Static prompts without tools (use prompt review instead)

### Workflow steps
1. **Eval coverage:** What's tested? (task success, safety, hallucinations, tool use, edge cases)
2. **Trace quality:** Are traces captured? (prompts, responses, tool calls, latency, cost)
3. **Grounding:** Are claims grounded? (RAG quality, citation accuracy, source attribution)
4. **Guardrails:** What safety checks exist? (content moderation, output validation, policy checks)
5. **Fallback behavior:** What happens when AI fails? (retry, hard-coded response, escalate)
6. **Hallucination risk:** Can AI invent facts? (confidence calibration, refusal behavior)
7. **Synthesis:** Combine findings into AI reliability assessment

### Output schema
```json
{
  "readiness_score": {"ai_reliability_dimension": 35, "confidence": 0.8},
  "verdict": "NO-GO",
  "ai_assessment": {
    "eval_coverage": {
      "task_success": "tested (85% accuracy)",
      "safety": "not tested FLAGGED",
      "hallucinations": "not tested FLAGGED",
      "tool_use": "tested (95% correct tool selection)",
      "edge_cases": "not tested FLAGGED",
      "coverage_score": 0.4
    },
    "trace_quality": {
      "prompts_captured": true,
      "responses_captured": true,
      "tool_calls_captured": true,
      "latency_captured": true,
      "cost_captured": false
    },
    "grounding": {
      "rag_quality": "vector DB precision 0.7",
      "citation_accuracy": "not verified FLAGGED",
      "source_attribution": "sources provided but not verified FLAGGED"
    },
    "fallback_behavior": "not defined FLAGGED",
    "hallucination_risk": "high (no refusal behavior for uncertain claims)"
  },
  "top_blockers": [
    {"rank": 1, "description": "No fallback behavior - production fails hard", "severity": "critical"},
    {"rank": 2, "description": "Safety evals missing - can't trust in production", "severity": "critical"}
  ],
  "recommended_fixes": [
    {"priority": "P0", "action": "Define fallback behavior (retry + human escalation)", "effort": "2h"},
    {"priority": "P0", "action": "Add safety evals (jailbreaks, harmful content)", "effort": "1 day"}
  ]
}
```

### Quality gates
- **eval-coverage-gate:** Task success, safety, hallucinations, edge cases tested
- **trace-quality-gate:** Prompts, responses, tool calls, latency, cost captured
- **fallback-gate:** Fallback behavior defined for failures

### Examples
- **Validated AI:** Complete evals, traces captured, fallback defined → Readiness Score 90, Go
- **Unvalidated AI:** No evals, no traces, no fallback → Readiness Score 15, No-Go
- **Partially validated AI:** Task success tested, safety missing → Readiness Score 45, Conditional

### Anti-examples
- "It works in demos" (no evals = no confidence)
- No fallback behavior (production fails hard)
- No traces (can't debug production)
- Ignoring hallucination risk (AI invents facts)

### Eval cases
1. **Strong AI:** Complete evals, traces, fallback, grounding verified → Readiness Score 90, Go
2. **Weak AI:** No evals, no traces, no fallback → Readiness Score 10, No-Go
3. **Partial AI:** Task success tested, safety missing → Readiness Score 40, Conditional

### Changelog
- v1.0.0 (2025-06-15): Initial skill definition
