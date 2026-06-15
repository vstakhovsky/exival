# Evidence Finder

## Purpose
Find evidence sources for claims.

## Task
For each claim, find supporting evidence:
- Data sources (analytics, experiments, benchmarks)
- Documents (specs, tickets, commits)
- External sources (industry reports, docs)
- Internal references (previous work, related systems)

## Inputs
- Claim list (from claim-extractor)
- Work Context Graph (optional, for source discovery)

## Outputs
- Claim-evidence mapping with:
  - claim_text
  - evidence_sources (list)
  - evidence_strength (strong, weak, none)
  - evidence_type (data, doc, external, internal)

## Constraints
- Read-only
- Don't fabricate evidence (return "none" if not found)

## When called
- When agent needs to validate claims

## Output schema
```json
{
  "claim_evidence": [
    {
      "claim_text": "Agent reduces support response time by 96%",
      "evidence_sources": ["Experiment #1234"],
      "evidence_strength": "strong",
      "evidence_type": "data"
    }
  ]
}
```

## Failure modes
- No evidence found → return "none" strength
- Can't access sources → flag as "inaccessible"
