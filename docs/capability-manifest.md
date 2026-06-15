# Capability Manifest Schema

This document describes the Capability Manifest schema that all capabilities must declare.

## Overview

Every capability (Sifter, subagent, skill, hook, gate) must declare a **Capability Manifest** that describes what it does, what it needs, and how it's validated. This manifest is stored in the Capability Registry and used for matching, validation, and activation.

## Manifest Schema

```typescript
interface CapabilityManifest {
  // Identity
  name: string;
  owner: string;
  version: string;
  type: CapabilityType;

  // What it applies to
  artifactTypes: ArtifactType[];
  triggers: Trigger[];

  // What it needs
  permissions: Permission[];
  allowedTools: Tool[];

  // What it produces
  outputSchema: JSONSchema;

  // Validation and quality
  examples: Example[];
  antiExamples?: AntiExample[];
  evalCases: EvalCase[];
  qualityReviewer?: string;

  // Metadata
  description: string;
  tags?: string[];
  dependencies?: string[];

  // Activation control
  activationGate?: ActivationCriteria;
}
```

## Required Fields

### name

Unique identifier for the capability. Use kebab-case.

```typescript
name: string;
```

**Examples**:
- `cto-sifter`
- `claim-extractor`
- `evidence-check`
- `metadata-check`
- `production-readiness-gate`

**Rules**:
- Must be unique across all capabilities
- Use kebab-case (lowercase, hyphens)
- Should be descriptive of what the capability does
- Avoid generic names (use `security-sifter`, not `sifter`)

### owner

Responsible team or individual for this capability.

```typescript
owner: string;
```

**Examples**:
- `AI Team`
- `Security Team`
- `alice@exival.dev`
- `Platform Engineering`

**Rules**:
- Must be a valid team name or email
- Someone must be accountable for this capability

### version

Semantic version of the capability.

```typescript
version: string;
```

**Examples**:
- `1.0.0`
- `2.1.3`
- `0.5.0-beta`

**Rules**:
- Follow semantic versioning (MAJOR.MINOR.PATCH)
- MAJOR: Breaking changes
- MINOR: New features, backwards compatible
- PATCH: Bug fixes

### type

Type of capability.

```typescript
type CapabilityType =
  | 'sifter'
  | 'subagent'
  | 'skill'
  | 'hook'
  | 'gate';
```

**Rules**:
- Must be one of the five types
- Determines how the capability is used

### artifactTypes

What artifact types this capability applies to.

```typescript
type ArtifactType =
  | 'prd'
  | 'agent'
  | 'skill'
  | 'prototype'
  | 'experiment'
  | 'security-design'
  | 'rollout-plan'
  | 'slide-deck'
  | 'code'
  | 'all';

artifactTypes: ArtifactType[];
```

**Examples**:
- `['prd', 'agent']`
- `['experiment']`
- `['all']`

**Rules**:
- At least one artifact type
- Use `'all'` for universal capabilities

### triggers

When this capability should run.

```typescript
interface Trigger {
  type: 'artifact-type' | 'destination' | 'decision' | 'manual';
  condition: string;
}

triggers: Trigger[];
```

**Examples**:
```typescript
[
  { type: 'artifact-type', condition: 'agent' },
  { type: 'destination', condition: 'ai-safety-review' }
]
```

**Rules**:
- At least one trigger
- Triggers determine when the capability is invoked

### permissions

What permissions this capability needs.

```typescript
interface Permission {
  resource: string;
  actions: string[];
}

permissions: Permission[];
```

**Examples**:
```typescript
[
  {
    resource: 'filesystem',
    actions: ['read']
  },
  {
    resource: 'llm',
    actions: ['query']
  }
]
```

**Rules**:
- Declare all permissions needed
- Least privilege principle

### allowedTools

What tools this capability uses.

```typescript
interface Tool {
  name: string;
  version?: string;
  permissions: Permission[];
}

allowedTools: Tool[];
```

**Examples**:
```typescript
[
  {
    name: 'claim-extractor',
    version: '1.0.0',
    permissions: [{ resource: 'context-graph', actions: ['read'] }]
  }
]
```

**Rules**:
- Declare all tools used
- Include version for stability

### outputSchema

Structure of the capability's output.

```typescript
outputSchema: JSONSchema;
```

**Examples**:
```typescript
{
  type: 'object',
  properties: {
    status: { type: 'string', enum: ['pass', 'partial', 'fail', 'blocker'] },
    issues: { type: 'array', items: { type: 'string' } },
    recommendedFixes: { type: 'array', items: { type: 'string' } }
  },
  required: ['status']
}
```

**Rules**:
- Must be valid JSON Schema
- Must define structure clearly

### examples

Example inputs and outputs.

```typescript
interface Example {
  input: any;
  output: any;
  description?: string;
}

examples: Example[];
```

**Examples**:
```typescript
[
  {
    description: 'Simple claim with evidence',
    input: { text: 'Customers want this feature (5 of 10 requested it)' },
    output: { claim: 'Customers want this feature', evidence: '5 of 10 requested it', confidence: 0.8 }
  }
]
```

**Rules**:
- At least one example
- Show typical usage
- Cover common cases

### evalCases

Test cases for validation.

```typescript
interface EvalCase {
  id: string;
  input: any;
  groundTruth: any;
  description?: string;
}

evalCases: EvalCase[];
```

**Examples**:
```typescript
[
  {
    id: 'eval-001',
    input: { text: 'This will increase revenue by 50%' },
    groundTruth: { claim: 'This will increase revenue by 50%', hasEvidence: false },
    description: 'Claim without evidence should be flagged'
  }
]
```

**Rules**:
- At least three eval cases
- Must have ground truth
- Cover success and failure cases

## Optional Fields

### antiExamples

Edge cases to handle.

```typescript
interface AntiExample {
  input: any;
  description: string;
  expectedBehavior: string;
}

antiExamples?: AntiExample[];
```

**Examples**:
```typescript
[
  {
    input: { text: '' },
    description: 'Empty input',
    expectedBehavior: 'Should return empty claim list, not error'
  }
]
```

**Rules**:
- Optional but recommended
- Document edge cases

### qualityReviewer

Designated reviewer for quality checks.

```typescript
qualityReviewer?: string;
```

**Examples**:
- `alice@exival.dev`
- `AI Team`

**Rules**:
- Optional but recommended
- Should be different from owner

### description

Human-readable description.

```typescript
description: string;
```

**Examples**:
- 'Reviews technical feasibility and execution risk'
- 'Extracts claims from artifact text'

**Rules**:
- Should be concise and clear
- Explain what the capability does

### tags

Tags for categorization and search.

```typescript
tags?: string[];
```

**Examples**:
- `['technical', 'architecture']`
- `['security', 'privacy']`

**Rules**:
- Optional
- Help with search and discovery

### dependencies

Other capabilities this depends on.

```typescript
dependencies?: string[];
```

**Examples**:
- `['claim-extractor', 'evidence-map-builder']`

**Rules**:
- Optional
- Must reference existing capabilities

### activationGate

Custom activation criteria.

```typescript
interface ActivationCriteria {
  minEvalScore?: number;
  requiredApprovals?: string[];
  customChecks?: string[];
}

activationGate?: ActivationCriteria;
```

**Examples**:
```typescript
{
  minEvalScore: 0.8,
  requiredApprovals: ['ai-safety-lead'],
  customChecks: ['no-slop-check', 'quality-reviewer-check']
}
```

**Rules**:
- Optional
- Can require higher than minimum standards

## Complete Example

Here's a complete manifest for a hypothetical Sifter:

```typescript
{
  // Identity
  name: 'performance-sifter',
  owner: 'Platform Engineering',
  version: '1.0.0',
  type: 'sifter',

  // What it applies to
  artifactTypes: ['agent', 'rollout-plan'],
  triggers: [
    { type: 'artifact-type', condition: 'agent' },
    { type: 'destination', condition: 'technical-review' }
  ],

  // What it needs
  permissions: [
    { resource: 'context-graph', actions: ['read'] },
    { resource: 'llm', actions: ['query'] }
  ],
  allowedTools: [
    {
      name: 'metric-extractor',
      version: '1.0.0',
      permissions: [{ resource: 'context-graph', actions: ['read'] }]
    }
  ],

  // What it produces
  outputSchema: {
    type: 'object',
    properties: {
      performanceConcerns: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            concern: { type: 'string' },
            severity: { type: 'string', enum: ['low', 'medium', 'high', 'critical'] },
            recommendation: { type: 'string' }
          }
        }
      },
      overallAssessment: {
        type: 'string',
        enum: ['performant', 'acceptable', 'concerning', 'unacceptable']
      }
    },
    required: ['performanceConcerns', 'overallAssessment']
  },

  // Validation and quality
  examples: [
    {
      description: 'Well-optimized agent',
      input: {
        artifactType: 'agent',
        context: { metrics: ['p95 < 100ms', 'throughput > 1000/s'] }
      },
      output: {
        performanceConcerns: [],
        overallAssessment: 'performant'
      }
    },
    {
      description: 'Agent with performance concerns',
      input: {
        artifactType: 'agent',
        context: { metrics: ['p95 unknown', 'no load testing'] }
      },
      output: {
        performanceConcerns: [
          {
            concern: 'No performance metrics defined',
            severity: 'medium',
            recommendation: 'Define latency and throughput targets'
          }
        ],
        overallAssessment: 'concerning'
      }
    }
  ],
  antiExamples: [
    {
      input: { artifactType: 'agent', context: {} },
      description: 'No context provided',
      expectedBehavior: 'Should flag missing performance consideration'
    }
  ],
  evalCases: [
    {
      id: 'perf-eval-001',
      input: {
        artifactType: 'agent',
        context: { metrics: ['p95 < 100ms', 'load tested to 2000 RPS'] }
      },
      groundTruth: {
        performanceConcerns: [],
        overallAssessment: 'performant'
      }
    },
    {
      id: 'perf-eval-002',
      input: {
        artifactType: 'agent',
        context: { metrics: [] }
      },
      groundTruth: {
        performanceConcerns: [
          {
            concern: 'No performance metrics defined',
            severity: 'medium',
            recommendation: 'Define latency and throughput targets'
          }
        ],
        overallAssessment: 'concerning'
      }
    },
    {
      id: 'perf-eval-003',
      input: {
        artifactType: 'agent',
        context: { metrics: ['p95 > 5000ms'] }
      },
      groundTruth: {
        performanceConcerns: [
          {
            concern: 'Latency target is too slow',
            severity: 'high',
            recommendation: 'Target p95 < 500ms for interactive systems'
          }
        ],
        overallAssessment: 'unacceptable'
      }
    }
  ],
  qualityReviewer: 'performance-lead@exival.dev',

  // Metadata
  description: 'Reviews performance characteristics and identifies potential bottlenecks',
  tags: ['performance', 'technical', 'optimization'],
  dependencies: ['metric-extractor'],

  // Activation control
  activationGate: {
    minEvalScore: 0.85,
    requiredApprovals: ['performance-lead@exival.dev']
  }
}
```

## Validation Checklist

When creating a capability manifest, ensure:

- [ ] `name` is unique and uses kebab-case
- [ ] `owner` is defined and accountable
- [ ] `version` follows semantic versioning
- [ ] `type` is one of the five valid types
- [ ] `artifactTypes` includes at least one type
- [ ] `triggers` defines when the capability runs
- [ ] `permissions` declares all needed permissions
- [ ] `allowedTools` lists all tools used
- [ ] `outputSchema` is valid JSON Schema
- [ ] `examples` has at least one example
- [ ] `evalCases` has at least three cases with ground truth
- [ ] `description` is clear and concise

## Next Steps

- See [creating-custom-agents.md](creating-custom-agents.md) for creating custom Sifters
- See [creating-custom-skills.md](creating-custom-skills.md) for creating custom skills
- See [capability-registry.md](capability-registry.md) for how the registry works

---

**Capability Manifest**: Declare what your capability does, what it needs, and how it's validated.
