# Exival — Build Prompt 1 of 3: Repo skeleton + docs + engine

You are creating the **Exival** repository — the executive validation engine and orchestration
layer behind the product **Siftmark**. This is prompt 1 of 3. This prompt builds the repo
skeleton, all documentation, and the TypeScript engine. Agents/subagents come in prompt 2;
skills/hooks/evals/adapters in prompt 3. Create the full folder structure now (empty dirs are
fine where later prompts fill them), but only write file CONTENT for the parts listed here.

## What Exival is (and is NOT)
Exival is a **controlled validation harness + orchestration layer**, NOT a folder of agents or
skills. It decides which Sifters, subagents, skills, hooks, and quality gates to run based on
user role, artifact type, review destination, decision needed, and risk profile. Agents and
skills are PLUGINS inside the harness, not the system itself.

Siftmark = the product / web app. Exival = the engine behind it.

## TERMINOLOGY — canonical, must be used consistently (synced with the Siftmark app)
- **Siftmark** = product / workspace.
- **Exival** = executive validation engine / orchestration layer.
- **Validation Harness** = controlled runtime (context, permissions, gates, traces, human review).
- **Review Orchestrator** = selects agents/subagents/skills/gates and run order.
- **Sifters** = reviewer agents (NOT "Executive Sifters" — just "Sifters").
- **AI Validation Sifter** = the dedicated AI-reliability reviewer lens.
- **Subagents** = narrow task workers.
- **Skills** = reusable SKILL.md review playbooks.
- **Hooks** = deterministic lifecycle checks that always run.
- **Quality Gates** = pass / partial / fail / blocker checks.
- **Readiness Score** = the user-facing 0–100 score (NOT "Siftmark Score" — use Readiness Score
  everywhere; if a short caption is needed, "powered by Exival").
- **Readiness Report** = final verdict, blockers, objections, fixes.
- **Traces** = how Exival reached the verdict.
- **Evals** = tests that evaluate Exival itself.

Do NOT use the strings "Siftmark Score" or "Executive Sifters" anywhere — they are deprecated.

## Stack
TypeScript for engine modules. Markdown for docs/agents/skills. Lightweight placeholder logic —
do NOT implement real LLM calls. No UI. Serious open-source infrastructure tone, not buzzwordy.
No empty files: every file gets meaningful placeholder content (interfaces, comments, TODOs,
example structures). Scan for stray non-ASCII characters before finishing.

## Create the FULL folder tree (top-level)
```
exival/
  README.md  AGENTS.md  LICENSE  CHANGELOG.md  CONTRIBUTING.md  SECURITY.md  ROADMAP.md
  docs/
  engine/
  agents/            (folders only this prompt; filled in prompt 2)
  subagents/         (folder only; prompt 2)
  skills/            (folder only; prompt 3)
  hooks/             (folder only; prompt 3)
  evals/             (folder only; prompt 3)
  examples/          (folder only; prompt 3)
  adapters/          (folder only; prompt 3)
  apps/web-demo/  apps/cli-demo/   (README stubs)
```

## WRITE CONTENT NOW — root files
- **README.md** — what Exival is; how it differs from a skill library; relation to Siftmark;
  the problem (fast creation, weak validation); artifacts it reviews; the review flow; how
  agents/subagents/skills/hooks/gates fit as plugins in the harness; CLI usage examples (below);
  MVP scope; roadmap.
- **AGENTS.md** — index of all agents/subagents and the rule: "Agents have a lens. Subagents do
  narrow tasks. Skills define procedures. Hooks enforce checks."
- **LICENSE** (MIT), **CHANGELOG.md** (Keep a Changelog, v0.1.0), **CONTRIBUTING.md**,
  **SECURITY.md**, **ROADMAP.md** (MVP → real LLM orchestration → tracing → eval loop → Siftmark UI).

## WRITE CONTENT NOW — docs/
- **architecture.md** — Exival as engine; Validation Harness; Work Context Graph; Review
  Orchestrator; Capability Registry; Quality Gates; Traces; Evals loop; why agents/skills are
  plugins. Include the layered diagram (intake → context graph → review plan → harness →
  orchestrator → gates → chief synthesizer → observability/evals).
- **glossary.md** — define every canonical term above.
- **review-flow.md** — end-to-end: user creates review → role → upload/describe artifact →
  audience + decision → classify → build Work Context Graph → propose review plan → user
  confirms/edits → run harness → Sifters/subagents/skills/hooks/gates → Readiness Score →
  Readiness Report → fix in Canvas → record trace → update eval dataset. Include example
  review-plan copy: "I detected this as a vibe-coded prototype for pilot rollout. I recommend
  CTO Sifter, Security Sifter, AI Chief Sifter, AI Validation Sifter, and CFO Sifter, plus
  prototype-review, agent-skill-review, evidence-check, evals-review, and the
  production-readiness / tool-permission / security gates. Approve, remove, or add reviewers."
- **user-flow.md**, **scoring-model.md** (10 dimensions below), **quality-gates.md**,
  **evals-and-traces.md**, **capability-registry.md**, **capability-manifest.md**,
  **creating-agents.md**, **creating-subagents.md**, **creating-skills.md**,
  **creating-hooks.md**, **creating-custom-agents.md**, **creating-custom-subagents.md**,
  **creating-custom-skills.md**, **creating-custom-hooks.md** (Draft → Validate → Test →
  Human Review → Activate; cannot activate without metadata, owner, artifact types, triggers,
  permissions, tools, output schema, examples, anti-examples, ≥3 eval cases, quality-reviewer
  check, no-slop check, human approval), **examples.md**.

## WRITE CONTENT NOW — engine/ (TypeScript placeholders with real interfaces)
```
engine/README.md
intake/ artifact-classifier.ts  metadata-extractor.ts
  parsers/ document-parser.ts slide-parser.ts code-parser.ts prototype-parser.ts
           agent-parser.ts skill-parser.ts experiment-parser.ts model-parser.ts eval-report-parser.ts
context/ work-context-graph.ts claim-extractor.ts assumption-extractor.ts evidence-map.ts
         metric-map.ts risk-map.ts decision-ask-extractor.ts audience-map.ts dependency-map.ts
orchestrator/ review-plan-generator.ts reviewer-router.ts skill-router.ts subagent-router.ts
              gate-router.ts run-controller.ts conflict-resolver.ts user-confirmation.ts chief-synthesizer.ts
harness/ session-state.ts permissions.ts tool-policy.ts context-scope.ts stop-conditions.ts
         run-manifest.ts human-review-policy.ts
registry/ agent-registry.ts subagent-registry.ts skill-registry.ts hook-registry.ts gate-registry.ts
          capability-manifest-schema.ts validate-capability.ts match-capabilities.ts activation-gate.ts
gates/ evidence-gate.ts roi-gate.ts security-gate.ts production-readiness-gate.ts eval-coverage-gate.ts
       decision-clarity-gate.ts executive-narrative-gate.ts ownership-gate.ts rollout-gate.ts
       data-quality-gate.ts ml-validation-gate.ts ab-test-validity-gate.ts tool-permission-gate.ts
       agent-safety-gate.ts skill-quality-gate.ts human-review-gate.ts
scoring/ readiness-score.ts severity-model.ts score-calibration.ts score-explanation.ts
reporting/ readiness-report-schema.ts blocker-schema.ts canvas-annotation-schema.ts
           executive-questions-schema.ts recommendation-schema.ts fix-checklist-schema.ts
traces/ trace-writer.ts span-schema.ts trace-view-model.ts trace-summary.ts
```

**Engine file requirements:**
- Each **gate** file: gate purpose comment, input interface, output interface with
  `status: 'pass' | 'partial' | 'fail' | 'blocker'`, placeholder evaluator, a recommended-fix example.
- Each **registry** file: TS interfaces + placeholder logic for list/match/validate/activate.
  `capability-manifest-schema.ts` defines the manifest (name, owner, version, artifactTypes,
  triggers, permissions, allowedTools, outputSchema, examples, antiExamples, evalCases).
- **scoring/readiness-score.ts**: 10 dimensions — executive clarity, business impact, evidence
  quality, ROI/economics, risk handling, execution realism, technical reviewability, production
  readiness, eval coverage, decision ask. Each dimension: score 0–100, status
  strong/needs_work/blocker, explanation, evidence, recommendedFix. Output a 0–100 Readiness
  Score with per-dimension drivers (point deltas).
- **reporting/**: schemas for readiness report (artifactType, audience, decision, selectedSifters,
  selectedSkills, selectedGates, readinessScore, verdict, blockers, executiveQuestions,
  recommendedFixes, traceId, humanReviewRequired), blockers, canvas annotations, exec questions,
  recommendations, fix checklist.
- **traces/**: span schema with spans for intake, context graph, review plan, each sifter, each
  subagent, each skill, each gate, synthesis, score, report, human review.

## CLI spec (put in README + docs)
```
exival review ./examples/prd-review/weak-prd.md --artifact prd \
  --destination leadership-review --audience ceo,cpo,cfo --decision prioritize
```
Output: selected sifters, selected skills, selected gates, Readiness Score, verdict, blockers,
likely objections, recommended fixes, trace id.

## Final response
Summarize what was created, confirm the canonical terminology (Readiness Score, Sifters),
list which files to review first, and state that prompt 2 (agents) is next. Print the repo tree.
