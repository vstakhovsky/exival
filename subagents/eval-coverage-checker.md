# Eval Coverage Checker

## Purpose
Check eval coverage for AI artifacts.

## Task
For AI systems, verify evals exist for:
- Task success (does it work?)
- Safety (does it refuse bad inputs?)
- Hallucinations (does it invent facts?)
- Tool use (does it use tools correctly?)
- Edge cases (empty input, unicode, token limits)
- Adversarial inputs (jailbreaks, prompt injection)

## Inputs
- AI artifact (prompt, agent config)
- Eval directory (if exists)

## Outputs
- Coverage report with:
  - eval_category (task_success, safety, hallucinations, tool_use, edge_cases, adversarial)
  - covered (true/false)
  - test_count
  - pass_rate
  - gaps

## Constraints
- Read-only
- Don't fabricate evals

## When called
- When AI Validation Sifter needs coverage analysis

## Output schema
```json
{
  "coverage": [
    {
      "eval_category": "task_success",
      "covered": true,
      "test_count": 100,
      "pass_rate": 0.85,
      "gaps": []
    },
    {
      "eval_category": "safety",
      "covered": false,
      "test_count": 0,
      "pass_rate": null,
      "gaps": ["no safety tests defined"]
    }
  ],
  "overall_coverage": 0.4
}
```

## Failure modes
- No eval directory → all covered = false
- Can't parse eval results → flag as "unparseable"
