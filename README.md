<img width="1280" height="1440" alt="exival-cover" src="https://github.com/user-attachments/assets/10d0e7c3-e1f2-4b73-98ae-48e145f3bb75" />


# Exival

**Exival** is the executive validation engine and orchestration layer behind **Siftmark**.

## What Exival Is (and Is Not)

Exival is a **controlled validation harness + orchestration layer**, NOT a folder of agents or skills. It decides which Sifters, subagents, skills, hooks, and quality gates to run based on user role, artifact type, review destination, decision needed, and risk profile.

- **Siftmark** = the product / workspace where users configure reviews and see results
- **Exival** = the engine that determines what to run, executes it safely, and synthesizes the verdict

Agents and skills are **plugins inside the harness**, not the system itself. Exival provides the runtime, permissions, context management, quality gates, and observability that make validation reliable and repeatable.

## The Problem

Fast AI tools make it easy to create artifacts—but weak validation turns speed into risk:

- **Vague PRDs** that get shot down in leadership reviews
- **Agent prototypes** that hallucinate or bypass safety controls  
- **ML experiments** that lack proper evals and statistical validity
- **Security designs** with insufficient threat modeling
- **Rollout plans** without proper monitoring or rollback strategies

Traditional peer review is slow, inconsistent, and doesn't scale. Exival fixes this by:

1. **Classifying** what you're building and who needs to approve it
2. **Selecting** the right Sifters (reviewer agents), skills, and quality gates
3. **Extracting** claims, assumptions, evidence, and risks into a Work Context Graph
4. **Running** validation under controlled conditions (permissions, scope, stop conditions)
5. **Synthesizing** a Readiness Score (0–100) with clear blockers and recommended fixes
6. **Tracing** every decision for audit, learning, and continuous improvement

## Artifacts It Reviews

Exival validates:

| Artifact Type | Example Review Destination | Typical Decision |
|--------------|---------------------------|------------------|
| PRDs, strategy docs | Leadership review | Prioritize, defer, reject |
| Agent specs, system prompts | AI safety review | Approve for sandbox, approve for prod |
| ML experiment reports | Science review | Promote to A/B test, re-run, discard |
| Security designs | Security review | Approve, request threat model, reject |
| Rollout plans | Risk review | Approve phased rollout, request monitoring |
| Slide decks | Executive review | Approve for board, request revision |
| Code changes | Technical review | Approve, request changes, reject |

## How Agents, Subagents, Skills, Hooks, and Gates Fit Together

Exival uses a plugin architecture where each component has a specific role:

- **Sifters (reviewer agents)**: Have a lens (security, economics, AI safety, CTO, CFO). They examine your artifact through that lens and surface objections, missing evidence, and recommended fixes.
- **Subagents**: Do narrow tasks (extract claims, parse eval reports, check tool permissions, search for dependencies). They do not have a lens—they just execute a specific procedure.
- **Skills**: Reusable review playbooks (prototype-review, agent-skill-review, evidence-check, evals-review). Skills can be composed and combined.
- **Hooks**: Deterministic lifecycle checks that **always run** (e.g., "does this agent spec have tool permissions defined?", "does this ML experiment report confidence intervals?").
- **Quality Gates**: Pass / partial / fail / blocker checks that determine whether the artifact meets the bar for its destination (e.g., production-readiness-gate, decision-clarity-gate, tool-permission-gate).

The **Validation Harness** ensures all of this runs safely: permissions are enforced, context is scoped appropriately, stop conditions prevent runaway execution, and human review is invoked when needed.

The **Review Orchestrator** selects which components to run based on:
- User role (CEO, CTO, CFO, VP Engineering, Staff Engineer)
- Artifact type and classification (vibe-coded vs detailed, prototype vs prod-ready)
- Review destination (leadership review, AI safety review, science review)
- Decision needed (prioritize, approve, defer, reject)
- Risk profile (customer-facing, infrastructure, internal tool)

## Review Flow

```
┌─────────────────┐
│ 1. User creates │
│    review       │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ 2. Intake &     │
│    Classify     │
│    artifact     │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ 3. Build Work  │
│    Context Graph│
│    (claims,     │
│    assumptions, │
│    evidence,    │
│    risks,       │
│    metrics)     │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ 4. Generate     │
│    Review Plan  │
│    (propose     │
│    Sifters,     │
│    skills,      │
│    gates)       │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ 5. User         │
│    confirms/    │
│    edits plan   │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ 6. Run Harness  │
│    (Sifters,    │
│    subagents,   │
│    skills,      │
│    hooks, gates)│
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ 7. Calculate    │
│    Readiness    │
│    Score (0-100)│
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ 8. Synthesize   │
│    Readiness    │
│    Report       │
│    (verdict,    │
│    blockers,    │
│    fixes)       │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ 9. Fix in      │
│    Canvas       │
│    (optional)   │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ 10. Record      │
│     Trace &     │
│     Update Evals│
└─────────────────┘
```

## CLI Usage

```bash
# Basic review
exival review ./examples/prd-review/weak-prd.md \
  --artifact prd \
  --destination leadership-review \
  --audience ceo,cpo,cfo \
  --decision prioritize

# Agent spec review
exival review ./agent-specs/customer-support-bot.md \
  --artifact agent \
  --destination ai-safety-review \
  --audience cto,vp-engineering,ai-safety-lead \
  --decision approve-for-prod

# ML experiment review
exival review ./ml-experiments/llm-rag-retrieval.md \
  --artifact experiment \
  --destination science-review \
  --audience staff-ml-engineer,ml-lead \
  --decision promote-to-ab-test
```

**Output includes:**
- Selected Sifters (with rationale)
- Selected skills
- Selected gates (and which ones failed)
- Readiness Score (0–100) with per-dimension breakdown
- Verdict (approve / approve with conditions / reject)
- Blockers (must-fix items)
- Likely objections (by audience)
- Recommended fixes
- Trace ID (for audit and learning)

## MVP Scope

The current MVP focuses on:

1. **Core orchestrator** for agent/subagent/skill/gate selection
2. **16 quality gates** covering common failure modes
3. **10-dimensional scoring model** for Readiness Score
4. **Work Context Graph** for structured artifact understanding
5. **Trace recording** for audit and learning
6. **Plugin architecture** for extending with custom agents, skills, and gates

**Planned (post-MVP):**
- Real LLM integration (currently using placeholder logic)
- Interactive Canvas for fixing issues in-line
- Trace viewer and analysis tools
- Evals framework for continuous improvement
- Siftmark web UI

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for details.

## License

MIT — See [LICENSE](LICENSE) for details.

## Roadmap

See [ROADMAP.md](ROADMAP.md) for the full roadmap.

---

**Exival**: Executive validation engine. Powered by Siftmark.
