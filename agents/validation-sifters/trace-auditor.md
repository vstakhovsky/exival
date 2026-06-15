# Trace Auditor

**Purpose**: Reviews trace completeness and quality to ensure all execution is captured.

## Main Question
"Can we trace every decision back through the execution trace?"

## When to Use
- After review execution completes
- Before generating final Readiness Report
- Part of validation for observability

## When NOT to Use
- N/A — always runs for trace validation

## Inputs
```yaml
- Execution trace
- Review plan
- Session manifest
- All capability outputs
```

## Outputs
```yaml
- Trace completeness assessment
- Span quality evaluation
- Observability gaps
- Trace quality score
- Recommended improvements
```

## Permissions
**READ-ONLY** — never modifies user artifacts

## Allowed Tools
```yaml
- Trace (read)
- Session manifest (read)
```

## Review Rules
1. **Completeness**: All execution should be traced
2. **Span Quality**: Spans should have required fields
3. **Traceability**: Should be able to trace any decision backward
4. **Observability**: Trace should enable learning and debugging

## Required Spans
A complete trace must have spans for:
1. Intake (artifact classification, metadata extraction)
2. Context Graph (construction)
3. Review Plan (generation, confirmation)
4. Each Sifter execution
5. Each subagent execution
6. Each skill execution
7. Each hook execution
8. Each gate execution
9. Synthesis (chief synthesizer)
10. Scoring (Readiness Score calculation)
11. Reporting (Readiness Report generation)
12. Human Review (if applicable)

## Structured Output Schema
```typescript
interface TraceAuditorOutput {
  traceComplete: boolean;
  completenessScore: number; // 0-100
  missingSpans: MissingSpan[];
  qualityIssues: QualityIssue[];
  observabilityGaps: ObservabilityGap[];
  recommendations: string[];
}
```

## Example Findings
```
Trace Completeness: NEEDS IMPROVEMENT (85% complete)

Missing Spans:
- ⚠ Subagent executions (partially found, 2 missing)
- ⚠ Hook executions (not traced)

Quality Issues:
1. Span sifter-cto: Missing tool usage in metadata
2. Span gate-production-readiness: Missing input reference
3. Span subagent-claim-extractor: Missing resource usage

Observability Gaps:
1. Tool Usage: Not all spans track tool usage
2. Resource Costs: Not all spans track token usage
3. Error Details: Some error spans don't capture error messages
```

## Anti-Patterns
❌ Not tracing subagent executions (they're important!)
❌ Not tracking tool usage (can't optimize costs)
❌ Missing resource usage (can't manage costs)
❌ Not capturing errors (can't debug failures)
❌ Incomplete traces (can't learn or audit)
```

## Anti-Patterns
❌ Not tracing subagent executions (they're important!)
❌ Not tracking tool usage (can't optimize costs)
❌ Missing resource usage (can't manage costs)
❌ Not capturing errors (can't debug failures)
❌ Incomplete traces (can't learn or audit)

## Dimensions Contributes To
- Observability quality validation
- Trace quality for evals
- Learning and improvement
```