# Hooks

This directory contains **hooks** (lifecycle checks) for Exival.

## Purpose

Hooks are deterministic lifecycle checks that ALWAYS run. They:
- Enforce non-negotiable requirements
- Prevent activation of malformed capabilities
- Cannot be ignored or bypassed
- Return pass/fail (no partial)

## Status

**Placeholder for Prompt 3**: This directory will be populated with hooks in the third prompt.

## Planned Hooks

### Metadata Hooks
- `metadata-check`: Ensures required metadata (owner, version, date) is present
- `owner-check`: Ensures capability has a defined owner
- `artifact-type-check`: Ensures artifact type is declared and valid
- `trigger-check`: Ensures capability has declared triggers

### Permission Hooks
- `permissions-check`: Ensures capability has declared permissions
- `tools-check`: Ensures capability has declared allowed tools
- `output-schema-check`: Ensures capability has defined output schema

### Validation Hooks
- `examples-check`: Ensures capability has example inputs/outputs (minimum 1)
- `anti-examples-check`: Ensures capability has anti-examples for edge cases
- `eval-cases-check`: Ensures capability has ≥3 eval cases

### Quality Hooks
- `quality-reviewer-check`: Ensures capability has designated quality reviewer
- `no-slop-check`: Ensures capability passes slop detection
- `human-approval-check`: Ensures capability has human approval for activation

## Creating Custom Hooks

See [docs/creating-custom-hooks.md](../docs/creating-custom-hooks.md) for guidance on creating custom hooks.

## Rule

**Hooks enforce checks. They always run and their results cannot be ignored.**
