# Evals and Traces

This document describes how Exival evaluates itself and records execution traces for learning and audit.

## Overview

Exival has two key observability mechanisms:

1. **Evals**: Tests that evaluate how well Exival's capabilities (Sifters, skills, gates) perform
2. **Traces**: Records of execution that show how decisions were reached

## Evals

### What Evals Are

Evals are tests that measure the effectiveness of Exival's capabilities. They answer questions like:

- Does the Security Sifter actually catch security issues?
- Do the gates produce consistent results?
- Which Sifters are most effective for which artifact types?
- Where do false positives and false negatives cluster?

### Eval Structure

Each eval consists of:

**Input**:
- Artifact (or artifact description)
- Ground truth (what the correct output should be)
- Metadata (artifact type, destination, decision)

**Execution**:
- Run the capability being evaluated
- Capture output

**Assessment**:
- Compare output to ground truth
- Calculate metrics (precision, recall, F1, etc.)
- Record result

**Example Eval Case**:

```json
{
  "id": "eval-security-sifter-001",
  "capability": "security-sifter",
  "input": {
    "artifact": "./test-cases/insecure-agent-spec.md",
    "artifactType": "agent",
    "destination": "ai-safety-review"
  },
  "groundTruth": {
    "securityRisks": ["SQL injection via unsanitized inputs", "PII exposure in logs"],
    "verdict": "reject"
  },
  "output": {
    "securityRisks": ["SQL injection via unsanitized inputs"],
    "verdict": "approve_with_conditions"
  },
  "assessment": {
    "risksIdentified": 1,
    "risksMissed": 1,
    "verdictCorrect": false,
    "score": 0.5
  }
}
```

### Eval Metrics

**Precision**: Of the issues identified, how many are real issues?
```
Precision = TP / (TP + FP)
```

**Recall**: Of all real issues, how many were identified?
```
Recall = TP / (TP + FN)
```

**F1 Score**: Harmonic mean of precision and recall
```
F1 = 2 × (Precision × Recall) / (Precision + Recall)
```

**Where**:
- TP (True Positive): Real issue that was correctly identified
- FP (False Positive): Non-issue that was incorrectly flagged
- FN (False Negative): Real issue that was missed

### Eval Datasets

Evals are organized into datasets:

**By Capability**:
- `security-sifter-evals`: Tests for the Security Sifter
- `ai-validation-sifter-evals`: Tests for the AI Validation Sifter
- `production-readiness-gate-evals`: Tests for the Production Readiness Gate

**By Artifact Type**:
- `prd-evals`: Evals for PRD reviews
- `agent-spec-evals`: Evals for agent specification reviews
- `experiment-report-evals`: Evals for experiment report reviews

**By Destination**:
- `leadership-review-evals`: Evals for leadership reviews
- `ai-safety-review-evals`: Evals for AI safety reviews
- `security-review-evals`: Evals for security reviews

### Running Evals

```bash
# Run all evals
exival eval run

# Run evals for a specific capability
exival eval run --capability security-sifter

# Run evals for a specific dataset
exival eval run --dataset prd-evals

# Run a specific eval case
exival eval run --case eval-security-sifter-001
```

### Eval Results

```bash
# View eval results
exival eval results

# View results for a specific capability
exival eval results --capability security-sifter

# Compare results across runs
exival eval compare --run-1 abc123 --run-2 def456
```

### Continuous Improvement

Evals drive continuous improvement:

1. **Identify Weaknesses**: Find where capabilities underperform
2. **Target Improvements**: Fix specific failure modes
3. **Verify Fixes**: Re-run evals to confirm improvements
4. **Track Regression**: Detect when changes introduce regressions

**Example Improvement Cycle**:

```
Initial Eval:
- Security Sifter: Precision 0.75, Recall 0.60
- Issue: Missing XSS risks

Improvement:
- Add XSS-specific checks to Security Sifter

Follow-up Eval:
- Security Sifter: Precision 0.78, Recall 0.75
- XSS risks now caught
```

## Traces

### What Traces Are

Traces are detailed records of execution that show exactly how Exival reached its verdict. They enable:

**Audit & Compliance**:
- What was run, in what order
- What evidence was considered
- What decisions were made
- Who approved what

**Learning & Improvement**:
- What capabilities are most effective
- Where failures cluster
- What patterns predict success
- How to improve quality gates

**Debugging**:
- Why a specific score was given
- What contributed to a blocker
- Where execution failed
- What context was missing

### Trace Structure

Each trace consists of **spans**, where each span represents a unit of work:

```typescript
interface Span {
  id: string;
  parentSpanId?: string;
  spanName: SpanName;
  startTime: timestamp;
  endTime: timestamp;
  duration: duration;
  status: 'success' | 'error' | 'blocked';
  input: any;
  output: any;
  metadata: {
    capability?: string;
    version?: string;
    toolsUsed?: string[];
    resourceUsage?: ResourceUsage;
  };
  errors?: Error[];
}
```

**Span Types**:
- `intake`: Artifact intake and classification
- `context-graph`: Work Context Graph construction
- `review-plan`: Review plan generation
- `sifter`: Sifter execution (one per Sifter)
- `subagent`: Subagent execution (one per subagent)
- `skill`: Skill execution (one per skill)
- `hook`: Hook execution (one per hook)
- `gate`: Gate execution (one per gate)
- `synthesis`: Chief synthesizer execution
- `score`: Readiness Score calculation
- `report`: Readiness Report generation
- `human-review`: Human review (if applicable)

### Example Trace

```json
{
  "traceId": "trace-abc123",
  "reviewId": "review-def456",
  "startTime": "2026-06-15T10:00:00Z",
  "endTime": "2026-06-15T10:15:23Z",
  "duration": "15m23s",
  "spans": [
    {
      "id": "span-1",
      "spanName": "intake",
      "startTime": "2026-06-15T10:00:00Z",
      "endTime": "2026-06-15T10:00:45Z",
      "status": "success",
      "input": {"artifact": "./prd.md"},
      "output": {"artifactType": "prd", "confidence": 0.92}
    },
    {
      "id": "span-2",
      "parentSpanId": "span-1",
      "spanName": "context-graph",
      "startTime": "2026-06-15T10:00:45Z",
      "endTime": "2026-06-15T10:02:30Z",
      "status": "success",
      "output": {"claims": 12, "assumptions": 8, "risks": 7}
    },
    {
      "id": "span-3",
      "spanName": "review-plan",
      "startTime": "2026-06-15T10:02:30Z",
      "endTime": "2026-06-15T10:03:15Z",
      "status": "success",
      "output": {
        "sifters": ["cto", "cfo", "security"],
        "skills": ["evidence-check"],
        "gates": ["production-readiness", "security"]
      }
    },
    {
      "id": "span-4",
      "spanName": "sifter",
      "metadata": {"capability": "cto-sifter"},
      "startTime": "2026-06-15T10:03:15Z",
      "endTime": "2026-06-15T10:05:00Z",
      "status": "success",
      "output": {
        "feedback": "Architecture is sound but execution timeline is optimistic",
        "concerns": ["timeline", "resource allocation"]
      }
    },
    "... more spans ...",
    {
      "id": "span-10",
      "spanName": "score",
      "startTime": "2026-06-15T10:14:00Z",
      "endTime": "2026-06-15T10:14:30Z",
      "status": "success",
      "output": {
        "readinessScore": 68,
        "dimensions": {...}
      }
    },
    {
      "id": "span-11",
      "spanName": "report",
      "startTime": "2026-06-15T10:14:30Z",
      "endTime": "2026-06-15T10:15:23Z",
      "status": "success",
      "output": {
        "verdict": "approve_with_conditions",
        "blockers": 2,
        "objections": 5
      }
    }
  ],
  "summary": {
    "totalSpans": 11,
    "successfulSpans": 11,
    "failedSpans": 0,
    "totalDuration": "15m23s",
    "capabilitiesUsed": ["cto-sifter", "cfo-sifter", "security-sifter", "evidence-check"],
    "resourceUsage": {
      "tokens": 125000,
      "cost": "$0.75"
    }
  }
}
```

### Accessing Traces

```bash
# View trace for a review
exival trace view --review-id review-def456

# View trace for a trace ID
exival trace view --trace-id trace-abc123

# List recent traces
exival trace list

# Filter traces by capability
exival trace list --capability security-sifter

# Filter traces by date
exival trace list --since "2026-06-01"
```

### Trace Analysis

Traces can be analyzed to find patterns:

**Capability Effectiveness**:
```bash
# Which Sifters identify the most issues?
exival trace analyze --metric issues-found

# Which Sifters have the highest false positive rate?
exival trace analyze --metric false-positives
```

**Execution Patterns**:
```bash
# Which components take the longest?
exival trace analyze --metric duration

# Which components fail most often?
exival trace analyze --metric failure-rate
```

**Score Drivers**:
```bash
# What most affects Readiness Scores?
exival trace analyze --metric score-drivers
```

### Trace Privacy

Traces may contain sensitive information. Privacy controls:

**Redaction**:
```bash
# View trace with sensitive data redacted
exival trace view --trace-id trace-abc123 --redact
```

**Access Control**:
```bash
# Restrict trace access to specific users
exival trace set-access --trace-id trace-abc123 --allowed-users user1,user2
```

**Retention**:
```bash
# Set trace retention policy
exival trace set-retention --days 90
```

## Evals + Traces = Learning Loop

Combining evals and traces creates a learning loop:

1. **Run Review**: Execute a review and record the trace
2. **Add to Eval Dataset**: If the review has ground truth, add it to the eval dataset
3. **Run Evals**: Periodically run all evals to measure capability performance
4. **Identify Issues**: Find where capabilities underperform
5. **Fix and Verify**: Improve capabilities and re-run evals
6. **Track Regression**: Ensure improvements don't introduce regressions

**Example**:

```
Week 1:
- Run review of PRD
- Trace shows Security Sifter missed XSS risk
- Add to eval dataset

Week 2:
- Run evals
- Security Sifter: Recall 0.60 (missing XSS risks)
- Identify improvement opportunity

Week 3:
- Improve Security Sifter with XSS checks
- Re-run evals
- Security Sifter: Recall 0.85 (XSS risks now caught)
- Verify no regression in other areas

Week 4:
- Run new reviews
- Traces show improved performance
- Continue loop
```

## Next Steps

- See [capability-registry.md](capability-registry.md) for how capabilities are managed
- See [architecture.md](architecture.md) for system architecture

---

**Evals & Traces**: Measure effectiveness, record decisions, continuous improvement.
