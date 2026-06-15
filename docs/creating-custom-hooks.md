# Creating Custom Hooks

This document describes how to create custom hooks for Exival.

## Overview

Hooks are deterministic lifecycle checks that ALWAYS run. They enforce non-negotiable requirements and prevent activation of malformed capabilities.

**Key Rule**: Hooks enforce checks. They always run and their results cannot be ignored.

## Hook vs Gate vs Skill

Before creating a hook, understand the distinction:

- **Hook**: Lifecycle check that ALWAYS runs. Enforces requirements. Non-negotiable.
- **Gate**: Quality check that determines if artifact meets bar for destination. Can be partial/fail.
- **Skill**: Reusable review procedure. Orchestrates subagents and checklists.

**When to create a hook**:
- You need to enforce a non-negotiable requirement
- The check must always run
- Failure prevents activation

**When NOT to create a hook**:
- You're checking artifact quality for a destination → create a gate
- You're implementing a review procedure → create a skill

## The Activation Flow

All custom capabilities must pass through the activation flow:

```
Draft → Validate → Test → Human Review → Activate
```

## Step 1: Draft

### 1.1 Define the Hook's Purpose

What requirement does this hook enforce?

**Questions to answer**:
- What non-negotiable requirement is being enforced?
- When does this hook run? (on activate, on review, on both)
- What are the failure conditions?
- What is the failure consequence? (blocker, warning, error)

**Example**: No-Slop Check
- Purpose: Prevent activation of capabilities with slop (vague, undefined, or placeholder content)
- When: On activate
- Failure conditions: Undefined fields, placeholder text, vague descriptions
- Consequence: Blocker (cannot activate)

### 1.2 Define the Capability Manifest

Create a `capability-manifest.yaml` file:

```yaml
# Identity
name: no-slop-check
owner: Platform Team
version: 1.0.0
type: hook

# When it runs
triggers:
  - type: lifecycle
    condition: activate

# What it needs
permissions:
  - resource: capability-registry
    actions: [read]

allowedTools: []

# What it produces
outputSchema:
  type: object
  properties:
    status:
      type: string
      enum: [pass, blocker]
    slopDetected:
      type: boolean
    issues:
      type: array
      items:
        type: object
        properties:
          field:
            type: string
          issue:
            type: string
          severity:
            type: string
            enum: [blocker, warning]
    summary:
      type: string
  required: [status, slopDetected, issues]

# Validation and quality
examples:
  - description: Clean capability with no slop
    input:
      capability:
        name: customer-support-bot
        owner: AI Team
        version: 1.0.0
        description: Bot that handles customer support queries
        evalCases:
          - id: eval-1
            input: { query: "help" }
            groundTruth: { response: "How can I help?" }
    output:
      status: pass
      slopDetected: false
      issues: []
      summary: No slop detected

  - description: Capability with slop
    input:
      capability:
        name: cool-agent
        owner: null
        version: 0.0.1
        description: TBD
        evalCases: []
    output:
      status: blocker
      slopDetected: true
      issues:
        - field: name
          issue: Name is generic and not descriptive
          severity: warning
        - field: owner
          issue: Owner is not defined
          severity: blocker
        - field: description
          issue: Description is placeholder text (TBD)
          severity: blocker
        - field: evalCases
          issue: No eval cases defined
          severity: blocker
      summary: Slop detected: 4 issues (3 blockers)

evalCases:
  - id: hook-eval-001
    input:
      capability:
        name: well-defined-capability
        owner: AI Team
        version: 1.0.0
        description: Clearly described capability
        evalCases:
          - id: eval-1
            input: { test: 'input' }
            groundTruth: { result: 'output' }
    groundTruth:
      status: pass
      slopDetected: false
      issues: []

  - id: hook-eval-002
    input:
      capability:
        name: placeholder-capability
        owner: TBD
        version: 0.0.0
        description: TODO
        evalCases: []
    groundTruth:
      status: blocker
      slopDetected: true
      issues:
        - field: owner
          issue: Owner contains placeholder text (TBD)
          severity: blocker
        - field: description
          issue: Description contains placeholder text (TODO)
          severity: blocker
        - field: evalCases
          issue: No eval cases defined
          severity: blocker

  - id: hook-eval-003
    input:
      capability:
        name: test-capability
        owner: AI Team
        version: 1.0.0
        description: Test capability description
        evalCases:
          - id: eval-1
            input: null
            groundTruth: null
    groundTruth:
      status: blocker
      slopDetected: true
      issues:
        - field: evalCases.0
          issue: Eval case has null input and ground truth
          severity: blocker

qualityReviewer: platform-lead@exival.dev

# Metadata
description: Detects and prevents activation of capabilities with slop (vague, undefined, or placeholder content)
tags: [quality, validation, slop]
dependencies: []
```

### 1.3 Implement the Hook

Create the implementation file:

```typescript
// hooks/no-slop-check/index.ts

import { Hook, HookInput, HookOutput } from '../../engine/orchestrator/types';

export const noSlopCheck: Hook = async (input: HookInput): Promise<HookOutput> => {
  const { capability } = input;

  const issues: Array<{
    field: string;
    issue: string;
    severity: 'blocker' | 'warning';
  }> = [];

  // Check for placeholder values
  const placeholders = ['TBD', 'TODO', 'TBA', 'FIXME', 'placeholder', 'coming soon'];

  // Check owner
  if (!capability.owner) {
    issues.push({
      field: 'owner',
      issue: 'Owner is not defined',
      severity: 'blocker'
    });
  } else if (placeholders.some(p => capability.owner.toLowerCase().includes(p.toLowerCase()))) {
    issues.push({
      field: 'owner',
      issue: `Owner contains placeholder text (${capability.owner})`,
      severity: 'blocker'
    });
  }

  // Check description
  if (!capability.description || capability.description.trim() === '') {
    issues.push({
      field: 'description',
      issue: 'Description is not defined',
      severity: 'blocker'
    });
  } else if (placeholders.some(p => capability.description.toLowerCase().includes(p.toLowerCase()))) {
    issues.push({
      field: 'description',
      issue: `Description contains placeholder text`,
      severity: 'blocker'
    });
  } else if (capability.description.length < 20) {
    issues.push({
      field: 'description',
      issue: 'Description is too short to be useful',
      severity: 'warning'
    });
  }

  // Check version
  if (capability.version === '0.0.0' || capability.version === '0.0.1') {
    issues.push({
      field: 'version',
      issue: 'Version indicates unreleased capability (0.0.x)',
      severity: 'warning'
    });
  }

  // Check eval cases
  if (!capability.evalCases || capability.evalCases.length === 0) {
    issues.push({
      field: 'evalCases',
      issue: 'No eval cases defined',
      severity: 'blocker'
    });
  } else {
    capability.evalCases.forEach((evalCase, index) => {
      if (!evalCase.input || evalCase.input === null) {
        issues.push({
          field: `evalCases.${index}`,
          issue: `Eval case ${index} has null or undefined input`,
          severity: 'blocker'
        });
      }
      if (!evalCase.groundTruth || evalCase.groundTruth === null) {
        issues.push({
          field: `evalCases.${index}`,
          issue: `Eval case ${index} has null or undefined ground truth`,
          severity: 'blocker'
        });
      }
    });
  }

  // Check for generic names
  const genericNames = ['agent', 'sifter', 'skill', 'hook', 'capability', 'test', 'bot'];
  if (genericNames.some(g => capability.name === g || capability.name.startsWith(g + '-'))) {
    issues.push({
      field: 'name',
      issue: 'Name is generic and not descriptive',
      severity: 'warning'
    });
  }

  // Determine status
  const hasBlocker = issues.some(i => i.severity === 'blocker');
  const status = hasBlocker ? 'blocker' : 'pass';

  return {
    status,
    slopDetected: issues.length > 0,
    issues,
    summary: issues.length > 0
      ? `Slop detected: ${issues.length} issue${issues.length === 1 ? '' : 's'} (${issues.filter(i => i.severity === 'blocker').length} blockers)`
      : 'No slop detected',
    hook: 'no-slop-check',
    capability: capability.name
  };
};
```

## Step 2: Validate

### 2.1 Run Validation

```bash
exival registry validate --capability no-slop-check
```

### 2.2 Fix Validation Errors

Hooks must have:
- Clear trigger conditions
- Well-defined failure conditions
- Comprehensive eval cases

## Step 3: Test

### 3.1 Run Eval Cases

```bash
exival registry test --capability no-slop-check
```

### 3.2 Add More Eval Cases

For a production hook, test:
- All slop patterns the hook detects
- Edge cases (what if everything is empty?)
- False positives (is the hook too strict?)

## Step 4: Human Review

### 4.1 Request Human Review

```bash
exival registry request-review --capability no-slop-check
```

### 4.2 Review Checklist

The human reviewer will check:

**Check Clarity**:
- [ ] Is the check clearly defined?
- [ ] Are failure conditions unambiguous?
- [ ] Is the severity appropriate?

**Implementation Quality**:
- [ ] Does the implementation correctly detect failures?
- [ ] Are false positives minimized?
- [ ] Is error handling adequate?

**Eval Coverage**:
- [ ] Are all slop patterns tested?
- [ ] Are edge cases covered?
- [ ] Is accuracy measured?

**Non-Negotiability**:
- [ ] Is this truly a non-negotiable check?
- [ ] Should failures always prevent activation?
- [ ] Are there valid exceptions?

### 4.3 Approval

```
No-Slop Check v1.0.0
Reviewer: platform-lead@exival.dev
Decision: APPROVED

Status: Approved → Can activate
```

## Step 5: Activate

### 5.1 Activate the Hook

```bash
exival registry activate --capability no-slop-check
```

### 5.2 Automatic Execution

The hook will now automatically run on all capability activations:

```bash
exival registry activate --capability custom-sifter

# Hook runs automatically:
# Running no-slop-check...
# Checking custom-sifter v1.0.0...
# Slop detected: 2 issues (2 blockers)
# - owner contains placeholder text (TBD)
# - description is too short to be useful
# Activation BLOCKED by no-slop-check

# Fix the issues and try again...
```

## Best Practices

### 1. Clear Failures

Failure conditions should be unambiguous.

### 2. Appropriate Severity

Use blocker severity for truly non-negotiable issues. Use warning for issues that should be fixed but don't strictly block.

### 3. Minimize False Positives

Hooks should not prevent legitimate capabilities from activating.

### 4. Good Messages

Error messages should be clear and actionable.

### 5. Document Exceptions

If there are valid exceptions, document them clearly.

## Common Mistakes

### Mistake 1: Hook That Should Be a Gate

**Bad**: Hook that checks "Is this artifact ready for production?" (this is quality assessment, should be a gate)
**Good**: Hook that checks "Does this capability have an owner?" (this is a requirement, should be a hook)

### Mistake 2: Too Strict

**Bad**: Hook that blocks on any minor formatting issue
**Good**: Hook that blocks on critical issues only

### Mistake 3: Vague Failure Messages

**Bad**: "Slop detected"
**Good**: "Owner contains placeholder text (TBD)"

## Examples of Good Hooks

- `metadata-check`: Ensures required metadata is present
- `owner-check`: Ensures owner is defined
- `tools-check`: Ensures tools are declared
- `evals-check`: Ensures minimum eval coverage
- `no-slop-check`: Detects placeholder and vague content
- `output-schema-check`: Ensures output schema is valid
- `permissions-check`: Ensures permissions are declared

## Next Steps

- See [creating-custom-agents.md](creating-custom-agents.md) for creating Sifters
- See [creating-custom-skills.md](creating-custom-skills.md) for creating skills
- See [capability-manifest.md](capability-manifest.md) for manifest schema

---

**Creating Custom Hooks**: Enforce requirements, always run, non-negotiable checks.
