# Trace Summarizer

## Purpose
Summarize AI agent execution traces.

## Task
Analyze traces and report:
- Latency distribution (p50, p95, p99)
- Cost per execution (tokens, compute)
- Tool usage (which tools, how often)
- Error rate (by error type)
- Input/output patterns (length, complexity)

## Inputs
- Trace files (JSONL, logs)
- Trace schema

## Outputs
- Trace summary with:
  - execution_count
  - latency_stats (p50_ms, p95_ms, p99_ms)
  - cost_stats (avg_cost_per_execution, total_cost)
  - tool_usage (tool_name, call_count, error_count)
  - error_rate (by_error_type)

## Constraints
- Read-only
- Handle missing or incomplete traces

## When called
- When AI Validation Sifter needs production behavior analysis

## Output schema
```json
{
  "summary": {
    "execution_count": 1000,
    "latency_stats": {
      "p50_ms": 150,
      "p95_ms": 300,
      "p99_ms": 500
    },
    "cost_stats": {
      "avg_cost_per_execution": 0.001,
      "total_cost": 1.0
    },
    "tool_usage": [
      {"tool_name": "read_file", "call_count": 800, "error_count": 10},
      {"tool_name": "write_file", "call_count": 200, "error_count": 5}
    ],
    "error_rate": {
      "timeout": 0.01,
      "permission_denied": 0.005,
      "unknown": 0.002
    }
  }
}
```

## Failure modes
- No trace files → flag as "no_traces"
- Can't parse traces → flag as "unparseable"
- Incomplete traces → flag with "partial_data"
