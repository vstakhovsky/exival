# Agents & Subagents Index

This document indexes all Sifters (reviewer agents) and subagents in Exival, along with the rule that governs their design.

## The Rule

**Agents have a lens. Subagents do narrow tasks. Skills define procedures. Hooks enforce checks.**

### What This Means

- **Sifters (reviewer agents)**: Each Sifter views artifacts through a specific lens (CTO, CFO, Security, AI Safety, etc.). They apply judgment, surface objections, and recommend fixes. They are opinionated and role-based.
- **Subagents**: Execute narrow, well-defined tasks (extract claims, parse eval reports, check tool permissions). They are procedural and deterministic. They do NOT have a lens or perspective.
- **Skills**: Define reusable review procedures (prototype-review, agent-skill-review, evidence-check). Skills orchestrate subagents and apply checklists. They are playbook-based, not perspective-based.
- **Hooks**: Enforce deterministic lifecycle checks that ALWAYS run (e.g., "does this agent spec have an owner?"). Hooks are non-negotiable validators.

## Sifters (Reviewer Agents)

Sifters are the primary reviewers. Each Sifter has a role, a lens, and specific concerns.

| Sifter | Role | Lens | Key Concerns |
|--------|------|------|--------------|
| **CTO Sifter** | Chief Technology Officer | Technical feasibility, architecture, execution risk | Is this buildable? Will it scale? What are the technical risks? |
| **CFO Sifter** | Chief Financial Officer | Economics, ROI, cost-benefit, resource allocation | What's the ROI? Are the economics sound? What's the opportunity cost? |
| **Security Sifter** | Security Lead | Threats, vulnerabilities, compliance, data protection | What are the security risks? Are we handling data properly? |
| **AI Chief Sifter** | Head of AI | AI strategy, model selection, capability fit | Is this the right AI approach? Are we using the right models? |
| **AI Validation Sifter** | AI Reliability Specialist | Hallucination, robustness, evals, testing | Will this AI system work reliably? Are the evals sufficient? |
| **CPO Sifter** | Chief Product Officer | Product strategy, user impact, prioritization | Does this fit the product strategy? What's the user value? |
| **Privacy Sifter** | Privacy Officer | Data minimization, consent, privacy-by-design | Are we respecting user privacy? Is data collection necessary? |
| **Compliance Sifter** | Compliance Officer | Regulatory requirements, audit trails | Are we compliant with relevant regulations? |
| **Engineering Sifter** | VP Engineering | Execution, timeline, team capacity, technical debt | Can we actually build this? What's the execution risk? |
| **Design Sifter** | Design Lead | User experience, accessibility, consistency | Is this usable? Is it accessible? Does it fit our design system? |
| **Data Science Sifter** | Lead Data Scientist | Statistical validity, experimental design, metrics | Is the methodology sound? Are we measuring the right things? |
| **Ops Sifter** | Operations Lead | Reliability, observability, incident response | How will we operate this? What happens when it breaks? |
| **Legal Sifter** | Legal Counsel | Contractual risk, IP, liability | What are the legal risks? Do we need approvals? |

## Subagents

Subagents are narrow task workers. They execute specific procedures without applying a perspective.

| Subagent | Task | Output |
|----------|------|--------|
| **Claim Extractor** | Extract claims from artifact text | List of claims with confidence scores |
| **Assumption Extractor** | Extract implicit assumptions | List of assumptions (stated and unstated) |
| **Evidence Map Builder** | Map claims to supporting evidence | Evidence graph linking claims to sources |
| **Metric Map Builder** | Extract and validate metrics | List of metrics with definitions and sources |
| **Risk Map Builder** | Identify and categorize risks | Risk matrix with likelihood and impact |
| **Decision Ask Extractor** | Extract what decision is needed | Structured decision ask (approve/reject/prioritize/defer) |
| **Audience Mapper** | Identify relevant stakeholders | List of primary and secondary audiences |
| **Dependency Mapper** | Identify dependencies and blockers | Dependency graph |
| **Document Parser** | Parse document artifacts (PRDs, specs) | Structured representation |
| **Slide Parser** | Parse slide decks | Structured slide content |
| **Code Parser** | Parse code artifacts | AST-like representation |
| **Prototype Parser** | Parse agent/skill prototypes | Structured prototype metadata |
| **Agent Parser** | Parse agent specifications | Agent spec structure |
| **Skill Parser** | Parse skill definitions | Skill structure |
| **Experiment Parser** | Parse ML experiment reports | Experiment metadata and results |
| **Model Parser** | Parse model cards | Model metadata and capabilities |
| **Eval Report Parser** | Parse evaluation reports | Eval results and metrics |
| **Tool Permission Checker** | Verify tool permissions are defined | Permission validation status |
| **Eval Coverage Checker** | Verify eval coverage is sufficient | Coverage report |
| **Statistical Validator** | Validate statistical tests | Statistical validity report |

## Skills

Skills are reusable review playbooks. They define procedures for reviewing specific artifact types or concerns.

| Skill | Purpose | Used By |
|-------|---------|----------|
| **prototype-review** | Review agent/skill prototypes | All Sifters when reviewing prototypes |
| **agent-skill-review** | Review agent specifications | AI Chief Sifter, AI Validation Sifter |
| **evidence-check** | Verify claims have supporting evidence | All Sifters |
| **evals-review** | Review ML evals and experimental design | AI Validation Sifter, Data Science Sifter |
| **threat-model-review** | Review threat models and security designs | Security Sifter |
| **rollout-plan-review** | Review rollout and monitoring plans | Ops Sifter, Engineering Sifter |
| **roi-analysis** | Review ROI and economic assumptions | CFO Sifter |
| **accessibility-review** | Review accessibility compliance | Design Sifter |
| **privacy-review** | Review privacy implications | Privacy Sifter |
| **compliance-review** | Review regulatory compliance | Compliance Sifter, Legal Sifter |

## Hooks

Hooks are deterministic lifecycle checks that always run. They enforce non-negotiable requirements.

| Hook | Check | Failure Mode |
|------|-------|--------------|
| **metadata-check** | Artifact has required metadata (owner, version, date) | Blocker |
| **owner-check** | Capability has a defined owner | Blocker |
| **artifact-type-check** | Artifact type is declared and valid | Blocker |
| **trigger-check** | Capability has declared triggers | Warning |
| **permissions-check** | Agent/skill has declared permissions | Blocker |
| **tools-check** | Agent/skill has declared allowed tools | Blocker |
| **output-schema-check** | Capability has defined output schema | Blocker |
| **examples-check** | Capability has example inputs/outputs | Warning |
| **anti-examples-check** | Capability has anti-examples for edge cases | Warning |
| **eval-cases-check** | Capability has ≥3 eval cases | Blocker |
| **quality-reviewer-check** | Capability has designated quality reviewer | Warning |
| **no-slop-check** | Capability passes slop detection | Blocker |
| **human-approval-check** | Capability has human approval for activation | Blocker |

## Custom Extensions

Exival is designed to be extended. To add custom Sifters, subagents, skills, or hooks:

1. **Agents**: See [creating-custom-agents.md](docs/creating-custom-agents.md)
2. **Subagents**: See [creating-custom-subagents.md](docs/creating-custom-subagents.md)
3. **Skills**: See [creating-custom-skills.md](docs/creating-custom-skills.md)
4. **Hooks**: See [creating-custom-hooks.md](docs/creating-custom-hooks.md)

All custom capabilities must pass the **Draft → Validate → Test → Human Review → Activate** flow before they can be used in reviews. See the "Creating Custom" docs for details.

---

**Remember**: Agents have a lens. Subagents do narrow tasks. Skills define procedures. Hooks enforce checks.
