# Exival — Build Prompt 3 of 3: Skills + Hooks + Evals + Adapters + Examples

Final prompt for the **Exival** repository (after prompt 1 = skeleton/engine, prompt 2 = agents).
This fills `skills/`, `hooks/`, `evals/`, `adapters/`, `examples/`. Same canonical terminology:
**Readiness Score** (not "Siftmark Score"), **Sifters** (not "Executive Sifters"). No empty files.
Scan for stray non-ASCII chars before finishing.

## skills/ — write ALL 20, each at the SAME depth (do not do the first few fully and stub the rest)
Each skill is a folder: `SKILL.md` + `examples/` + `evals/` + `references/` (put at least one
real sample file in examples/ and evals/, not empty dirs).

Each **SKILL.md** uses Agent Skills style with YAML frontmatter and these sections:
name · description · version · owner · artifact types · activation triggers · required inputs ·
when to use · when not to use · workflow steps · output schema · quality gates · examples ·
anti-examples · eval cases (≥3) · changelog.

Skills are review playbooks tied to a concrete outcome — specific and testable, never vague.
Build these 20:
executive-review, prd-review, rfc-review, adr-review, roadmap-review, prototype-review,
vibe-prototype-review, agent-review, agent-skill-review, mcp-tool-review, pm-os-workflow-review,
ai-validation, evals-review, evidence-check, roi-review, rollout-risk-review,
ml-ds-workflow-review, ab-test-review, security-review, executive-narrative-review.

Each skill must map to quality gates from the engine (e.g. roi-review → roi-gate; evidence-check →
evidence-gate; ai-validation/evals-review → eval-coverage-gate; security-review → security-gate;
prototype-review → production-readiness-gate + tool-permission-gate). Skill commands follow the
app's canonical names: `/roi-review`, `/evidence-check`, `/exec-clarity`, `/risk-review`,
`/meeting-prep`, `/executive-objections`, plus the artifact-specific ones above.

## hooks/ — deterministic lifecycle checks (TypeScript). Each: purpose comment, input interface,
output interface, placeholder function, TODO notes, example failure condition.
```
pre-run/      validate-input-schema.ts  detect-artifact-type.ts  check-required-context.ts
              check-user-role.ts  check-review-destination.ts
pre-plan/     build-work-context-graph.ts  require-decision-ask.ts  suggest-review-plan.ts
pre-sifter/   enforce-read-only-mode.ts  restrict-tools.ts  load-skill-context.ts  validate-permissions.ts
pre-synthesis/ require-evidence-for-claims.ts  detect-contradictions.ts  check-gate-results.ts
               require-blocker-severity.ts
pre-final-report/ validate-readiness-score.ts  require-blockers-explanation.ts  require-next-actions.ts
                  require-trace-link.ts  require-human-review-if-high-risk.ts
post-run/     write-trace.ts  update-eval-dataset.ts  capture-human-feedback.ts  update-score-calibration.ts
```
(Note: the score-validation hook is `validate-readiness-score.ts` — Readiness Score, not Siftmark Score.)

## evals/ — Exival evaluates itself
```
evals/README.md
datasets/ golden-artifacts/ weak-artifacts/ strong-artifacts/ hallucinated-reviews/
          missed-blockers/ false-positive-blockers/ bad-score-calibration/ weak-agent-configs/
          weak-skills/ weak-vibe-prototypes/ weak-ml-ds-artifacts/
scorers/  evidence-scorer.ts  usefulness-scorer.ts  hallucination-scorer.ts  blocker-quality-scorer.ts
          score-calibration-scorer.ts  executive-relevance-scorer.ts  no-slop-scorer.ts  trace-quality-scorer.ts
regression/ run-evals.ts  eval-config.yaml
```
Put at least one sample artifact in a couple of dataset folders. Scorer files: TS interfaces +
comments. Evals must cover: missed blockers, hallucinated blockers, weak-evidence detection, bad
score calibration, generic feedback, weak executive relevance, weak agent configs, weak skills,
weak vibe prototypes, weak ML/DS artifacts.

## adapters/ — portability (core skills stay in /skills; adapters are host-specific shims)
```
claude-code/ README.md  .claude-plugin/  commands/  skills/  hooks/
codex/       README.md  AGENTS.md  skills/
gemini/      README.md  GEMINI.md  skills/
cursor/      README.md  rules/  skills/
```
Each adapter README explains how Exival skills/agents are exposed in that host, and how a user
adds a single skill standalone (e.g. add `/roi-review` to Claude Code or Cowork) to review their
own document — matching the Siftmark app's "Add to Claude Code" affordance.

## examples/ — paired weak/strong artifacts + expected reports
```
prd-review/        weak-prd.md  strong-prd.md  expected-report.json
prototype-review/  checkout-agent-prototype.md  expected-report.json
agent-review/      weak-agent-config.md  strong-agent-config.md  expected-report.json
skill-review/      weak-skill.md  strong-skill.md  expected-report.json
ai-feature-review/ weak-ai-feature.md  expected-report.json
ml-ds-review/      fraud-model-review.md  ab-test-plan.md  expected-report.json
board-memo-review/ weak-board-memo.md  expected-report.json
```
Each `expected-report.json` uses the reporting schema from prompt 1 (Readiness Score + drivers,
verdict, blockers, executive questions, recommended fixes, trace id).

## apps/ (stubs only)
`apps/cli-demo/README.md` documents the CLI examples (PRD leadership review; prototype pilot
rollout with cto,cfo,security,ai-chief,ai-validation; ML model production release with
cto,data,ml-ds-chief,cfo). `apps/web-demo/README.md` notes it will connect to the Siftmark UI later.

## Quality bar
No vague skills, no generic reviewer prompts, no buzzwords without substance. Every skill is
specific, testable, gate-linked. Keep all 20 skills at consistent depth.

## Final response
Summarize the full repository now that all 3 prompts are done:
1. what was created across all three prompts,
2. how Exival differs from a skills library,
3. how the orchestrator selects agents/subagents/skills/hooks/gates,
4. which files to review first,
5. the next implementation step (wire real LLM orchestration + tracing + eval loop, then Siftmark UI),
6. which parts are placeholders needing real integration later.
Print the final repository tree.
