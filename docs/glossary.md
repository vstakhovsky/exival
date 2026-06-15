# Exival Glossary

This glossary defines all canonical terms used in Exival and Siftmark. Consistent terminology is critical for clear communication and avoiding ambiguity.

## Core Concepts

### Siftmark
The product/web application where users configure reviews, upload artifacts, and see results. Siftmark is the user-facing workspace powered by the Exival engine.

**DO NOT use**: "Siftmark app" (redundant), "Siftmark platform" (too generic)

### Exival
The executive validation engine and orchestration layer behind Siftmark. Exival decides what to run, executes it safely, and synthesizes the verdict.

**DO NOT use**: "the Siftmark engine" (confusing), "Siftmark backend" (too narrow)

### Validation Harness
The controlled runtime that ensures all validation runs safely. Includes session state, permissions, tool policy, context scope, stop conditions, and human review policy.

**DO NOT use**: "the validator" (too vague), "runtime" (ambiguous)

### Review Orchestrator
The component that selects agents, subagents, skills, hooks, and quality gates, and manages their execution order.

**DO NOT use**: "orchestrator" alone (ambiguous without "review")

### Sifters
Reviewer agents that examine artifacts through a specific lens (CTO, CFO, Security, etc.). Each Sifter has a role, perspective, and set of concerns.

**DO NOT use**: "Executive Sifters" (deprecated term), "reviewers" (too generic), "lens agents" (confusing)

**Examples**:
- "The CTO Sifter raised technical feasibility concerns"
- "We need the Security Sifter to review this design"

### Subagents
Narrow task workers that execute specific procedures without applying a perspective or lens. Subagents are procedural and deterministic.

**DO NOT use**: "sub-agent" (inconsistent hyphenation), "task agents" (confusing with Sifters)

**Examples**:
- "The Claim Extractor subagent parsed the PRD"
- "Use the Metric Map Builder subagent to validate metrics"

### Skills
Reusable review playbooks that define procedures for reviewing specific artifact types or concerns. Skills orchestrate subagents and apply checklists.

**DO NOT use**: "playbooks" (too generic), "review procedures" (verbose)

**Examples**:
- "The prototype-review skill flagged missing evals"
- "Apply the evals-review skill to this experiment report"

### Hooks
Deterministic lifecycle checks that ALWAYS run. Hooks enforce non-negotiable requirements and prevent activation of malformed capabilities.

**DO NOT use**: "validators" (too generic), "lifecycle checks" (verbose)

**Examples**:
- "The metadata-check hook blocked activation"
- "All capabilities must pass the tools-check hook"

### Quality Gates
Pass / partial / fail / blocker checks that determine whether an artifact meets the bar for its intended destination.

**DO NOT use**: "gates" alone (ambiguous), "checks" (too generic), "validators" (ambiguous)

**Examples**:
- "The production-readiness-gate returned 'partial'"
- "This artifact fails the security-gate"

### Readiness Score
The user-facing 0–100 score that represents an artifact's readiness for its intended destination.

**DO NOT use**: "Siftmark Score" (deprecated term), "readiness rating" (ambiguous), "score" alone (ambiguous)

**Examples**:
- "The Readiness Score is 72/100"
- "What's the Readiness Score for this PRD?"

### Readiness Report
The final verdict document including readiness score, blockers, objections, recommended fixes, and trace ID.

**DO NOT use**: "report" alone (ambiguous), "assessment" (too generic), "review result" (verbose)

**Examples**:
- "The Readiness Report flagged three blockers"
- "Download the Readiness Report from Siftmark"

### Traces
Recorded execution details showing how Exival reached its verdict. Traces enable audit, learning, and debugging.

**DO NOT use**: "logs" (too generic), "execution records" (verbose), "audit trails" (narrower scope)

**Examples**:
- "Check the trace to see why the score was low"
- "The trace shows all Sifters that ran"

### Evals
Tests that evaluate Exival's own capabilities. Evals measure how well Sifters, skills, and gates perform.

**DO NOT use**: "evaluations" (too formal), "tests" (ambiguous), "assessments" (too generic)

**Examples**:
- "The evals show the Security Sifter misses XSS risks"
- "We need more eval cases for the AI Validation Sifter"

## Artifact Types

### PRD
Product Requirements Document — a document specifying product requirements and plans.

### Agent Spec
A specification for an AI agent, including its purpose, capabilities, tools, and constraints.

### Skill Definition
A definition of a reusable review playbook, including procedures and requirements.

### Prototype
An early version of an agent or skill, not yet production-ready.

### Experiment Report
A report on an ML experiment, including methodology, results, and analysis.

### Security Design
A document describing security architecture, threat models, and mitigations.

### Rollout Plan
A plan for deploying a feature or system to production.

### Slide Deck
A presentation (PowerPoint, Google Slides, etc.) summarizing a proposal or update.

## Review Destinations

### Leadership Review
A review by executive leadership (CEO, CTO, CFO, etc.) for strategic decisions.

### AI Safety Review
A review focused on AI reliability, safety, and risk mitigation.

### Security Review
A review focused on security threats, vulnerabilities, and compliance.

### Science Review
A review focused on experimental design, statistical validity, and methodology.

### Risk Review
A review focused on operational risks, monitoring, and incident response.

### Technical Review
A review focused on technical feasibility, architecture, and implementation.

## Decision Types

### Prioritize
Decide whether to prioritize this work over other initiatives.

### Approve
Decide whether to approve this artifact for its intended purpose.

### Defer
Decide to postpone this work to a later date.

### Reject
Decide not to proceed with this artifact.

### Promote
Decide to promote an experiment to the next stage (e.g., A/B test).

## Capability Lifecycle

### Draft
Initial state for a new capability. Not yet validated or activated.

### Validate
Capability is being validated against requirements (metadata, evals, schemas).

### Test
Capability is being tested with real artifacts.

### Human Review
Capability is awaiting human approval for activation.

### Activate
Capability is approved and available for use in reviews.

## Quality Gate Statuses

### Pass
The artifact meets the criteria for this gate.

### Partial
The artifact partially meets the criteria. Concerns are noted but not blocking.

### Fail
The artifact does not meet the criteria. Significant issues must be addressed.

### Blocker
The artifact has a critical issue that prevents it from proceeding.

## Dimension Statuses

### Strong
The dimension scores well (80–100). No significant concerns.

### Needs Work
The dimension scores moderately (50–79). Some concerns that should be addressed.

### Blocker
The dimension scores poorly (0–49). Critical issues that must be addressed.

## Deprecated Terms

These terms are **deprecated** and should **NOT** be used:

- ❌ "Siftmark Score" → Use "Readiness Score"
- ❌ "Executive Sifters" → Use "Sifters"
- ❌ "Lens agents" → Use "Sifters"
- ❌ "Reviewers" → Use "Sifters" (when referring to agents) or be specific about who is reviewing

## Usage Guidelines

1. **Be specific**: "Readiness Score" not "score"
2. **Be consistent**: Use the same term throughout documentation
3. **Avoid redundancy**: "Siftmark" not "Siftmark app"
4. **Clarify context**: "Review Orchestrator" not "orchestrator" alone

---

**Key Rule**: When in doubt, use the full term. Brevity is less important than clarity.
