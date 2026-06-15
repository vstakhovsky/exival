# Creating Custom Skills

This document describes how to create custom skills for Exival.

## Overview

Skills are reusable review playbooks that define procedures for reviewing specific artifact types or concerns. Skills orchestrate subagents and apply checklists.

**Key Rule**: Skills define procedures. They combine subagents and checklists to perform reviews.

## Skill vs Sifter vs Subagent

Before creating a skill, understand the distinction:

- **Sifter**: Has a lens (CTO, CFO, Security). Applies judgment. Opinionated.
- **Subagent**: Narrow task worker. Procedural. Not opinionated.
- **Skill**: Reusable playbook. Combines subagents and checklists. Procedure-based.

**When to create a skill**:
- You have a reusable review procedure
- The procedure combines multiple subagents
- You want to apply a consistent checklist

**When NOT to create a skill**:
- You're applying judgment from a perspective → create a Sifter
- You're doing a single narrow task → create a subagent

## The Activation Flow

All custom capabilities must pass through the activation flow:

```
Draft → Validate → Test → Human Review → Activate
```

## Step 1: Draft

### 1.1 Define the Skill's Purpose

What review procedure does this skill perform?

**Questions to answer**:
- What specific review procedure is being codified?
- What artifact types does it apply to?
- What subagents does it use?
- What checklist does it apply?

**Example**: Agent Skill Review
- Purpose: Review agent specifications for completeness and quality
- Artifact types: agent, skill
- Subagents: tool-permission-checker, eval-coverage-checker
- Checklist: metadata, owner, tools, evals, examples

### 1.2 Define the Capability Manifest

Create a `capability-manifest.yaml` file:

```yaml
# Identity
name: agent-skill-review
owner: AI Team
version: 1.0.0
type: skill

# What it applies to
artifactTypes:
  - agent
  - skill

triggers:
  - type: artifact-type
    condition: agent
  - type: manual

# What it needs
permissions:
  - resource: context-graph
    actions: [read]
  - resource: capability-registry
    actions: [read]

allowedTools:
  - name: tool-permission-checker
    version: 1.0.0
  - name: eval-coverage-checker
    version: 1.0.0

# What it produces
outputSchema:
  type: object
  properties:
    status:
      type: string
      enum: [pass, partial, fail, blocker]
    checklistResults:
      type: object
      properties:
        metadata:
          type: object
          properties:
            present:
              type: boolean
            issues:
              type: array
              items:
                type: string
        owner:
          type: object
          properties:
            present:
              type: boolean
            issues:
              type: array
              items:
                type: string
        tools:
          type: object
          properties:
            present:
              type: boolean
            issues:
              type: array
              items:
                type: string
        evals:
          type: object
          properties:
            present:
              type: boolean
            sufficient:
              type: boolean
            issues:
              type: array
              items:
                type: string
        examples:
          type: object
          properties:
            present:
              type: boolean
            sufficient:
              type: boolean
            issues:
              type: array
              items:
                type: string
    recommendedFixes:
      type: array
      items:
        type: string
  required: [status, checklistResults]

# Validation and quality
examples:
  - description: Well-documented agent
    input:
      artifactType: agent
      capability:
        name: customer-support-bot
        owner: AI Team
        version: 1.0.0
        allowedTools: [knowledge-base-search]
        evalCases: [case-1, case-2, case-3]
        examples: [example-1, example-2]
    output:
      status: pass
      checklistResults:
        metadata:
          present: true
          issues: []
        owner:
          present: true
          issues: []
        tools:
          present: true
          issues: []
        evals:
          present: true
          sufficient: true
          issues: []
        examples:
          present: true
          sufficient: true
          issues: []
      recommendedFixes: []

  - description: Agent missing key elements
    input:
      artifactType: agent
      capability:
        name: customer-support-bot
        owner: null
        allowedTools: []
        evalCases: []
        examples: []
    output:
      status: blocker
      checklistResults:
        metadata:
          present: true
          issues: []
        owner:
          present: false
          issues: ['Owner is not defined']
        tools:
          present: false
          issues: ['No tools declared']
        evals:
          present: false
          issues: ['No eval cases defined (minimum 3 required)']
        examples:
          present: false
          issues: ['No examples defined (minimum 1 required)']
      recommendedFixes:
        - Define an owner for this capability
        - Declare all tools used by this capability
        - Add at least 3 eval cases
        - Add at least 1 example

evalCases:
  - id: skill-eval-001
    input:
      artifactType: agent
      capability:
        name: test-agent
        owner: AI Team
        allowedTools: [tool-a]
        evalCases: [case-1, case-2, case-3]
        examples: [example-1]
    groundTruth:
      status: pass
      checklistResults:
        metadata: { present: true, issues: [] }
        owner: { present: true, issues: [] }
        tools: { present: true, issues: [] }
        evals: { present: true, sufficient: true, issues: [] }
        examples: { present: true, sufficient: true, issues: [] }

  - id: skill-eval-002
    input:
      artifactType: agent
      capability:
        name: test-agent
        owner: null
        allowedTools: []
        evalCases: []
        examples: []
    groundTruth:
      status: blocker
      checklistResults:
        metadata: { present: true, issues: [] }
        owner: { present: false, issues: ['Owner is not defined'] }
        tools: { present: false, issues: ['No tools declared'] }
        evals: { present: false, issues: ['No eval cases defined (minimum 3 required)'] }
        examples: { present: false, issues: ['No examples defined (minimum 1 required)'] }

  - id: skill-eval-003
    input:
      artifactType: agent
      capability:
        name: test-agent
        owner: AI Team
        allowedTools: [tool-a]
        evalCases: [case-1, case-2]
        examples: [example-1]
    groundTruth:
      status: partial
      checklistResults:
        metadata: { present: true, issues: [] }
        owner: { present: true, issues: [] }
        tools: { present: true, issues: [] }
        evals: { present: true, sufficient: false, issues: ['Only 2 eval cases (minimum 3 required)'] }
        examples: { present: true, sufficient: true, issues: [] }

qualityReviewer: ai-lead@exival.dev

# Metadata
description: Reviews agent and skill specifications for completeness and quality
tags: [review, quality, agent, skill]
dependencies: [tool-permission-checker, eval-coverage-checker]
```

### 1.3 Implement the Skill

Create the implementation file:

```typescript
// skills/agent-skill-review/index.ts

import { Skill, SkillInput, SkillOutput } from '../../engine/orchestrator/types';

export const agentSkillReview: Skill = async (input: SkillInput): Promise<SkillOutput> => {
  const { artifact, capability, contextGraph } = input;

  const issues: string[] = [];
  const checklistResults = {
    metadata: { present: false, issues: [] as string[] },
    owner: { present: false, issues: [] as string[] },
    tools: { present: false, issues: [] as string[] },
    evals: { present: false, sufficient: false, issues: [] as string[] },
    examples: { present: false, sufficient: false, issues: [] as string[] }
  };

  // Check metadata
  if (capability.name && capability.version) {
    checklistResults.metadata.present = true;
  } else {
    checklistResults.metadata.issues.push('Name or version is missing');
  }

  // Check owner
  if (capability.owner) {
    checklistResults.owner.present = true;
  } else {
    checklistResults.owner.issues.push('Owner is not defined');
    issues.push('Define an owner for this capability');
  }

  // Check tools
  if (capability.allowedTools && capability.allowedTools.length > 0) {
    checklistResults.tools.present = true;
  } else {
    checklistResults.tools.issues.push('No tools declared');
    issues.push('Declare all tools used by this capability');
  }

  // Check evals
  if (capability.evalCases && capability.evalCases.length >= 3) {
    checklistResults.evals.present = true;
    checklistResults.evals.sufficient = true;
  } else if (capability.evalCases && capability.evalCases.length > 0) {
    checklistResults.evals.present = true;
    checklistResults.evals.issues.push(`Only ${capability.evalCases.length} eval cases (minimum 3 required)`);
    issues.push('Add more eval cases (minimum 3 required)');
  } else {
    checklistResults.evals.issues.push('No eval cases defined (minimum 3 required)');
    issues.push('Add at least 3 eval cases');
  }

  // Check examples
  if (capability.examples && capability.examples.length >= 1) {
    checklistResults.examples.present = true;
    checklistResults.examples.sufficient = true;
  } else {
    checklistResults.examples.issues.push('No examples defined (minimum 1 required)');
    issues.push('Add at least 1 example');
  }

  // Determine overall status
  let status: 'pass' | 'partial' | 'fail' | 'blocker';

  const hasBlocker = !checklistResults.owner.present ||
                     !checklistResults.evals.present ||
                     !checklistResults.examples.present;

  const hasPartial = (checklistResults.evals.present && !checklistResults.evals.sufficient) ||
                    (checklistResults.examples.present && !checklistResults.examples.sufficient);

  if (hasBlocker) {
    status = 'blocker';
  } else if (hasPartial) {
    status = 'partial';
  } else {
    status = 'pass';
  }

  return {
    status,
    checklistResults,
    recommendedFixes: issues,
    skill: 'agent-skill-review',
    artifact: artifact.id
  };
};
```

## Step 2: Validate

### 2.1 Run Validation

```bash
exival registry validate --capability agent-skill-review
```

### 2.2 Fix Validation Errors

Skills commonly have validation errors for:
- Missing dependencies (subagents not declared)
- Insufficient eval cases
- Missing output schema

## Step 3: Test

### 3.1 Run Eval Cases

```bash
exival registry test --capability agent-skill-review
```

### 3.2 Add More Eval Cases

For a production skill, aim for 10+ eval cases covering:
- Perfect artifacts (all checks pass)
- Missing each required element
- Partial compliance (some checks pass, some fail)
- Edge cases

## Step 4: Human Review

### 4.1 Request Human Review

```bash
exival registry request-review --capability agent-skill-review
```

### 4.2 Review Checklist

The human reviewer will check:

**Procedure Clarity**:
- [ ] Is the review procedure clear?
- [ ] Is the checklist well-defined?
- [ ] Is the skill reusable?

**Implementation Quality**:
- [ ] Does the implementation follow the procedure?
- [ ] Are subagent calls correct?
- [ ] Is error handling adequate?

**Eval Coverage**:
- [ ] Are eval cases comprehensive?
- [ ] Do they cover all checklist items?
- [ ] Are edge cases covered?

### 4.3 Approval

```
Agent Skill Review v1.0.0
Reviewer: ai-lead@exival.dev
Decision: APPROVED

Status: Approved → Can activate
```

## Step 5: Activate

### 5.1 Activate the Skill

```bash
exival registry activate --capability agent-skill-review
```

### 5.2 Use in Reviews

The skill is now available and will be matched to relevant artifacts:

```bash
exival review ./agents/customer-bot.md \
  --artifact agent \
  --destination ai-safety-review
```

## Best Practices

### 1. Clear Procedure

The skill should implement a clear, repeatable procedure.

### 2. Composable

Skills should be composable and reusable across different contexts.

### 3. Good Checklist

Checklists should be clear, actionable, and comprehensive.

### 4. Proper Dependencies

Declare all subagents used by the skill.

### 5. Comprehensive Evals

Test all checklist items and edge cases.

## Examples of Good Skills

- `agent-skill-review`: Review agent/skill specs for completeness
- `prototype-review`: Review prototypes for production readiness
- `evidence-check`: Verify claims have supporting evidence
- `evals-review`: Review ML evals and experimental design
- `threat-model-review`: Review threat models and security designs

## Next Steps

- See [creating-custom-agents.md](creating-custom-agents.md) for creating Sifters
- See [creating-custom-subagents.md](creating-custom-subagents.md) for creating subagents
- See [capability-manifest.md](capability-manifest.md) for manifest schema

---

**Creating Custom Skills**: Define a procedure, combine subagents, apply checklists, validate thoroughly.
