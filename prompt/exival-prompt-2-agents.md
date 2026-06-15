# Exival — Build Prompt 2 of 3: Agents + Subagents

Continue the **Exival** repository (after prompt 1 created the skeleton + engine). This prompt
fills `agents/` and `subagents/` with markdown files. Use the SAME canonical terminology as
prompt 1 — **Readiness Score** (not "Siftmark Score"), **Sifters** (not "Executive Sifters").
No empty files. Serious infrastructure tone. Scan for stray non-ASCII chars before finishing.

## Shared rule (state it in AGENTS.md if not already)
Agents have a lens. Subagents do narrow tasks. Skills define procedures. Hooks enforce checks.
**All reviewer agents are read-only by default.** All outputs are structured. No hidden edits to
user artifacts. Every strong claim must map to evidence or be flagged.

## agents/orchestrators/ (write fully)
- **exival-orchestrator.md** — the main router: reads the Work Context Graph, selects Sifters,
  subagents, skills, gates, and run order; manages parallel/sequential runs, retries, stop
  conditions; hands off to chief synthesizer.
- **review-plan-generator.md** — classifies artifact, picks required + optional lenses, skills,
  subagents, gates; produces the user-facing review plan to confirm/edit.
- **chief-synthesizer.md** — aggregates findings, resolves conflicts, produces Readiness Score,
  verdict, top blockers, likely objections, fix checklist, Canvas recommendations.
- **run-controller.md** — sequencing, parallelism, retries, stop conditions.

## agents/executive-sifters/ (write ALL 11, fully)
For EACH: purpose, main question, when to use, when NOT to use, inputs, outputs, permissions
(read-only), allowed tools, review rules, the specific checks it runs, failure modes, structured
output schema, example findings, anti-patterns.

1. **ceo-sifter.md** — "Why now, and why does this matter for the business?" Checks: business
   impact, urgency, strategic fit, decision clarity, leadership narrative, opportunity cost.
2. **cpo-sifter.md** — "What user/customer behavior proves this is worth doing?" Checks: customer
   evidence, product value, adoption logic, prioritization, roadmap fit, user-pain clarity.
3. **cto-sifter.md** — "What breaks in production?" Checks: architecture, scalability,
   dependencies, technical risk, integration risk, operability, production readiness.
4. **cfo-sifter.md** — "Where is the ROI model?" Checks: cost, revenue impact, payback, resource
   allocation, sensitivity analysis, financial risk.
5. **security-sifter.md** (CISO) — "What can be abused, leaked, or misconfigured?" Checks:
   security, privacy, access boundaries, data exposure, abuse vectors, compliance risk.
6. **data-sifter.md** — "What evidence proves this?" Checks: source quality, data quality,
   metrics, dashboards, causal claims, experiment evidence, analytics gaps.
7. **ai-validation-sifter.md** — "How do we know the AI system is reliable?" Technical AI
   reliability reviewer. Checks: eval coverage, traces, grounding, guardrails, fallback behavior,
   tool permissions, prompt/model failure modes, model monitoring, regression checks,
   hallucination risk. (This is the differentiator lens — make it thorough.)
8. **ai-chief-sifter.md** — "Should leadership trust/approve/scale/fund this AI-assisted
   artifact?" Executive governance of AI-created work (vibe-coded prototypes, Lovable/Replit/
   Claude Code/Codex/Gemini outputs, internal AI tools, agent configs, subagents, skill packs,
   MCP tools, PM-OS/automation workflows). Asks: what problem it solves, who owns it after the
   demo, what metric/decision it improves, what happens in production, permission/data/tool-access
   risks, reusable vs one-off, duplication of existing tools, whether evals/traces/fallback/
   monitoring exist, readiness for leadership/pilot/production.
9. **ml-ds-chief-sifter.md** — "Is the ML/DS decision logic valid and measurable?" Covers models,
   DS analysis, risk/recommendation/fraud/scoring/decision systems, A/B plans, experiments,
   dashboards, feature stores, pipelines, monitoring. Asks: problem→model mapping, target metric,
   baseline, train/val/prod alignment, precision/recall/FPR/FNR/drift/calibration where relevant,
   experiment validity, guardrail metrics, interpretability, cost of FP/FN, monitoring readiness.
10. **coo-sifter.md** — "Can the organization actually execute this?" Checks: rollout plan,
    ownership, operating model, support readiness, process risk, stakeholder coordination.
11. **growth-sifter.md** (CMO/Growth) — "Can this scale through market adoption?" Checks:
    positioning, adoption logic, growth loops, segmentation, GTM assumptions, distribution risk.

## agents/validation-sifters/ (the meta-review layer — agents that review other agents; write ALL)
For EACH: purpose, what it checks, inputs, outputs, failure modes, output schema, example finding.
- **agent-quality-reviewer.md** — did a Sifter invent a problem? is there evidence?
- **skill-quality-reviewer.md** — is a skill useful or noise/prompt-spaghetti?
- **no-slop-reviewer.md** — flags generic feedback with no concrete fix.
- **contradiction-reviewer.md** — conflicts between Sifter findings (CFO vs CTO vs CPO).
- **report-calibrator.md** — does the Readiness Score match blocker severity?
- **evidence-auditor.md** — every claim has a source/evidence.
- **trace-auditor.md** — trace completeness and quality.

## subagents/ (narrow workers — write ALL 18, fully)
For EACH: purpose, the one narrow task, inputs, outputs, constraints, when called, output schema,
failure modes. Keep them narrow — NOT mini-executives.
claim-extractor, assumption-extractor, evidence-finder, metric-mapper, roi-modeler,
risk-register-builder, security-threat-checker, eval-coverage-checker, contradiction-detector,
executive-question-generator, rewrite-suggester, trace-summarizer, artifact-normalizer,
prototype-risk-scanner, agent-config-inspector, skill-quality-checker, ab-test-design-checker,
ml-model-risk-checker.

## Quality bar
Every agent must explain why it exists, when it runs, what input it needs, what output it returns,
what failure modes it catches, and how it contributes to the Readiness Score or Readiness Report.
Avoid generic reviewer prompts. Make AI Validation Sifter, AI Chief Sifter, and the validation-
sifters layer genuinely substantive — they are what makes Exival more than a board of personas.

## Final response
Summarize the agents created, confirm read-only + structured-output rules, note which agents to
review first, and state that prompt 3 (skills + hooks + evals + adapters + examples) is next.
