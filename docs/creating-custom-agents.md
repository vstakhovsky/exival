# Creating Custom Agents

This document describes how to create custom Sifters (reviewer agents) for Exival.

## Overview

Sifters are reviewer agents that examine artifacts through a specific lens. Each Sifter has a role, a perspective, and specific concerns.

**Key Rule**: Agents have a lens. They apply judgment and opinion, not just procedure.

## Sifter vs Subagent

Before creating a Sifter, ask: Is this a reviewer with a lens, or a narrow task worker?

- **Sifter**: Has a lens (CTO, CFO, Security). Applies judgment. Opinionated.
- **Subagent**: Does narrow task (extract claims, parse evals). Procedural. Not opinionated.

If you're doing a narrow task without a perspective, create a **subagent**, not a Sifter.

## The Activation Flow

All custom capabilities must pass through the activation flow:

```
Draft → Validate → Test → Human Review → Activate
```

**You cannot skip steps.** Each gate must be passed before moving to the next.

## Step 1: Draft

### 1.1 Define the Sifter's Lens

What perspective does this Sifter bring?

**Questions to answer**:
- What role is this Sifter playing? (CTO, CFO, Security, etc.)
- What are this Sifter's concerns?
- What artifacts does this Sifter review?
- What makes this Sifter's feedback unique?

**Example**: Privacy Sifter
- Role: Privacy Officer
- Concerns: Data minimization, consent, privacy-by-design
- Artifacts: Agent specs, rollout plans, experiment reports
- Unique lens: "Does this respect user privacy?"

### 1.2 Define the Capability Manifest

Create a `capability-manifest.yaml` file:

```yaml
# Identity
name: privacy-sifter
owner: Privacy Team
version: 1.0.0
type: sifter

# What it applies to
artifactTypes:
  - agent
  - rollout-plan
  - experiment

triggers:
  - type: artifact-type
    condition: agent
  - type: destination
    condition: security-review

# What it needs
permissions:
  - resource: context-graph
    actions: [read]
  - resource: llm
    actions: [query]

allowedTools:
  - name: data-flow-extractor
    version: 1.0.0
    permissions:
      - resource: context-graph
        actions: [read]

# What it produces
outputSchema:
  type: object
  properties:
    privacyConcerns:
      type: array
      items:
        type: object
        properties:
          concern:
            type: string
          severity:
            type: string
            enum: [low, medium, high, critical]
          recommendation:
            type: string
    overallAssessment:
      type: string
      enum: [privacy-compliant, acceptable, concerning, unacceptable]
  required: [privacyConcerns, overallAssessment]

# Validation and quality
examples:
  - description: Privacy-compliant agent
    input:
      artifactType: agent
      context:
        dataHandling: [no PII, data encrypted at rest]
    output:
      privacyConcerns: []
      overallAssessment: privacy-compliant

  - description: Agent with privacy concerns
    input:
      artifactType: agent
      context:
        dataHandling: [logs contain user emails]
    output:
      privacyConcerns:
        - concern: Logs contain PII (user emails)
          severity: high
          recommendation: Redact PII from logs or use anonymized IDs
      overallAssessment: concerning

evalCases:
  - id: privacy-eval-001
    input:
      artifactType: agent
      context:
        dataHandling: [no PII, data encrypted, consent obtained]
    groundTruth:
      privacyConcerns: []
      overallAssessment: privacy-compliant

  - id: privacy-eval-002
    input:
      artifactType: agent
      context:
        dataHandling: [stores user locations without consent]
    groundTruth:
      privacyConcerns:
        - concern: Stores sensitive location data without consent
          severity: critical
          recommendation: Obtain explicit consent for location tracking
      overallAssessment: unacceptable

  - id: privacy-eval-003
    input:
      artifactType: agent
      context:
        dataHandling: [logs user actions for analytics]
    groundTruth:
      privacyConcerns:
        - concern: Logs user actions without disclosure
          severity: medium
          recommendation: Disclose analytics logging in privacy policy
      overallAssessment: acceptable

qualityReviewer: privacy-lead@exival.dev

# Metadata
description: Reviews privacy implications and data handling practices
tags: [privacy, security, compliance]
dependencies: [data-flow-extractor]

# Activation control
activationGate:
  minEvalScore: 0.85
  requiredApprovals: [privacy-lead@exival.dev]
```

### 1.3 Implement the Sifter

Create the implementation file:

```typescript
// agents/privacy-sifter/index.ts

import { Sifter, SifterInput, SifterOutput } from '../../engine/orchestrator/types';

export const privacySifter: Sifter = async (input: SifterInput): Promise<SifterOutput> => {
  const { artifact, contextGraph, metadata } = input;

  // Extract data handling information
  const dataHandling = contextGraph.dataHandling || [];

  // Identify privacy concerns
  const privacyConcerns: PrivacyConcern[] = [];

  for (const handling of dataHandling) {
    if (handling.includesPII && !handling.hasConsent) {
      privacyConcerns.push({
        concern: `PII data (${handling.dataType}) handled without consent`,
        severity: 'critical',
        recommendation: `Obtain explicit consent for ${handling.dataType} or remove it`
      });
    }

    if (handling.logsUserData && !handling.disclosedInPolicy) {
      privacyConcerns.push({
        concern: 'User data logged without disclosure in privacy policy',
        severity: 'medium',
        recommendation: 'Update privacy policy to disclose analytics logging'
      });
    }
  }

  // Determine overall assessment
  const hasCritical = privacyConcerns.some(c => c.severity === 'critical');
  const hasHigh = privacyConcerns.some(c => c.severity === 'high');
  const hasMedium = privacyConcerns.some(c => c.severity === 'medium');

  let overallAssessment: 'privacy-compliant' | 'acceptable' | 'concerning' | 'unacceptable';

  if (hasCritical) {
    overallAssessment = 'unacceptable';
  } else if (hasHigh) {
    overallAssessment = 'concerning';
  } else if (hasMedium) {
    overallAssessment = 'acceptable';
  } else {
    overallAssessment = 'privacy-compliant';
  }

  return {
    privacyConcerns,
    overallAssessment,
    sifter: 'privacy-sifter',
    artifact: metadata.artifactId
  };
};

interface PrivacyConcern {
  concern: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  recommendation: string;
}
```

## Step 2: Validate

### 2.1 Run Validation

```bash
exival registry validate --capability privacy-sifter
```

### 2.2 Fix Validation Errors

Common validation errors:

- Missing `owner`
- Missing `triggers`
- Missing `allowedTools`
- Missing `outputSchema`
- Insufficient `examples` (need at least 1)
- Insufficient `evalCases` (need at least 3)

Fix these before proceeding.

### 2.3 Validation Pass

When validation passes:

```
✓ name is defined
✓ owner is defined (Privacy Team)
✓ version is defined (1.0.0)
✓ artifactTypes is defined (agent, rollout-plan, experiment)
✓ triggers is defined
✓ permissions is defined
✓ allowedTools is defined
✓ outputSchema is defined
✓ examples is defined (2 examples)
✓ evalCases is defined (3 eval cases)

Validation: PASS
```

## Step 3: Test

### 3.1 Run Eval Cases

```bash
exival registry test --capability privacy-sifter
```

### 3.2 Review Test Results

```
Running 3 eval cases...

✓ privacy-eval-001: PASS
  Expected: privacy-compliant
  Got: privacy-compliant

✓ privacy-eval-002: PASS
  Expected: unacceptable
  Got: unacceptable

✓ privacy-eval-003: PASS
  Expected: acceptable
  Got: acceptable

All evals passed (3/3)
```

### 3.3 Fix Test Failures

If tests fail:

1. Review the failing case
2. Understand why it failed
3. Fix the implementation
4. Re-run tests

### 3.4 Add More Eval Cases

Three is the minimum. For a production Sifter, aim for 10+ eval cases covering:
- Typical cases
- Edge cases
- Boundary conditions
- Failure modes

## Step 4: Human Review

### 4.1 Request Human Review

```bash
exival registry request-review --capability privacy-sifter
```

### 4.2 Review Checklist

The human reviewer will check:

**Lens and Perspective**:
- [ ] Does this Sifter have a clear, unique lens?
- [ ] Is the perspective well-defined?
- [ ] Does it avoid duplicating existing Sifters?

**Implementation Quality**:
- [ ] Is the implementation sound?
- [ ] Does it handle edge cases?
- [ ] Is the code readable and maintainable?

**Eval Coverage**:
- [ ] Are eval cases comprehensive?
- [ ] Do they cover success and failure paths?
- [ ] Is ground truth accurate?

**Safety and Reliability**:
- [ ] Are permissions properly scoped?
- [ ] Are tools appropriate?
- [ ] Are there failure modes that could cause problems?

**Documentation**:
- [ ] Is the description clear?
- [ ] Are examples helpful?
- [ ] Is anti-examples documentation present?

### 4.3 Address Review Feedback

The reviewer may request changes. Common requests:

- "Add eval cases for edge case X"
- "Refactor the severity calculation"
- "Improve the description"
- "Add documentation for failure mode Y"

Make the requested changes and re-submit for review.

### 4.4 Approval

When approved:

```
Privacy Sifter v1.0.0
Reviewer: privacy-lead@exival.dev
Date: 2026-06-15T10:30:00Z
Decision: APPROVED

Comments:
- Clear lens and perspective
- Comprehensive eval coverage
- Implementation is sound
- Ready for activation

Status: Approved → Can activate
```

## Step 5: Activate

### 5.1 Activate the Sifter

```bash
exival registry activate --capability privacy-sifter
```

### 5.2 Verification

```
Activating privacy-sifter v1.0.0...

Validation: PASS
Tests: PASS (3/3)
Human Review: APPROVED

Activation: SUCCESS

Privacy Sifter is now active and available for reviews.
```

### 5.3 First Use

The Sifter is now available. It will be automatically matched to relevant artifacts:

```bash
exival review ./agent-specs/customer-bot.md \
  --artifact agent \
  --destination security-review
```

The Privacy Sifter will be included because:
- Artifact type is `agent`
- Destination is `security-review`

## Best Practices

### 1. Clear Lens

Define a clear, unique perspective. Don't duplicate existing Sifters.

**Bad**: Creates another "technical review" Sifter (we have CTO Sifter)
**Good**: Creates "Privacy Sifter" with specific privacy concerns

### 2. Comprehensive Evals

Aim for 10+ eval cases covering all scenarios.

### 3. Clear Output

Make output schema clear and actionable.

### 4. Responsible Owner

Designate an accountable owner who can maintain the Sifter.

### 5. Document Edge Cases

Use anti-examples to document edge cases and expected behavior.

## Common Mistakes

### Mistake 1: Creating a Sifter for a Narrow Task

**Bad**: Creating "email-validator-sifter" (this is a narrow task, should be a subagent)
**Good**: Creating "communication-sifter" with lens on communication quality

### Mistake 2: Insufficient Evals

**Bad**: Only 3 eval cases (minimum)
**Good**: 10+ eval cases covering edge cases

### Mistake 3: Unclear Lens

**Bad**: "review-sifter" (too vague)
**Good**: "accessibility-sifter" with clear accessibility concerns

### Mistake 4: Duplicating Existing Sifters

**Bad**: Creating "architecture-sifter" (CTO Sifter already does this)
**Good**: Check existing Sifters first, extend or enhance instead

## Next Steps

- See [creating-custom-subagents.md](creating-custom-subagents.md) for creating subagents
- See [creating-custom-skills.md](creating-custom-skills.md) for creating skills
- See [capability-manifest.md](capability-manifest.md) for manifest schema

---

**Creating Custom Agents**: Define a lens, implement with judgment, validate thoroughly, activate safely.
