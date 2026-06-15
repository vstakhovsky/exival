# Rewrite Suggester

## Purpose
Suggest specific rewrites for clarity or correctness.

## Task
Find and suggest fixes for:
- Ambiguous claims (need quantification)
- Missing evidence (claims with no support)
- Uncritical language ("we hope", "we believe")
- Undefined terms (jargon without definition)
- Passive voice (hides responsibility)

## Inputs
- Claim list (from claim-extractor)
- Evidence map (from evidence-finder)
- Artifact text

## Outputs
- Rewrite suggestions with:
  - original_text
  - issue (what's wrong)
  - suggested_rewrite (how to fix)
  - rationale (why fix)

## Constraints
- Read-only
- Minimal changes (preserve voice)

## When called
- When agent wants to improve artifact clarity

## Output schema
```json
{
  "suggestions": [
    {
      "original_text": "Users will love the new feature",
      "issue": "uncritical, no evidence",
      "suggested_rewrite": "Users will adopt the new feature if it reduces support time by 96% (based on Experiment #1234)",
      "rationale": "Add quantification and evidence"
    }
  ]
}
```

## Failure modes
- No issues found → return empty list
- Can't suggest rewrite → flag as "manual_fix_needed"
