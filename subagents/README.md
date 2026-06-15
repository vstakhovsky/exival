# Subagents

This directory contains **subagents** (narrow task workers) for Exival.

## Purpose

Subagents execute specific, well-defined tasks without applying a perspective or lens. They are:
- Procedural and deterministic
- Focused on a single task
- Not opinionated (unlike Sifters)

## Status

**Placeholder for Prompt 2**: This directory will be populated with subagents in the next prompt.

## Planned Subagents

### Context Extraction
- `claim-extractor`: Extracts claims from artifact text
- `assumption-extractor`: Extracts stated and unstated assumptions
- `evidence-map-builder`: Maps claims to supporting evidence
- `metric-map-builder`: Extracts and validates metrics
- `risk-map-builder`: Identifies and categorizes risks
- `decision-ask-extractor`: Extracts what decision is needed
- `audience-mapper`: Identifies relevant stakeholders
- `dependency-mapper`: Identifies dependencies and blockers

### Validation
- `metric-validator`: Validates metric definitions and sources
- `tool-permission-checker`: Verifies tool permissions are declared
- `eval-coverage-checker`: Verifies eval coverage is sufficient
- `statistical-validator`: Validates statistical test validity

### Parsing
- `document-parser`: Parses document artifacts (PRDs, specs)
- `slide-parser`: Parses slide decks
- `code-parser`: Parses code artifacts
- `prototype-parser`: Parses agent/skill prototypes
- `agent-parser`: Parses agent specifications
- `skill-parser`: Parses skill definitions
- `experiment-parser`: Parses ML experiment reports
- `model-parser`: Parses model cards
- `eval-report-parser`: Parses evaluation reports

## Creating Custom Subagents

See [docs/creating-custom-subagents.md](../docs/creating-custom-subagents.md) for guidance on creating custom subagents.

## Rule

**Agents have a lens. Subagents do narrow tasks.**
If you're applying judgment from a perspective, create a **Sifter**, not a subagent.
