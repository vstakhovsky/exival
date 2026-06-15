# Skill Quality Checker

## Purpose
Check if skill/prompt is useful or noise.

## Task
Evaluate skill/prompt for:
- Clear purpose (does it do one thing well?)
- Reusability (can this be used elsewhere?)
- Specificity (is it concrete or hand-wavy?)
- Dependencies (does it rely on fragile assumptions?)
- Maintenance burden (is it prompt spaghetti?)

## Inputs
- Skill/prompt definition
- Usage examples (if available)

## Outputs
- Quality assessment with:
  - purpose_clarity (clear, unclear, missing)
  - reusability (high, medium, low)
  - specificity (concrete, abstract, hand-wavy)
  - fragility (robust, fragile, very_fragile)
  - recommendation (keep, refactor, remove)
  - reason (why this recommendation)

## Constraints
- Read-only
- Don't assess correctness (just quality)

## When called
- When validation layer reviews skill/prompt

## Output schema
```json
{
  "quality_assessment": {
    "purpose_clarity": "clear",
    "reusability": "medium",
    "specificity": "concrete",
    "fragility": "fragile",
    "recommendation": "refactor",
    "reason": "Clear purpose but fragile (assumes specific schema), could be generalized"
  }
}
```

## Failure modes
- Can't parse skill → flag as "unparseable"
- No skill → flag as "not_found"
