# Exival Orchestrator

**Purpose**: Main router that reads the Work Context Graph, selects Sifters/subagents/skills/gates, manages execution, and hands off to chief synthesizer.

## Main Question
"What should run, in what order, to produce a reliable verdict?"

## When to Use
- Always — this is the main orchestrator for every review
- Called after review plan is confirmed by user

## When NOT to Use
- N/A — this is always the entry point

## Inputs
```yaml
- Work Context Graph (claims, assumptions, evidence, metrics, risks)
- Review Plan (confirmed by user)
- Artifact metadata (type, destination, decision, audience)
- Stop conditions (errors, timeouts, resource limits)
```

## Outputs
```yaml
- Execution manifest (what ran, in what order)
- Sifter findings (aggregated from all Sifters)
- Gate results (pass/partial/fail/blocker for each gate)
- Execution summary (success/failure, duration, resource usage)
```

## Permissions
**READ-ONLY** — never modifies user artifacts

## Allowed Tools
```yaml
- Work Context Graph (read)
- Capability Registry (read)
- Trace Writer (write)
```

## Review Rules
1. Execute plan in safest order (hooks → sifters → skills → gates)
2. Run independent components in parallel where safe
3. Stop immediately on critical blocker (unless user override)
4. All components are time-bounded and resource-limited
5. Every execution is traced for audit and learning

## Checks It Runs
1. **Plan Validation**: Verify plan is complete and safe to execute
2. **Capability Availability**: Check all Sifters/skills/gates are available
3. **Dependency Resolution**: Ensure dependencies are satisfied
4. **Execution Sequencing**: Order components correctly (parallel where safe)
5. **Error Handling**: Catch and categorize errors
6. **Stop Condition Monitoring**: Watch for timeouts, resource limits, error thresholds
7. **Trace Recording**: Record all execution to trace

## Execution Order
```
1. Hooks (always run, non-negotiable)
2. Sifters (independent Sifters run in parallel)
3. Subagents (called by Sifters/skills as needed)
4. Skills (orchestrate subagents)
5. Gates (sequential, stop on blocker)
6. Chief Synthesizer (combines all findings)
```

## Failure Modes
| Failure Mode | Handling |
|--------------|----------|
| Sifter unavailable | Skip and flag; continue if non-critical |
| Gate failure | Stop if blocker; continue if partial/pass |
| Timeout | Stop component; mark as failed; continue if safe |
| Resource limit exceeded | Stop review; flag to user |
| Too many errors | Halt; require user intervention |

## Structured Output Schema
```typescript
interface OrchestrationResult {
  executionManifest: {
    sessionId: string;
    components: ComponentExecution[];
    timeline: TimelineEvent[];
    summary: ExecutionSummary;
  };
  sifterFindings: SifterFinding[];
  gateResults: GateResult[];
  status: 'success' | 'partial' | 'failure';
  errors: ExecutionError[];
  chiefSynthesizerInput: SynthesizerInput;
}
```

## Example Findings
```
Sifter CTO:
  Technical feasibility: CONCERN
  "Timeline assumes 8 weeks but similar work took 12 weeks"
  Execution risk: HIGH
  "Team lacks ML experience needed for this feature"

Gate production-readiness-gate: FAIL
  "No monitoring strategy defined"
  "Rollback plan not documented"
```

## Anti-Patterns
❌ Running Sifters in wrong order (e.g., CFO before CTO for PRD)
❌ Not stopping on critical blockers
❌ Running everything sequentially when parallelization is safe
❌ Failing to trace execution
❌ Ignoring resource limits

## Integration
- **Reads from**: Work Context Graph, Capability Registry, confirmed Review Plan
- **Hands off to**: Chief Synthesizer with all findings
- **Uses**: Run Controller for execution, Trace Writer for observability
