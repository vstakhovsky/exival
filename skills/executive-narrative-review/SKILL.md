---
name: executive-narrative-review
description: Executive narrative quality review. Ask: Can this be explained to leadership in 2 minutes?
version: 1.0.0
owner: Exival Core Team
artifact_types: [board-memo, executive-summary, leadership-presentation]
activation_triggers: ["/narrative-review", "/executive-summary-review", "leadership narrative check"]
required_inputs: [narrative_text, stakeholder_audience, business_context]
---

## Executive Narrative Review

**Purpose:** Executive narrative quality. CEO lens: clarity, conciseness, completeness, downside case.

### When to use
- Board memos, executive summaries, leadership presentations
- When artifact needs to communicate to C-level or board
- Before presenting to leadership (board meeting, exec review)

### When not to use
- Technical artifacts (use technical review instead)
- Detailed specs (use summary instead)

### Workflow steps
1. **Clarity:** Is the narrative clear? (what are we doing, why, what's the outcome)
2. **Conciseness:** Is it concise? (can be explained in 2 minutes)
3. **Completeness:** Is the story complete? (problem, solution, benefit, risk, ask)
4. **Downside case:** What happens if this fails? (risks, mitigations, alternatives)
5. **Executive questions:** What will leaders ask? (preempt common questions)
6. **Synthesis:** Combine findings into narrative quality assessment

### Output schema
```json
{
  "readiness_score": {"narrative_quality_dimension": 70, "confidence": 0.85},
  "verdict": "CONDITIONAL",
  "narrative_assessment": {
    "clarity": {
      "what": "clear (deploy AI agent for customer support)",
      "why": "clear (reduce support response time from 8h to 5min)",
      "outcome": "clear (96x faster response, $2.5M/yr cost avoidance)"
    },
    "conciseness": {
      "can_be_explained_in_2min": true,
      "word_count": 300,
      "appropriate_length": true
    },
    "completeness": {
      "problem": "included (support response time too slow)",
      "solution": "included (AI agent for 80% of tickets)",
      "benefit": "included (96x faster, $2.5M savings)",
      "risk": "not included FLAGGED",
      "ask": "included (approve $1.15M budget for pilot)"
    },
    "downside_case": {
      "included": false,
      "gap": "no discussion of what happens if pilot fails FLAGGED"
    },
    "executive_questions": [
      {"role": "CFO", "question": "What's the worst-case loss?", "preempted": false},
      {"role": "CTO", "question": "What breaks in production?", "preempted": true},
      {"role": "CEO", "question": "Why now vs next quarter?", "preempted": false}
    ]
  },
  "top_blockers": [
    {"rank": 1, "description": "No downside case - leaders will ask what happens if this fails", "severity": "high"}
  ],
  "recommended_fixes": [
    {"priority": "P0", "action": "Add downside case section (what if pilot fails, what's the fallback)", "effort": "1h"},
    {"priority": "P1", "action": "Preempt CFO question: add worst-case financial loss", "effort": "30min"}
  ]
}
```

### Quality gates
- **clarity-gate:** Problem, solution, outcome clearly stated
- **completeness-gate:** Problem, solution, benefit, risk, ask all included
- **downside-gate:** Downside case included (what if this fails?)

### Examples
- **Strong narrative:** Clear, concise, complete, downside included → Readiness Score 90, Go
- **Weak narrative:** Vague, incomplete, no downside case → Readiness Score 30, No-Go
- **Partial narrative:** Clear but missing downside case → Readiness Score 65, Conditional

### Anti-examples
- "We're doing an AI thing" (unclear what, why, outcome)
- No downside case (leaders will ask: what happens if this fails?)
- Missing ask (what do you want from me?)
- Too long (can't be explained in 2 minutes)

### Eval cases
1. **Strong narrative:** Clear, concise, complete, downside → Readiness Score 90, Go
2. **Weak narrative:** Vague, incomplete, no downside → Readiness Score 25, No-Go
3. **Partial narrative:** Clear but no downside → Readiness Score 60, Conditional

### Changelog
- v1.0.0 (2025-06-15): Initial skill definition
