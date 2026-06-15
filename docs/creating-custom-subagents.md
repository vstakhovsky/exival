# Creating Custom Subagents

This document describes how to create custom subagents for Exival.

## Overview

Subagents are narrow task workers that execute specific procedures without applying a perspective or lens. They are procedural and deterministic.

**Key Rule**: Subagents do narrow tasks. They do NOT have a lens or perspective.

## Subagent vs Sifter

Before creating a subagent, ask: Is this a narrow task, or does it require judgment and perspective?

- **Subagent**: Narrow task (extract claims, parse evals). Procedural. Deterministic.
- **Sifter**: Has a lens (CTO, CFO, Security). Applies judgment. Opinionated.

If you're applying judgment from a perspective, create a **Sifter**, not a subagent.

## The Activation Flow

All custom capabilities must pass through the activation flow:

```
Draft → Validate → Test → Human Review → Activate
```

## Step 1: Draft

### 1.1 Define the Subagent's Task

What specific task does this subagent perform?

**Questions to answer**:
- What is the single, specific task?
- What is the input?
- What is the output?
- Is this truly procedural (no judgment required)?

**Example**: Metric Validator
- Task: Validate that metrics are properly defined and sourced
- Input: List of metrics from artifact
- Output: Validation status for each metric
- Procedural: Yes (check for name, definition, source)

**Counter-Example**: "Quality Assessor" (too vague, requires judgment → should be a Sifter)

### 1.2 Define the Capability Manifest

Create a `capability-manifest.yaml` file:

```yaml
# Identity
name: metric-validator
owner: Data Team
version: 1.0.0
type: subagent

# What it applies to
artifactTypes:
  - prd
  - experiment
  - rollout-plan

triggers:
  - type: artifact-type
    condition: all

# What it needs
permissions:
  - resource: context-graph
    actions: [read]

allowedTools: []

# What it produces
outputSchema:
  type: object
  properties:
    metrics:
      type: array
      items:
        type: object
        properties:
          name:
            type: string
          status:
            type: string
            enum: [valid, missing-definition, missing-source, invalid]
          issues:
            type: array
            items:
              type: string
    summary:
      type: object
      properties:
        total:
          type: integer
        valid:
          type: integer
        invalid:
          type: integer
  required: [metrics, summary]

# Validation and quality
examples:
  - description: Well-defined metrics
    input:
      metrics:
        - name: Conversion Rate
          definition: Percentage of users who convert
          source: Google Analytics
        - name: Support Tickets
          definition: Number of support tickets created
          source: Zendesk API
    output:
      metrics:
        - name: Conversion Rate
          status: valid
          issues: []
        - name: Support Tickets
          status: valid
          issues: []
      summary:
        total: 2
        valid: 2
        invalid: 0

  - description: Metrics with issues
    input:
      metrics:
        - name: User Satisfaction
          definition: null
          source: Survey
        - name: Performance
          definition: null
          source: null
    output:
      metrics:
        - name: User Satisfaction
          status: missing-definition
          issues: ['Metric is missing a definition']
        - name: Performance
          status: invalid
          issues: ['Metric is missing a definition', 'Metric is missing a source']
      summary:
        total: 2
        valid: 0
        invalid: 2

evalCases:
  - id: metric-eval-001
    input:
      metrics:
        - name: Revenue
          definition: Total revenue generated
          source: Stripe API
    groundTruth:
      metrics:
        - name: Revenue
          status: valid
          issues: []
      summary:
        total: 1
        valid: 1
        invalid: 0

  - id: metric-eval-002
    input:
      metrics:
        - name: Growth
          definition: null
          source: Internal calculation
    groundTruth:
      metrics:
        - name: Growth
          status: missing-definition
          issues: ['Metric is missing a definition']
      summary:
        total: 1
        valid: 0
        invalid: 1

  - id: metric-eval-003
    input:
      metrics: []
    groundTruth:
      metrics: []
      summary:
        total: 0
        valid: 0
        invalid: 0

qualityReviewer: data-lead@exival.dev

# Metadata
description: Validates that metrics are properly defined with clear definitions and data sources
tags: [validation, metrics, data]
dependencies: []
```

### 1.3 Implement the Subagent

Create the implementation file:

```typescript
// subagents/metric-validator/index.ts

import { Subagent, SubagentInput, SubagentOutput } from '../../engine/orchestrator/types';

export const metricValidator: Subagent = async (input: SubagentInput): Promise<SubagentOutput> => {
  const { contextGraph } = input;

  const metrics = contextGraph.metrics || [];

  const validatedMetrics = metrics.map(metric => {
    const issues: string[] = [];

    if (!metric.definition || metric.definition.trim() === '') {
      issues.push('Metric is missing a definition');
    }

    if (!metric.source || metric.source.trim() === '') {
      issues.push('Metric is missing a source');
    }

    let status: 'valid' | 'missing-definition' | 'missing-source' | 'invalid';

    if (issues.length === 0) {
      status = 'valid';
    } else if (issues.includes('Metric is missing a definition') && issues.includes('Metric is missing a source')) {
      status = 'invalid';
    } else if (issues.includes('Metric is missing a definition')) {
      status = 'missing-definition';
    } else if (issues.includes('Metric is missing a source')) {
      status = 'missing-source';
    } else {
      status = 'invalid';
    }

    return {
      name: metric.name,
      status,
      issues
    };
  });

  const valid = validatedMetrics.filter(m => m.status === 'valid').length;
  const invalid = validatedMetrics.filter(m => m.status !== 'valid').length;

  return {
    metrics: validatedMetrics,
    summary: {
      total: validatedMetrics.length,
      valid,
      invalid
    },
    subagent: 'metric-validator',
    timestamp: new Date().toISOString()
  };
};
```

## Step 2: Validate

### 2.1 Run Validation

```bash
exival registry validate --capability metric-validator
```

### 2.2 Fix Validation Errors

Common validation errors for subagents:

- Missing `owner`
- Missing `triggers`
- Missing `outputSchema`
- Insufficient `examples` (need at least 1)
- Insufficient `evalCases` (need at least 3)

Fix these before proceeding.

## Step 3: Test

### 3.1 Run Eval Cases

```bash
exival registry test --capability metric-validator
```

### 3.2 Review Test Results

```
Running 3 eval cases...

✓ metric-eval-001: PASS
✓ metric-eval-002: PASS
✓ metric-eval-003: PASS

All evals passed (3/3)
```

### 3.3 Add More Eval Cases

For a production subagent, aim for 10+ eval cases covering:
- Typical valid input
- Each type of invalid input
- Edge cases (empty input, null values, etc.)
- Boundary conditions

## Step 4: Human Review

### 4.1 Request Human Review

```bash
exival registry request-review --capability metric-validator
```

### 4.2 Review Checklist

The human reviewer will check:

**Task Clarity**:
- [ ] Is the task clearly defined and narrow?
- [ ] Is it truly procedural (no judgment)?
- [ ] Is the input/output well-defined?

**Implementation Quality**:
- [ ] Is the implementation correct?
- [ ] Does it handle edge cases?
- [ ] Is it deterministic (same input → same output)?

**Eval Coverage**:
- [ ] Are eval cases comprehensive?
- [ ] Do they cover all failure modes?
- [ ] Is ground truth accurate?

**Simplicity**:
- [ ] Is the subagent focused on a single task?
- [ ] Is the implementation simple and clear?
- [ ] Could this be combined with another subagent?

### 4.3 Approval

When approved:

```
Metric Validator v1.0.0
Reviewer: data-lead@exival.dev
Decision: APPROVED

Status: Approved → Can activate
```

## Step 5: Activate

### 5.1 Activate the Subagent

```bash
exival registry activate --capability metric-validator
```

### 5.2 Use in Skills

Subagents are typically used by skills:

```typescript
// skills/metric-check/index.ts

import { metricValidator } from '../../subagents/metric-validator';

export const metricCheck = async (input) => {
  // Run the subagent
  const validation = await metricValidator({
    contextGraph: input.contextGraph
  });

  // Use the results
  if (validation.summary.invalid > 0) {
    return {
      status: 'fail',
      issues: validation.metrics.filter(m => m.status !== 'valid')
    };
  }

  return {
    status: 'pass',
    metrics: validation.metrics
  };
};
```

## Best Practices

### 1. Single Responsibility

A subagent should do ONE thing.

**Bad**: "artifact-parser" (too broad, parses everything)
**Good**: "metric-extractor" (extracts metrics specifically)

### 2. Deterministic

Same input should always produce the same output.

**Bad**: Uses random sampling or nondeterministic algorithms
**Good**: Pure function of input

### 3. Clear Input/Output

Input and output schemas should be clear and well-defined.

### 4. Comprehensive Evals

Test all edge cases and failure modes.

### 5. No Judgment

If the subagent requires judgment or perspective, it should be a Sifter instead.

## Common Mistakes

### Mistake 1: Creating a Subagent That Requires Judgment

**Bad**: "quality-judge" (requires judgment → should be a Sifter)
**Good**: "metric-validator" (procedural checks)

### Mistake 2: Too Broad Task

**Bad**: "data-processor" (too vague)
**Good**: "metric-normalizer" (specific task)

### Mistake 3: Nondeterministic Behavior

**Bad**: Uses random sampling without seed
**Good**: Uses deterministic algorithms

### Mistake 4: Unclear Output Schema

**Bad**: Returns arbitrary object
**Good**: Returns well-defined schema

## Examples of Good Subagents

- `claim-extractor`: Extract claims from text
- `metric-validator`: Validate metric definitions
- `dependency-mapper`: Map dependencies between components
- `risk-classifier`: Classify risks by severity
- `permission-checker`: Check that permissions are declared

## Next Steps

- See [creating-custom-agents.md](creating-custom-agents.md) for creating Sifters
- See [creating-custom-skills.md](creating-custom-skills.md) for creating skills
- See [capability-manifest.md](capability-manifest.md) for manifest schema

---

**Creating Custom Subagents**: Define a narrow task, implement procedurally, validate thoroughly, activate safely.
