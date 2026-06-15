# Engine

This directory contains the TypeScript engine that powers Exival.

## Overview

The engine is the orchestration and validation layer that:

1. **Intake** classifies artifacts and extracts metadata
2. **Context** builds the Work Context Graph (claims, assumptions, evidence, risks, etc.)
3. **Orchestrator** selects and runs Sifters, skills, gates
4. **Harness** enforces permissions, scope, and stop conditions
5. **Registry** manages capabilities (agents, subagents, skills, hooks, gates)
6. **Gates** evaluates quality criteria
7. **Scoring** calculates the Readiness Score
8. **Reporting** generates the Readiness Report
9. **Traces** records execution details

## Module Structure

```
engine/
├── intake/           # Artifact classification and metadata extraction
├── context/          # Work Context Graph construction
├── orchestrator/     # Review orchestration and routing
├── harness/          # Validation harness (permissions, scope, stop conditions)
├── registry/         # Capability management
├── gates/            # Quality gates
├── scoring/          # Readiness Score calculation
├── reporting/        # Report generation
└── traces/           # Trace recording
```

## Design Principles

1. **Placeholder Logic**: Current implementation uses placeholder logic (no real LLM calls)
2. **Type Safety**: Full TypeScript interfaces for all data structures
3. **Modularity**: Each module is independent and can be tested separately
4. **Extensibility**: Plugin architecture for agents, skills, hooks, gates
5. **Observability**: All execution is traced for audit and learning

## Future Work

- Replace placeholder logic with real LLM integration
- Add streaming for long-running operations
- Implement caching for performance
- Add comprehensive error handling
- Create full test suite

## Usage

```typescript
import { ReviewEngine } from './engine';

const engine = new ReviewEngine();

const result = await engine.review({
  artifact: './prd.md',
  artifactType: 'prd',
  destination: 'leadership-review',
  audience: ['ceo', 'cto', 'cfo'],
  decision: 'prioritize'
});

console.log(`Readiness Score: ${result.readinessScore}`);
console.log(`Verdict: ${result.verdict}`);
```

## Module Dependencies

```
orchestrator → intake, context, registry, harness
harness → registry
registry → (all capabilities)
scoring → context
reporting → scoring, gates
traces → (all modules)
```

---

**Engine**: The heart of Exival. Orchestrates, validates, scores, reports.
