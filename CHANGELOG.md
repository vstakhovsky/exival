# Changelog

All notable changes to Exival will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- Initial repository structure and documentation
- Core validation harness and orchestration layer
- 16 quality gates (evidence, ROI, security, production-readiness, eval-coverage, decision-clarity, executive-narrative, ownership, rollout, data-quality, ml-validation, ab-test-validity, tool-permission, agent-safety, skill-quality, human-review)
- 10-dimensional scoring model for Readiness Score
- Work Context Graph for structured artifact understanding
- Plugin architecture for agents, subagents, skills, hooks, and gates
- Capability Registry for managing and validating extensions
- Trace recording for audit and learning
- Placeholder TypeScript engine with full type definitions

## [0.1.0] - 2026-06-15

### Added
- Initial MVP release
- Review orchestrator with agent/subagent/skill/gate selection
- Intake module with artifact classification and metadata extraction
- Context module with Work Context Graph
- Quality gates framework
- Scoring module with Readiness Score calculation
- Reporting module with readiness report schema
- Traces module with span recording
- Documentation for architecture, glossary, review flow, user flow, scoring model, quality gates, evals, capability registry
- CLI interface specification
- AGENTS.md with agent/subagent/skill/hook index

### Changed
- N/A

### Deprecated
- N/A

### Removed
- N/A

### Fixed
- N/A

### Security
- N/A
