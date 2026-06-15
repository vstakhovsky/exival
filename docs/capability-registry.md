# Capability Registry

This document describes the Capability Registry, which manages all extensible components in Exival.

## Overview

The Capability Registry is the central repository for all extensible components:

- **Sifters**: Reviewer agents
- **Subagents**: Narrow task workers
- **Skills**: Reusable review playbooks
- **Hooks**: Lifecycle checks
- **Gates**: Quality checks

The registry handles:
- Listing capabilities
- Matching capabilities to artifacts
- Validating capability metadata
- Activating capabilities

## Registry Structure

```typescript
interface CapabilityRegistry {
  // List all capabilities of a type
  list(type: CapabilityType): Capability[];

  // Get a specific capability
  get(id: string): Capability | null;

  // Match capabilities to artifact
  match(
    artifactType: ArtifactType,
    destination: ReviewDestination,
    decision: DecisionType
  ): CapabilityMatch[];

  // Validate a capability
  validate(capability: Capability): ValidationResult;

  // Activate a capability
  activate(id: string): ActivationResult;

  // Deactivate a capability
  deactivate(id: string): DeactivationResult;
}
```

## Capability Types

```typescript
type CapabilityType =
  | 'sifter'
  | 'subagent'
  | 'skill'
  | 'hook'
  | 'gate';

interface Capability {
  id: string;
  type: CapabilityType;
  manifest: CapabilityManifest;
  status: 'draft' | 'validating' | 'testing' | 'human-review' | 'active' | 'deprecated';
  version: string;
  createdAt: timestamp;
  updatedAt: timestamp;
}
```

## Listing Capabilities

```bash
# List all capabilities
exival registry list

# List Sifters only
exival registry list --type sifter

# List active capabilities only
exival registry list --status active

# List capabilities by artifact type
exival registry list --artifact-type prd
```

**Example Output**:

```
Sifters (active):
  cto-sifter v1.2.0 (artifact types: prd, agent, design)
  cfo-sifter v1.0.0 (artifact types: prd, rollout-plan)
  security-sifter v1.1.0 (artifact types: agent, design, code)

Skills (active):
  evidence-check v1.0.0 (artifact types: all)
  prototype-review v1.3.0 (artifact types: agent, skill)

Gates (active):
  production-readiness-gate v1.0.0 (artifact types: agent, rollout-plan)
  security-gate v1.2.0 (artifact types: agent, design)
```

## Matching Capabilities

The registry matches capabilities to artifacts based on:

**Artifact Type**: What the capability applies to
**Destination**: What review destination the capability supports
**Decision**: What decision type the capability supports
**Triggers**: What conditions trigger the capability

```bash
# Match capabilities for an artifact
exival registry match \
  --artifact-type prd \
  --destination leadership-review \
  --decision prioritize
```

**Example Output**:

```
Matched capabilities:

Sifters:
  ✓ cto-sifter (technical feasibility, execution risk)
  ✓ cfo-sifter (ROI, economics)
  ✓ cpo-sifter (product strategy, user impact)

Skills:
  ✓ evidence-check (verify claims have evidence)

Gates:
  ✓ decision-clarity-gate (is the ask clear?)
  ✓ roi-gate (are the economics sound?)
  ✓ executive-narrative-gate (is the story coherent?)
```

## Validating Capabilities

All capabilities must be validated before activation. Validation checks:

**Required Fields**:
- `name`: Capability identifier
- `owner`: Responsible team or individual
- `version`: Semantic version
- `artifactTypes`: What artifacts it applies to

**Required for Activation**:
- `triggers`: When it should run
- `permissions`: What permissions it needs
- `allowedTools`: What tools it uses
- `outputSchema`: Structure of its output
- `examples`: Example inputs/outputs (minimum 1)
- `evalCases`: Test cases (minimum 3)

**Optional but Recommended**:
- `antiExamples`: Edge cases to handle
- `qualityReviewer`: Designated reviewer

```bash
# Validate a capability
exival registry validate --capability cto-sifter

# Validate all capabilities
exival registry validate --all
```

**Validation Output**:

```
Validating cto-sifter v1.2.0...

✓ name is defined
✓ owner is defined (AI Team)
✓ version is defined (1.2.0)
✓ artifactTypes is defined (prd, agent, design)
✓ triggers is defined
✓ permissions is defined
✓ allowedTools is defined
✓ outputSchema is defined
✓ examples is defined (3 examples)
✓ evalCases is defined (5 eval cases)

⚠ antiExamples is not defined (recommended)

Validation: PASS
```

**Validation Failure Example**:

```
Validating custom-sifter v0.1.0...

✓ name is defined
✗ owner is not defined (required)
✓ version is defined (0.1.0)
✓ artifactTypes is defined (prd)
✗ triggers is not defined (required)
✓ permissions is defined
✗ allowedTools is not defined (required)
✗ outputSchema is not defined (required)
✓ examples is defined (1 example)
✗ evalCases is not defined (minimum 3 required)

Validation: FAIL

Missing required fields:
- owner
- triggers
- allowedTools
- outputSchema
- evalCases (need 3 more)

Fix before validation can pass.
```

## Activating Capabilities

Capabilities must be validated and approved before activation:

**Activation Flow**:
1. Draft → Validating (automated validation)
2. Validating → Testing (if validation passes)
3. Testing → Human Review (if tests pass)
4. Human Review → Active (if approved)

```bash
# Request activation
exival registry activate --capability custom-sifter

# Approve activation (for human reviewer)
exival registry approve --capability custom-sifter

# Reject activation (for human reviewer)
exival registry reject --capability custom-sifter --reason "Insufficient eval coverage"
```

**Activation Request**:

```
Capability: custom-sifter v0.1.0
Status: validating → testing

Validation: PASS
  All required fields are present

Testing: IN_PROGRESS
  Running 5 eval cases...

  ✓ eval-case-1: PASS
  ✓ eval-case-2: PASS
  ✓ eval-case-3: PASS
  ✓ eval-case-4: PASS
  ✓ eval-case-5: PASS

  All evals passed (5/5)

Human Review: PENDING
  Awaiting approval from quality reviewer
  Reviewer: ai-safety-lead
  Requested: 2026-06-15T10:00:00Z

Status: Waiting for human approval
```

## Deactivating Capabilities

Capabilities can be deactivated if:

- They are found to be ineffective
- They have security issues
- They are being replaced
- They are no longer needed

```bash
# Deactivate a capability
exival registry deactivate --capability old-sifter

# Deprecate a capability (mark as deprecated but keep active)
exival registry deprecate --capability old-sifter
```

## Capability Metadata

Each capability in the registry has metadata:

```typescript
interface CapabilityMetadata {
  id: string;
  type: CapabilityType;
  name: string;
  owner: string;
  version: string;
  status: CapabilityStatus;
  artifactTypes: ArtifactType[];
  supportedDestinations: ReviewDestination[];
  supportedDecisions: DecisionType[];
  activationDate: timestamp | null;
  lastUsed: timestamp | null;
  usageCount: number;
  averageDuration: duration;
  successRate: number;
  evalScore: number;
}
```

**View Capability Metadata**:

```bash
exival registry metadata --capability cto-sifter
```

**Output**:

```
Capability: cto-sifter v1.2.0
Owner: AI Team
Status: Active
Artifact Types: prd, agent, design
Supported Destinations: leadership-review, technical-review
Supported Decisions: prioritize, approve, defer

Activation Date: 2026-01-15T10:00:00Z
Last Used: 2026-06-15T09:30:00Z
Usage Count: 1,247
Average Duration: 1m45s
Success Rate: 98.7%
Eval Score: 0.85 (precision: 0.82, recall: 0.88)
```

## Registry Search

Search capabilities by various criteria:

```bash
# Search by name
exival registry search --name security

# Search by owner
exival registry search --owner "AI Team"

# Search by artifact type
exival registry search --artifact-type prd

# Search by destination
exival registry search --destination leadership-review

# Search by capability type
exival registry search --type sifter
```

## Registry Management

```bash
# Export registry
exival registry export --output registry.json

# Import registry
exival registry import --input registry.json

# Backup registry
exival registry backup

# Restore from backup
exival registry restore --backup registry-backup-2026-06-15.json
```

## Registry Permissions

Control who can modify the registry:

```bash
# Grant registry write permission
exival registry grant-write --user alice

# Revoke registry write permission
exival registry revoke-write --user bob

# List registry writers
exival registry list-writers
```

## Next Steps

- See [capability-manifest.md](capability-manifest.md) for the manifest schema
- See [creating-custom-agents.md](creating-custom-agents.md) for creating custom Sifters

---

**Capability Registry**: Central management of all extensible components.
