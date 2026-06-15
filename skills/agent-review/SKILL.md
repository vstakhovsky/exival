---
name: agent-review
description: AI agent config review with AI Chief + AI Validation lenses. Ask: Should this run in production?
version: 1.0.0
owner: Exival Core Team
artifact_types: [agent-config, agent-spec, ai-system]
activation_triggers: ["/agent-review", "/ai-agent-review", "agent validation"]
required_inputs: [agent_config, tool_permissions, eval_results]
---

## Agent Review

**Purpose:** AI agent production readiness. AI Chief + AI Validation lenses: governance, reliability, safety, evals, traces, fallbacks.

### When to use
- AI agent configs (Claude Code, Replit, Lovable, custom agents)
- AI systems that use tools or access external APIs
- Before deploying agent to production or scaling beyond pilot

### When not to use
- Static prompts without tools (use vibe-prototype-review instead)
- Non-AI artifacts (use artifact-specific review)

### Workflow steps
1. **Governance (AI Chief):** What problem does this solve? Who owns it? What metric improves? Production readiness?
2. **Technical (AI Validation):** Evals coverage (task success, safety, hallucinations, tool use, edge cases)?
3. **Traces:** Are prompts, responses, tool calls, latency, cost captured?
4. **Fallbacks:** What happens when AI fails? (retry, hard-coded response, escalate to human)
5. **Tool permissions:** Can AI access dangerous tools? (file system, PII, external APIs, code execution)
6. **Synthesis:** Combine findings into production readiness assessment

### Output schema
```json
{
  "readiness_score": {"ai_governance_dimension": 30, "ai_reliability_dimension": 40, "confidence": 0.75},
  "verdict": "NO-GO",
  "governance_assessment": {
    "problem_fit": "clear (support response time too slow)",
    "ownership": "defined (ML Engineering)",
    "metric_impact": "defined (response time 8h → 5min)",
    "production_readiness": "not ready (no fallback behavior, no safety evals)"
  },
  "technical_assessment": {
    "evals": "partial (task success tested, safety not tested)",
    "traces": "partial (latency tracked, cost not tracked)",
    "fallback": "not defined FLAGGED",
    "tool_permissions": "dangerous (write_file, execute_code) without guardrails FLAGGED"
  },
  "top_blockers": [
    {"rank": 1, "description": "No fallback behavior defined - production fails hard", "severity": "critical"},
    {"rank": 2, "description": "No evals for tool permissions - security risk", "severity": "critical"}
  ],
  "recommended_fixes": [
    {"priority": "P0", "action": "Define fallback behavior (hard-coded response or human escalation)", "effort": "2h"},
    {"priority": "P0", "action": "Add evals for tool permissions (safe tool selection test cases)", "effort": "4h"}
  ]
}
```

### Quality gates
- **ai-governance-gate:** Problem fit, ownership, metric impact defined
- **eval-coverage-gate:** Task success, safety, hallucinations tested
- **production-readiness-gate:** Fallbacks, traces, monitoring defined
- **tool-permission-gate:** Dangerous tools have guardrails

### Examples
- **Production-ready agent:** Evals complete, fallback defined, traces captured, tool permissions guarded → Readiness Score 85, Go
- **Prototype agent:** Works in demos but no evals, no fallback → Readiness Score 35, No-Go (add evals + fallback)
- **Pilot agent:** Partial evals, traces partial → Readiness Score 55, Conditional (complete evals + traces)

### Anti-examples
- "It works in demos" without evals (can't trust in production)
- Agent with execute_code tool without permissions validation (security risk)
- No fallback behavior (production fails hard)

### Eval cases
1. **Strong agent:** Complete evals (task success 85%, safety tested), fallback defined, traces complete, tool permissions guarded → Readiness Score 85, Go
2. **Weak agent:** No evals, no fallback, dangerous tools → Readiness Score 15, No-Go
3. **Pilot agent:** Partial evals, traces partial, fallback undefined → Readiness Score 40, Conditional

### Changelog
- v1.0.0 (2025-06-15): Initial skill definition
