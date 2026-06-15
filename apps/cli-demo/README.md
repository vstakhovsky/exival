# CLI Demo

Command-line interface for Exival reviews.

## Examples

### PRD Leadership Review

```bash
exival review prd-leadership \
  --artifact ./docs/prd-customer-support-ai.md \
  --sifters ceo,cfo,cpo \
  --output ./reviews/prd-leadership-review.json
```

**Output:** Leadership-focused review with business impact, ROI, customer value.

### Prototype Pilot Rollout

```bash
exival review prototype-pilot \
  --artifact ./prototypes/checkout-agent.md \
  --sifters cto,cfo,security,ai-chief,ai-validation \
  --output ./reviews/prototype-pilot-review.json
```

**Output:** Technical + financial + security review for pilot decision.

### ML Model Production Release

```bash
exival review ml-production \
  --artifact ./models/fraud-detection-model.md \
  --sifters cto,data,ml-ds-chief,cfo \
  --output ./reviews/ml-production-review.json
```

**Output:** Technical + data + ML validation + financial review for production go/no-go.

## CLI Commands

- `exival review` - Run full review with specified Sifters
- `exival check` - Quick check (evidence, security, ROI)
- `exival score` - Calculate Readiness Score only
- `exival trace` - View execution trace
- `exival eval` - Run self-evals

## Installation

```bash
npm install -g @exival/cli
exival --help
```

## Architecture

- `src/` - CLI implementation
- `commands/` - Command handlers
- `output/` - Formatters (JSON, Markdown, HTML)
