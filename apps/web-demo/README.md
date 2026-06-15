# Web Demo

Web interface for Exival reviews (connects to Siftmark UI).

## Status

**Placeholder** - Will connect to Siftmark UI when available.

## Planned Features

- Upload artifacts for review
- Select Sifters and run reviews
- View Readiness Score with dimension breakdown
- Explore blockers and recommended fixes
- Compare weak vs strong examples
- Run evals and view quality metrics

## Architecture

- `frontend/` - React/Next.js frontend
- `api/` - Review API endpoints
- `ui/` - Siftmark UI integration

## Development

```bash
npm run dev    # Start dev server
npm run build  # Build for production
npm run start  # Start production server
```
