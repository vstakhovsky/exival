# Exival Architecture

## Overview

Exival is an **executive validation engine and orchestration layer** that decides which validation components to run, executes them safely, and synthesizes a comprehensive assessment. This document explains the system architecture and how the pieces fit together.

## High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│                              Siftmark UI                             │
│                         (User Interaction Layer)                     │
└───────────────────────────────────────────────┬─────────────────────┘
                                                        │
                                                        ▼
┌─────────────────────────────────────────────────────────────────────┐
│                              Exival Engine                           │
│                                                                      │
│  ┌─────────────────┐    ┌──────────────────┐    ┌────────────────┐ │
│  │     Intake     │───▶│      Context      │───▶│   Orchestrator │ │
│  │   & Classify   │    │   Work Graph      │    │   & Router     │ │
│  └─────────────────┘    └──────────────────┘    └────────┬───────┘ │
│                                                        │         │
│                                                        ▼         │
│  ┌───────────────────────────────────────────────────┴────────┐  │
│  │                    Validation Harness                      │  │
│  │  (Permissions, Scope, Stop Conditions, Human Review)       │  │
│  └───────────────────────────────────────┬────────────────────┘  │
│                                          │                        │
│                                          ▼                        │
│  ┌─────────────┐  ┌──────────┐  ┌──────────┐  ┌────────────┐    │
│  │  Sifters    │  │Subagents │  │  Skills  │  │   Hooks    │    │
│  │  (Reviewers)│  │(Tasks)   │  │(Playbooks│  │ (Checks)   │    │
│  └──────┬──────┘  └────┬─────┘  └────┬─────┘  └─────┬──────┘    │
│         │              │             │              │            │
│         └──────────────┴─────────────┴──────────────┘            │
│                                          │                        │
│                                          ▼                        │
│  ┌──────────────────────────────────────────────────────┐        │
│  │               Quality Gates (16 gates)                 │        │
│  └────────────────────────────┬─────────────────────────┘        │
│                                 │                                  │
│                                 ▼                                  │
│  ┌──────────────────────────────────────────────────────┐        │
│  │              Readiness Score (10 dimensions)           │        │
│  └────────────────────────────┬─────────────────────────┘        │
│                                 │                                  │
│                                 ▼                                  │
│  ┌──────────────────────────────────────────────────────┐        │
│  │              Readiness Report Synthesis               │        │
│  └────────────────────────────┬─────────────────────────┘        │
│                                 │                                  │
│                                 ▼                                  │
│  ┌──────────────────────────────────────────────────────┐        │
│  │                 Traces & Observability                │        │
│  └──────────────────────────────────────────────────────┘        │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
```

## Core Components

### 1. Validation Harness

The **Validation Harness** is the controlled runtime that ensures all validation runs safely and consistently. It provides:

**Session State Management**
- Tracks the current review session
- Maintains execution context across components
- Stores intermediate results

**Permission Management**
- Enforces what tools and capabilities can be used
- Validates that agents have declared their permissions
- Prevents unauthorized actions

**Tool Policy**
- Defines which tools are available
- Enforces usage constraints
- Logs all tool invocations

**Context Scope**
- Controls what context is available to each component
- Prevents information leakage
- Ensures relevant context is included

**Stop Conditions**
- Defines when to halt execution (errors, loops, time limits)
- Prevents runaway processes
- Ensures predictable resource usage

**Human Review Policy**
- Determines when human review is required
- Routes to appropriate reviewers
- Tracks approval status

### 2. Work Context Graph

The **Work Context Graph** is a structured representation of everything known about the artifact:

**What It Contains**
- **Claims**: What the artifact asserts
- **Assumptions**: What is assumed but not stated
- **Evidence**: Supporting data and documentation
- **Metrics**: Measurable quantities and their sources
- **Risks**: Potential problems and their likelihoods
- **Decision Ask**: What decision is needed
- **Audience**: Who needs to approve or review
- **Dependencies**: What else this artifact depends on

**Why It Matters**
- Provides a structured understanding for agents to work with
- Makes implicit assumptions explicit
- Links claims to supporting evidence
- Identifies gaps and missing information
- Enables consistent evaluation across different reviewers

### 3. Review Orchestrator

The **Review Orchestrator** decides what to run and in what order:

**Review Plan Generation**
- Analyzes artifact type, destination, and decision
- Proposes which Sifters, skills, and gates to run
- Considers risk profile and audience
- Generates a review plan for user confirmation

**Reviewer Routing**
- Selects appropriate Sifters based on artifact and destination
- Considers reviewer availability and expertise
- Balances thoroughness with efficiency

**Skill Routing**
- Determines which skills are relevant
- Composes skills into review procedures
- Ensures skills have necessary data

**Subagent Routing**
- Delegates specific tasks to subagents
- Coordinates subagent execution
- Aggregates subagent results

**Gate Routing**
- Determines which gates apply
- Executes gates in appropriate order
- Handles gate failures and partials

**Run Controller**
- Manages the execution flow
- Handles errors and retries
- Coordinates parallel execution where safe

**Conflict Resolver**
- Identifies conflicting feedback
- Ranks objections by severity
- Proposes resolutions

**User Confirmation**
- Presents the review plan
- Allows user to edit
- Captures approval to proceed

**Chief Synthesizer**
- Combines all reviewer feedback
- Generates the final Readiness Report
- Ensures consistency across dimensions

### 4. Capability Registry

The **Capability Registry** manages all extensible components:

**What It Tracks**
- **Sifters**: Reviewer agents with their lenses and capabilities
- **Subagents**: Task workers with their inputs and outputs
- **Skills**: Playbooks with their procedures and requirements
- **Hooks**: Lifecycle checks with their triggers and conditions
- **Gates**: Quality checks with their criteria and severities

**How It Works**
- Maintains a **Capability Manifest** for each component
- Validates that components meet requirements (metadata, owner, evals)
- Matches capabilities to artifact types and destinations
- Activates components only after validation
- Enforces the Draft → Validate → Test → Human Review → Activate flow

**Capability Manifest Schema**
Each capability must declare:
- `name`: Unique identifier
- `owner`: Responsible team or individual
- `version`: Semantic version
- `artifactTypes`: What artifacts it applies to
- `triggers`: When it should run
- `permissions`: What permissions it needs
- `allowedTools`: What tools it uses
- `outputSchema`: Structure of its output
- `examples`: Example inputs and outputs
- `antiExamples`: Edge cases to handle
- `evalCases`: Test cases for validation (≥3 required)

### 5. Quality Gates

**Quality Gates** are pass/fail/partial/blocker checks that determine if an artifact meets the bar for its intended destination. There are 16 gates:

**Evidence Gates**
- `evidence-gate`: Do claims have supporting evidence?
- `data-quality-gate`: Is the data reliable and well-sourced?

**Decision Gates**
- `decision-clarity-gate`: Is the decision ask clear?
- `roi-gate`: Are the economics sound?
- `executive-narrative-gate`: Is the story coherent for executives?

**Technical Gates**
- `production-readiness-gate`: Is it ready for production?
- `tool-permission-gate`: Are tool permissions properly defined?
- `agent-safety-gate`: Are safety controls in place?
- `skill-quality-gate`: Do skills meet quality standards?

**Validation Gates**
- `security-gate`: Are security risks addressed?
- `ml-validation-gate`: Is ML validation sufficient?
- `ab-test-validity-gate`: Is experimental design sound?
- `eval-coverage-gate`: Is eval coverage adequate?

**Process Gates**
- `ownership-gate`: Is ownership clear?
- `rollout-gate`: Is rollout planned?
- `human-review-gate`: Is human review required?

### 6. Readiness Score

The **Readiness Score** is a 0–100 score that aggregates 10 dimensions:

1. **Executive Clarity** (0–100): Is the artifact clear to non-technical stakeholders?
2. **Business Impact** (0–100): Is the business case compelling?
3. **Evidence Quality** (0–100): Is evidence sufficient and credible?
4. **ROI/Economics** (0–100): Are the economics sound?
5. **Risk Handling** (0–100): Are risks identified and mitigated?
6. **Execution Realism** (0–100): Is the plan realistic?
7. **Technical Reviewability** (0–100): Can this be technically validated?
8. **Production Readiness** (0–100): Is it ready for production?
9. **Eval Coverage** (0–100): Are evals comprehensive?
10. **Decision Ask** (0–100): Is the decision request well-formed?

Each dimension has:
- **Score**: 0–100
- **Status**: `strong` | `needs_work` | `blocker`
- **Explanation**: Why it received this score
- **Evidence**: What supports this assessment
- **Recommended Fix**: How to improve

The final Readiness Score is a weighted average, with point deltas showing which dimensions most affected the score.

### 7. Traces & Observability

**Traces** record how Exival reached its verdict, enabling:

**Audit & Compliance**
- What was run, in what order
- What evidence was considered
- What decisions were made
- Who approved what

**Learning & Improvement**
- What capabilities are most effective
- Where failures cluster
- What patterns predict success
- How to improve quality gates

**Debugging**
- Why a specific score was given
- What contributed to a blocker
- Where execution failed
- What context was missing

**Trace Structure**
Each trace contains spans for:
- Intake and classification
- Work Context Graph construction
- Review plan generation
- Each Sifter execution
- Each subagent execution
- Each skill execution
- Each gate check
- Chief synthesis
- Readiness Score calculation
- Readiness Report generation
- Human review (if applicable)

## Why Agents and Skills Are Plugins

Exival's plugin architecture separates the **engine** from the **capabilities**:

**The Engine (Exival)**
- Orchestrates execution
- Enforces permissions and scope
- Applies quality gates
- Calculates scores
- Records traces

**The Plugins (Agents, Skills, Hooks, Gates)**
- Provide domain expertise
- Implement review procedures
- Enforce specific checks
- Apply specialized lenses

This separation enables:
- **Extensibility**: Add new capabilities without modifying the engine
- **Composability**: Combine capabilities in new ways
- **Safety**: Validate capabilities before use
- **Transparency**: See exactly what ran and why
- **Evolution**: Improve capabilities independently

## Data Flow

```
User Uploads Artifact
        │
        ▼
Intake Module
  - Classify artifact type
  - Extract metadata
        │
        ▼
Context Module
  - Build Work Context Graph
  - Extract claims, assumptions, evidence
        │
        ▼
Orchestrator
  - Generate review plan
  - Select Sifters, skills, gates
        │
        ▼
User confirms plan
        │
        ▼
Harness
  - Set up session
  - Enforce permissions
  - Scope context
        │
        ▼
Execute Capabilities
  - Run Sifters
  - Run subagents
  - Run skills
  - Run hooks
  - Run gates
        │
        ▼
Synthesize Results
  - Calculate Readiness Score
  - Generate Readiness Report
        │
        ▼
Record Trace
  - Capture execution details
  - Enable audit and learning
        │
        ▼
Return Results
  - Show verdict to user
  - Store for future reference
```

## Next Steps

- See [glossary.md](glossary.md) for term definitions
- See [review-flow.md](review-flow.md) for the end-to-end user flow
- See [scoring-model.md](scoring-model.md) for detailed scoring methodology
- See [quality-gates.md](quality-gates.md) for gate specifications

---

**Exival Architecture**: Engine + Harness + Orchestrator + Registry + Gates + Scoring + Traces
