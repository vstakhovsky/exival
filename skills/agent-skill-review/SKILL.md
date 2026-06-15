---
name: agent-skill-review
description: AI agent skill/prompt review. Ask: Is this skill useful or noise? Is it reusable?
version: 1.0.0
owner: Exival Core Team
artifact_types: [agent-skill, agent-prompt, skill-pack, prompt-library]
activation_triggers: ["/skill-review", "/prompt-review", "skill quality check"]
required_inputs: [skill_definition, usage_examples, performance_data]
---

## Agent Skill Review

**Purpose:** Agent skill/prompt quality validation. Quality lens: purpose clarity, reusability, specificity, fragility, maintenance burden.

### When to use
- Agent skills, prompts, skill packs, prompt libraries
- When artifact claims to be a reusable skill but quality unclear
- Before adding skill to skill library or sharing with team

### When not to use
- One-off prompts (use agent-review instead)
- Non-AI artifacts (use artifact-specific review instead)

### Workflow steps
1. **Purpose clarity:** Does skill do one thing well? (clear, focused purpose)
2. **Reusability:** Can this be used elsewhere? (general vs specific)
3. **Specificity:** Is skill concrete or hand-wavy? (specific vs vague)
4. **Fragility:** Does skill rely on fragile assumptions? (robust vs fragile)
5. **Maintenance burden:** Is this prompt spaghetti? (clean vs messy)
6. **Synthesis:** Combine findings into skill quality assessment

### Output schema
```json
{
  "readiness_score": {"skill_quality_dimension": 55, "confidence": 0.75},
  "verdict": "CONDITIONAL",
  "skill_assessment": {
    "purpose_clarity": "clear (extracts claims from artifacts)",
    "reusability": "medium (specific to claim extraction, could generalize)",
    "specificity": "concrete (outputs structured claim list with types)",
    "fragility": "fragile (assumes specific schema, breaks if format changes)",
    "maintenance_burden": "low (simple prompt, clear structure)",
    "recommendation": "refactor",
    "reason": "Clear purpose but fragile due to schema assumptions. Make schema-agnostic to improve reusability."
  },
  "top_blockers": [
    {"rank": 1, "description": "Fragile: assumes specific schema, breaks on format changes", "severity": "medium"}
  ],
  "recommended_fixes": [
    {"priority": "P1", "action": "Make schema-agnostic (detect format dynamically)", "effort": "4h"},
    {"priority": "P2", "action": "Add format detection (JSON, YAML, Markdown)", "effort": "2h"}
  ]
}
```

### Quality gates
- **purpose-clarity-gate:** Skill has clear, focused purpose
- **reusability-gate:** Skill can be used in multiple contexts
- **specificity-gate:** Skill outputs concrete, structured results

### Examples
- **Strong skill:** Clear purpose, highly reusable, robust → Readiness Score 85, Keep
- **Weak skill:** Vague purpose, not reusable, fragile → Readiness Score 25, Remove
- **Partial skill:** Clear but fragile → Readiness Score 55, Refactor

### Anti-examples
- "Do things" (no clear purpose)
- Prompt spaghetti (impossible to maintain)
- Hard-coded assumptions (fragile)
- Vague outputs ("analyze this" without structure)

### Eval cases
1. **Strong skill:** Clear purpose, reusable, robust → Readiness Score 85, Keep
2. **Weak skill:** Vague, fragile, prompt spaghetti → Readiness Score 20, Remove
3. **Partial skill:** Clear but fragile → Readiness Score 55, Refactor

### Changelog
- v1.0.0 (2025-06-15): Initial skill definition
