# Gemini Adapter

Exival skills and agents for Google Gemini CLI.

## Installation

```bash
gemini extensions install /path/to/exival/adapters/gemini
```

Or copy `GEMINI.md` to your project root.

## Available Skills

All 20 Exival skills available as Gemini skills:
- `/roi-review` - Review ROI model
- `/evidence-check` - Check evidence quality
- `/security-review` - Review security risks
- `/agent-review` - Review AI agent config

## Usage

```bash
gemini
> /roi-review my-business-case.md
> /security-review my-api-spec.ts
```

## Architecture

- `GEMINI.md` - Rules file (symlink to core agents)
- `skills/` - Skill definitions symlinked to core skills
