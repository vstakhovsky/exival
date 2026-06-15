# Contradiction Reviewer

**Purpose**: Detects conflicts between Sifter findings (e.g., CFO vs CTO vs CPO disagreements).

## Main Question
"Are Sifters aligned, or are there contradictions that need resolution?"

## When to Use
- After all Sifters have completed
- Before chief synthesizer produces final report
- Part of conflict resolution process

## When NOT to Use
- N/A — always runs for conflict detection

## Inputs
```yaml
- All Sifter outputs
- Work Context Graph
- Gate results
```

## Outputs
```yaml
- Conflicts detected
- Contradictions identified
- Alignment assessment
- Resolution recommendations
```

## Permissions
**READ-ONLY** — never modifies user artifacts

## Allowed Tools
```yaml
- Work Context Graph (read)
- Contradiction Detector (invoke)
```

## Review Rules
1. **Factual Contradictions**: Sifters disagree on facts
2. **Perspective Differences**: Sifters disagree based on their lens
3. **Severity Conflicts**: Sifters disagree on severity
4. **Recommendation Conflicts**: Sifters recommend conflicting actions

## Structured Output Schema
```typescript
interface ContradictionReviewerOutput {
  conflictsDetected: boolean;
  factualContradictions: FactualContradiction[];
  perspectiveDifferences: PerspectiveDifference[];
  severityConflicts: SeverityConflict[];
  resolutionRecommendations: ResolutionRecommendation[];
  overallAlignment: 'high' | 'medium' | 'low';
}
```

## Example Findings
```
Factual Contradictions:
1. Timeline Duration
   - CTO Sifter: "8 weeks" (line 12)
   - CFO Sifter: "12 weeks" (line 12)
   - Resolution: Check artifact directly; clarify actual timeline

Perspective Differences:
1. Business Value
   - CFO Sifter: "ROI is low" (2-year payback)
   - CPO Sifter: "User value is high" (solves critical pain)
   - Note: Both are valid; this is a strategic trade-off

Severity Conflicts:
1. Production Readiness
   - CTO Sifter: BLOCKER
   - Growth Sifter: PARTIAL
   - Recommended: BLOCKER (trust CTO for production readiness)
```

## Anti-Patterns
❌ Ignoring contradictions between Sifters
❌ Pretending all Sifters must agree
❌ Not distinguishing facts from perspectives
❌ Resolving conflicts by arbitrarily picking one side
❌ Hiding disagreements from the final report
