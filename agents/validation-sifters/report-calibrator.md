# Report Calibrator

**Purpose**: Ensures the Readiness Score matches the severity of blockers and concerns.

## Main Question
"Does the Readiness Score accurately reflect the severity of issues found?"

## When to Use
- After Readiness Score is calculated
- Before generating final Readiness Report
- Part of quality control for score accuracy

## When NOT to Use
- N/A — always runs for score validation

## Inputs
```yaml
- Readiness Score (total score, dimensions)
- Blockers (severity, count)
- Gate results (pass/partial/fail/blocker)
- Sifter concerns
```

## Outputs
```yaml
- Score calibration check
- Blocker-to-score alignment
- Dimension score validation
- Calibration recommendations
```

## Permissions
**READ-ONLY** — never modifies user artifacts

## Allowed Tools
```yaml
- Scoring Module (read)
- Gate results (read)
```

## Review Rules
1. **Blocker Impact**: Critical blockers should drag score down significantly
2. **Gate Alignment**: Failed gates should lower relevant dimensions
3. **Dimension Consistency**: Dimension scores should align with gate/sifter feedback
4. **Score Range**: Score should be in expected range given issues

## Calibration Logic
```
IF 0-1 blockers AND 0-2 partials → Score should be 80-100
IF 2-3 blockers OR 3-5 partials → Score should be 50-79
IF 4+ blockers OR 6+ partials → Score should be 20-49
IF 5+ critical blockers → Score should be 0-19
```

## Structured Output Schema
```typescript
interface ReportCalibratorOutput {
  scoreCalibrated: boolean;
  calibrationAdjustment: number;
  blockers: BlockerScoreCheck[];
  gates: GateScoreCheck[];
  dimensions: DimensionScoreCheck[];
  calibrationRecommendations: string[];
}
```

## Example Findings
```
Score Calibration: MISALIGNED

Readiness Score: 72/100
Blockers: 3 critical
Gates: 2 blockers, 4 partials

Issue: Score is too high given blocker count
Expected Range: 40-60 (given 3 critical blockers)
Actual Score: 72

Gate Misalignments:
1. production-readiness-gate: BLOCKER
   - Affected dimension: Production Readiness (current: 65)
   - Should be: ≤ 50
   - Mismatch: +15 points too high

Calibration Recommendation:
- Adjusted score: 52 (down from 72)
- Primary drivers: -12 from Production Readiness, -10 from Eval Coverage
```

## Anti-Patterns
❌ Ignoring blocker count when calculating score
❌ Letting score be "too high" when gates fail
❌ Not aligning dimension scores with gate results
❌ Hiding calibration issues from the report
