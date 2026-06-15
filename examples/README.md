# Examples

This directory contains example artifacts and reviews for Exival.

## Purpose

Examples demonstrate:
- How to use Exival
- Expected input/output formats
- Common review scenarios
- Best practices

## Status

**Placeholder for Prompt 3**: This directory will be populated with examples in the third prompt.

## Planned Examples

### Example Artifacts
- `prd-review/weak-prd.md`: Example PRD with common issues
- `prd-review/strong-prd.md`: Example strong PRD
- `agent-specs/customer-support-bot.md`: Example agent specification
- `ml-experiments/llm-retrieval.md`: Example ML experiment report
- `security-designs/api-security.md`: Example security design
- `rollout-plans/phased-rollout.md`: Example rollout plan

### Example Reviews
- `review-examples/basic-prd-review.json`: Example review results
- `review-examples/agent-spec-review.json`: Example agent specification review
- `review-examples/failure-modes.json`: Example of review with blockers

### Example Traces
- `traces/successful-review.json`: Example trace of successful review
- `traces/review-with-blockers.json`: Example trace with blockers

## Using Examples

```bash
# Review an example artifact
exival review ./examples/prd-review/weak-prd.md \
  --artifact prd \
  --destination leadership-review
```

## See Also

- [docs/examples.md](../docs/examples.md) for detailed usage examples
