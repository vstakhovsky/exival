# Roadmap

This document outlines the planned development roadmap for Exival.

## Vision

Exival aims to be the standard validation and orchestration layer for AI-driven development, ensuring that artifacts are thoroughly reviewed and validated before deployment.

## MVP (Current)

**Status**: In Progress

The MVP focuses on establishing the core infrastructure:

- ✅ Repository structure and documentation
- ✅ Core orchestrator with agent/subagent/skill/gate selection
- ✅ 16 quality gates covering common failure modes
- ✅ 10-dimensional scoring model for Readiness Score
- ✅ Work Context Graph for structured artifact understanding
- ✅ Plugin architecture for extensibility
- ✅ Trace recording framework
- ⏳ TypeScript engine with placeholder logic
- ⏳ CLI interface
- ⏳ Initial set of Sifters (reviewer agents)
- ⏳ Basic evals framework

**Target Completion**: Q2 2026

## Phase 1: Real LLM Integration

**Planned**: Q3 2026

Replace placeholder logic with real LLM integration:

- Integrate with Claude API for agent execution
- Implement streaming for long-running reviews
- Add cost tracking and rate limiting
- Implement retry logic and error handling
- Add support for multiple LLM providers (optional)
- Optimize token usage through caching

**Deliverables**:
- Working end-to-end reviews with real LLM calls
- Cost-per-review metrics
- Provider abstraction layer

## Phase 2: Interactive Canvas

**Planned**: Q4 2026

Build an interactive editing experience for fixing issues:

- Web-based Canvas UI
- In-line editing of artifacts
- Real-time re-scoring as changes are made
- Suggested fixes with one-click application
- Version history for artifact revisions
- Collaborative review mode

**Deliverables**:
- Functional Canvas web application
- Integration with Siftmark workspace
- Real-time scoring feedback

## Phase 3: Trace Viewer & Analysis

**Planned**: Q1 2027

Build observability tools for understanding review decisions:

- Interactive trace viewer
- Span-by-span breakdown of review execution
- Filtering and searching traces
- Aggregated analytics across reviews
- Pattern detection (common failures, bottlenecks)
- Export functionality for audit trails

**Deliverables**:
- Trace viewer UI
- Analytics dashboard
- Export capabilities (PDF, JSON)

## Phase 4: Evals Framework

**Planned**: Q2 2027

Implement a comprehensive evals framework for continuous improvement:

- Eval case management
- Automated test execution
- A/B testing for capability changes
- Regression detection
- Leaderboard for capability performance
- Integration with trace data for learning

**Deliverables**:
- Eval CLI and API
- Eval result dashboard
- Regression testing pipeline
- Capability performance metrics

## Phase 5: Siftmark Web UI

**Planned**: Q3 2027

Build the complete Siftmark web application:

- User authentication and workspace management
- Review creation and configuration
- Artifact upload and management
- Review execution monitoring
- Results visualization
- Team collaboration features
- Integration with existing tools (GitHub, Jira, etc.)

**Deliverables**:
- Production-ready Siftmark web app
- User onboarding flow
- Admin dashboard

## Phase 6: Advanced Features

**Planned**: Q4 2027+

Enhance capabilities with advanced features:

- Multi-language support
- Custom model fine-tuning
- Advanced analytics and insights
- API for third-party integrations
- Plugin marketplace
- Enterprise features (SSO, audit logs, etc.)

## Future Considerations

### Potential Enhancements

- **Local execution**: Support for running Exival locally without external LLM calls
- **Hybrid mode**: Mix local and cloud-based models for cost optimization
- **Specialized Sifters**: Domain-specific reviewers for medical, legal, financial, etc.
- **Compliance packs**: Pre-configured gate sets for regulatory compliance (SOC2, HIPAA, GDPR)
- **Team templates**: Shareable review configurations for teams

### Technical Debt & Maintenance

- Performance optimization for large artifacts
- Improved caching strategies
- Better error messages and debugging tools
- Documentation improvements
- Community contribution guidelines

## Dependencies

Some phases depend on external factors:

| Phase | Dependencies |
|-------|--------------|
| Phase 1 | LLM API stability and pricing |
| Phase 2 | Completion of Phase 1 |
| Phase 3 | Completion of Phase 1, trace data accumulation |
| Phase 4 | Completion of Phase 1, sufficient eval cases |
| Phase 5 | Completion of Phases 1-4 |
| Phase 6 | Completion of Phase 5, market feedback |

## Getting Involved

Interested in contributing to a specific phase? Please:

1. Check the [CONTRIBUTING.md](CONTRIBUTING.md) guide
2. Open an issue to discuss your interest
3. Join discussions in relevant issues

## Timeline Notes

- Timelines are estimates and may change based on resources and priorities
- Some phases may run in parallel
- Community contributions may accelerate development
- Feedback from MVP users may reshape priorities

---

**Last Updated**: 2026-06-15
