# Claude Code Adapter

Exival skills and agents for Claude Code (claude.ai/code).

## Installation

Add to Claude Code workspace:

```bash
cd /path/to/your/workspace
cp -r /path/to/exival/adapters/claude-code/.claude-plugin .claude/
```

## Available Commands

- `/roi-review` - Review ROI model
- `/evidence-check` - Check evidence quality
- `/security-review` - Review security risks
- `/agent-review` - Review AI agent config
- `/executive-review` - Leadership lens review

## Adding Single Skills

To add a single skill to your Claude Code workspace:

```bash
cp /path/to/exival/skills/roi-review/SKILL.md .claude/skills/
```

## Architecture

- `.claude-plugin/` - Plugin manifest and hooks
- `skills/` - Skill definitions symlinked to core skills
- `hooks/` - Lifecycle hooks for review orchestration

## Usage

Review a PRD:

```
Please review this PRD using /prd-review
[Attach PRD file]
```

Review an agent config:

```
Please review this agent config using /agent-review
[Attach agent config file]
```
