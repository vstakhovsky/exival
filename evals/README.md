# Exival Evals

Self-evaluation framework for Exival review quality.

## Structure

- `datasets/` - Sample artifacts for eval testing
- `scorers/` - TypeScript scoring functions
- `regression/` - Regression test suite

## Running Evals

```bash
npm run eval                    # Run full eval suite
npm run eval:dataset golden     # Run golden artifacts only
npm run eval:regression         # Run regression tests
```
