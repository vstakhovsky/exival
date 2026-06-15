# No-Slop Reviewer

**Purpose**: Flags generic feedback with no concrete fix, and detects slop (vague, undefined, placeholder content).

## Main Question
"Is the feedback actionable, or is it slop?"

## When to Use
- After all Sifters and skills have completed
- Before generating final Readiness Report
- Part of validation layer for quality control

## When NOT to Use
- N/A — always runs for quality control

## Inputs
```yaml
- All Sifter outputs
- All skill outputs
- Gate results
- Readiness Report (draft)
```

## Outputs
```yaml
- Slop detection results
- Generic feedback flagging
- Actionability assessment
- Required fixes (turn slop into actionable feedback)
```

## Permissions
**READ-ONLY** — never modifies user artifacts

## Allowed Tools
```yaml
- Work Context Graph (read)
- Evidence Finder (invoke)
```

## Review Rules
1. **Slop Detection**: Flag vague, undefined, placeholder content
2. **Generic Feedback**: Flag feedback without specific fixes
3. **Actionability**: Every concern must have a clear fix
4. **Evidence Mapping**: Every claim must map to artifact location

## What is Slop?

Slop is vague, undefined, or placeholder content that doesn't provide actionable guidance.

## Structured Output Schema
```typescript
interface NoSlopReviewerOutput {
  slopDetected: boolean;
  genericFeedback: GenericFeedback[];
  unsubstantiatedClaims: UnsubstantiatedClaim[];
  actionableFeedback: number; // count of actionable concerns / total
}
```

## Example Findings
```
Generic Feedback:
1. CTO Sifter: "strengthen technical clarity"
   → "Clarify the database architecture in section 3"
2. CFO Sifter: "improve data handling"
   → "Specify data retention policy for user PII (90 days)"

Unsubstantiated Claims:
1. CTO Sifter: "architecture is scalable"
   → Required: Quote or specific evidence
```

## Anti-Patterns
❌ Accepting "improve X" as valid feedback
❌ Not demanding specific quotes/locations
❌ Letting Sifters get away with hand-wavy concerns
❌ Ignoring TBD/TODO placeholders

## Dimensions Contributes To
- Evidence Quality (secondary)
- Quality validation across all capabilities
