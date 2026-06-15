# Codex Adapter

Exival skills and agents for Codex (Anthropic's CLI).

## Installation

```bash
codex plugin marketplace add /path/to/exival/adapters/codex
codex
```

Or copy `AGENTS.md` to your project root.

## Available Skills

All 20 Exival skills available as Codex skills:
- `@roi-review` - Review ROI model
- `@evidence-check` - Check evidence quality
- `@security-review` - Review security risks
- `@agent-review` - Review AI agent config
- `@executive-review` - Leadership lens review

## Usage

```bash
codex
> @roi-review my-business-case.md
> @security-review my-api-spec.ts
```

## Architecture

- `AGENTS.md` - Agents file (symlink to core agents)
- `skills/` - Skill definitions symlinked to core skills
