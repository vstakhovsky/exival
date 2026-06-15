# Run Controller

**Purpose**: Sequences, parallelizes, retries, and enforces stop conditions during review execution.

## Main Question
"How do we run this plan safely and efficiently?"

## When to Use
- After user confirms review plan
- Always — controls execution of the review

## When NOT to Use
- N/A — always controls execution

## Inputs
```yaml
- Confirmed Review Plan
- Stop conditions (errors, timeouts, resource limits)
- Work Context Graph
- Session state
```

## Outputs
```yaml
- Execution results (for each component)
- Execution manifest (what ran, when, for how long)
- Errors and retry attempts
- Final status (success/partial/failure)
```

## Permissions
**READ-ONLY** — never modifies user artifacts

## Allowed Tools
```yaml
- Work Context Graph (read)
- Capability Registry (read)
- Trace Writer (write)
- All Sifters/skills/gates/subagents (invoke only)
```

## Review Rules
1. **Parallel where safe**: Independent Sifters run concurrently
2. **Sequential where needed**: Gates run in order; stop on blocker
3. **Retry transient errors**: Up to 3 retries for timeout/network errors
4. **Never retry logic errors**: Those are real failures
5. **Time-box everything**: Each component has max duration
6. **Stop on critical**: Blocker gates halt execution

## Execution Strategy
```yaml
Phase 1 (parallel):
  - Hooks: All run concurrently
  - Independent Sifters: Run concurrently (e.g., CEO + CFO + CTO)

Phase 2 (sequential):
  - Skills: Run after their required Sifters complete
  - Subagents: Called by Sifters/skills as needed

Phase 3 (sequential):
  - Gates: Run in order; stop on blocker

Phase 4:
  - Chief Synthesizer: Runs after all else completes
```

## Parallelization Rules
```
CAN parallelize:
  - Sifters with different lenses (CEO, CFO, CTO)
  - Hooks that don't depend on each other
  - Subagents called for different purposes

CANNOT parallelize:
  - Sifter and its dependent subagents
  - Gates (must run in order)
  - Skills that depend on Sifter output
```

## Retry Logic
```typescript
interface RetryPolicy {
  maxRetries: 3;
  retryableErrors: ['timeout', 'network', 'rate_limit'];
  nonRetryableErrors: ['logic_error', 'permission_denied', 'invalid_input'];
  backoff: 'exponential'; // 1s, 2s, 4s
}
```

## Stop Conditions
```yaml
Error threshold:
  - 5 errors: WARN
  - 10 errors: STOP
  - Critical error: STOP immediately

Timeout:
  - Single Sifter: 5 minutes
  - Single gate: 1 minute
  - Entire review: 30 minutes

Resource limits:
  - Memory: 4GB
  - Tokens: 500K
  - Cost: $5.00
```

## Structured Output Schema
```typescript
interface RunControllerResult {
  executionManifest: {
    sessionId: string;
    components: ComponentExecution[];
    timeline: TimelineEvent[];
    summary: ExecutionSummary;
  };
  results: ComponentResult[];
  errors: ExecutionError[];
  status: 'success' | 'partial' | 'failure';
  duration: number; // minutes
}
```

## Example Execution Flow
```
Starting execution...

[Parallel] Running 3 Sifters...
  ✓ CEO Sifter (1m 12s)
  ✓ CFO Sifter (0m 58s)
  ✓ CTO Sifter (1m 23s)

[Sequential] Running 2 gates...
  ✓ decision-clarity-gate (0m 15s)
  ⚠ roi-gate (0m 22s) - PARTIAL

[Complete] Chief Synthesizer (0m 45s)

Status: SUCCESS
Duration: 4m 15s
```

## Failure Modes
| Failure Mode | Handling |
|--------------|----------|
| Sifter timeout | Retry once; if fails again, skip and flag |
| Gate blocker | Stop execution; return partial results |
| Resource limit | Stop immediately; flag to user |
| Network error | Retry with backoff |
| Logic error | Don't retry; flag as failure |

## Anti-Patterns
❌ Running everything sequentially (slow)
❌ Parallelizing dependent components (incorrect results)
❌ Not retrying transient errors (unnecessary failures)
❌ Retrying logic errors (wastes time)
❌ Ignoring stop conditions (unsafe)
❌ Not tracing execution (unobservable)

## Integration
- **Reads from**: Confirmed Review Plan, Stop Conditions
- **Invokes**: All Sifters/skills/gates/subagents
- **Writes to**: Execution Manifest, Trace
