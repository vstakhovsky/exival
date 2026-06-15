# Adapters

This directory contains **adapters** for integrating Exival with external systems.

## Purpose

Adapters enable Exival to work with:
- External LLM providers (Claude, GPT, etc.)
- Version control systems (GitHub, GitLab)
- Project management tools (Jira, Linear)
- Documentation systems (Confluence, Notion)
- Communication platforms (Slack, Teams)

## Status

**Placeholder for Prompt 3**: This directory will be populated with adapters in the third prompt.

## Planned Adapters

### LLM Providers
- `claude-adapter`: Integration with Anthropic's Claude API
- `openai-adapter`: Integration with OpenAI's GPT API
- `local-adapter`: Integration with local models (Ollama, etc.)

### VCS Integration
- `github-adapter`: GitHub integration (PR reviews, issue tracking)
- `gitlab-adapter`: GitLab integration

### Communication
- `slack-adapter`: Slack integration for notifications
- `teams-adapter`: Microsoft Teams integration

### Documentation
- `confluence-adapter`: Confluence integration
- `notion-adapter`: Notion integration

## Creating Custom Adapters

Adapters should:
1. Implement a common interface
2. Handle authentication and rate limiting
3. Provide error handling and retry logic
4. Include comprehensive tests
5. Document API usage

## Architecture

```
Exival Engine
        │
        ▼
  Adapter Interface
        │
    ┌───┴───┬───────────┬──────────┐
    ▼       ▼           ▼          ▼
Claude  OpenAI   GitHub   Slack
```
