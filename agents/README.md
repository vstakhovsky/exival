# Agents

This directory contains **Sifters** (reviewer agents) for Exival.

## Purpose

Sifters are reviewer agents that examine artifacts through specific lenses (CTO, CFO, Security, etc.). Each Sifter has:
- A role and perspective
- Specific concerns they evaluate
- Artifact types they review
- Output schema for their findings

## Status

**Placeholder for Prompt 2**: This directory will be populated with Sifters in the next prompt.

## Planned Sifters

- `cto-sifter`: Reviews technical feasibility, architecture, execution risk
- `cfo-sifter`: Reviews ROI, economics, resource allocation
- `cpo-sifter`: Reviews product strategy, user impact
- `security-sifter`: Reviews security risks, data handling, privacy
- `ai-chief-sifter`: Reviews AI strategy, model selection, capability fit
- `ai-validation-sifter`: Reviews AI reliability, hallucination, evals
- `ops-sifter`: Reviews operational readiness, monitoring, incident response
- `privacy-sifter`: Reviews privacy implications, data minimization
- `compliance-sifter`: Reviews regulatory compliance
- `engineering-sifter`: Reviews execution, timeline, team capacity
- `design-sifter`: Reviews UX, accessibility, consistency
- `data-science-sifter`: Reviews statistical validity, experimental design
- `legal-sifter`: Reviews contractual risk, IP, liability

## Creating Custom Sifters

See [docs/creating-custom-agents.md](../docs/creating-custom-agents.md) for guidance on creating custom Sifters.

## Activation Flow

All Sifters must pass: **Draft → Validate → Test → Human Review → Activate**
