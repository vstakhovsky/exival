# Skills

This directory contains **skills** (reusable review playbooks) for Exival.

## Purpose

Skills are reusable review procedures that:
- Combine subagents into workflows
- Apply checklists for specific review types
- Can be composed and combined
- Are procedure-based, not perspective-based

## Status

**Placeholder for Prompt 3**: This directory will be populated with skills in the third prompt.

## Planned Skills

### Core Review Skills
- `prototype-review`: Reviews agent/skill prototypes for completeness
- `agent-skill-review`: Reviews agent specifications for quality
- `evidence-check`: Verifies claims have supporting evidence
- `evals-review`: Reviews ML evals and experimental design

### Domain-Specific Skills
- `threat-model-review`: Reviews threat models and security designs
- `rollout-plan-review`: Reviews rollout and monitoring plans
- `roi-analysis`: Reviews ROI and economic assumptions
- `accessibility-review`: Reviews accessibility compliance
- `privacy-review`: Reviews privacy implications
- `compliance-review`: Reviews regulatory compliance

## Creating Custom Skills

See [docs/creating-custom-skills.md](../docs/creating-custom-skills.md) for guidance on creating custom skills.

## Rule

**Skills define procedures. They combine subagents and checklists.**
Skills are NOT opinionated (unlike Sifters).
