# Cursor Adapter

Exival skills and agents for Cursor AI IDE.

## Installation

Copy rules file to Cursor:

```bash
cp /path/to/exival/adapters/cursor/rules/.cursorrules ~/Library/Application\ Support/Cursor/User/
```

Or copy to your project:

```bash
cp /path/to/exival/adapters/cursor/rules/.cursorrules .cursor/
```

## Available Skills

Cursor uses rules-based approach. Skills are triggered by:
- "Review ROI" → Triggers ROI review
- "Check evidence" → Triggers evidence check
- "Security review" → Triggers security review
- "Agent review" → Triggers agent review

## Usage

In Cursor, open a file and ask:

```
Review this PRD's ROI model
Check the evidence in this proposal
Review this agent config for security
```

## Architecture

- `rules/.cursorrules` - Cursor rules file (symlink to core agents)
- `skills/` - Skill definitions symlinked to core skills
