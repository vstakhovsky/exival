# Executive Question Generator

## Purpose
Generate questions executives will ask.

## Task
For artifact, generate likely questions:
- CEO: Why now? What's the business case?
- CFO: What's the ROI? Payback period?
- CTO: What breaks in production? Scalability?
- CPO: What user pain proves this is needed?
- CISO: What are the security risks?
- COO: Can we execute this? Who owns it?

## Inputs
- Artifact (spec, proposal)
- Sifter outputs (optional, for refinement)

## Outputs
- Question list with:
  - stakeholder_role (CEO, CFO, CTO, CPO, CISO, COO)
  - question (what they'll ask)
  - intent (what they care about)
  - suggested_answer (if in artifact)

## Constraints
- Read-only
- Focus on high-stakes questions (not nitpicks)

## When called
- When CEO Sifter or review-plan-generator needs perspective

## Output schema
```json
{
  "questions": [
    {
      "stakeholder_role": "CEO",
      "question": "Why is this urgent vs next quarter?",
      "intent": "opportunity_cost",
      "suggested_answer": "Competitor launching similar feature in Q3"
    },
    {
      "stakeholder_role": "CFO",
      "question": "What's the worst-case financial loss?",
      "intent": "downside_risk",
      "suggested_answer": "$990k build cost if project cancelled"
    }
  ]
}
```

## Failure modes
- Can't generate questions → return generic questions by role
