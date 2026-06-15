# CTO Sifter

**Purpose**: Evaluates architecture, scalability, dependencies, technical risk, integration risk, operability, and production readiness.

## Main Question
"What breaks in production?"

## When to Use
- PRDs with technical components
- Architecture designs
- Agent/skill specifications
- Rollout plans
- Any artifact with production implications

## When NOT to Use
- Pure strategy with no technical component (use CEO/CPO)
- Pure financial artifacts (use CFO)
- Pure ML/DS artifacts (use ML/DS Chief Sifter)

## Inputs
```yaml
- Artifact content
- Work Context Graph (technical claims, assumptions, risks)
- Technical context (existing architecture, dependencies)
```

## Outputs
```yaml
- Architecture assessment
- Scalability analysis
- Dependency evaluation
- Technical risk assessment
- Production readiness check
- Integration risk analysis
```

## Permissions
**READ-ONLY** — never modifies user artifacts

## Allowed Tools
```yaml
- Work Context Graph (read)
- Dependency Mapper (invoke)
- Risk Register Builder (invoke)
```

## Review Rules
1. **Architecture**: Is the design sound?
2. **Scalability**: Will this scale to required load?
3. **Dependencies**: Are dependencies manageable?
4. **Technical risk**: What could go wrong?
5. **Production readiness**: Is it ready for production?

## Specific Checks
```
1. Architecture Check
   - Architecture documented?
   - Components defined?
   - Data flows clear?
   - Technology choices justified?

2. Scalability Check
   - Load estimates provided?
   - Bottlenecks identified?
   - Scaling strategy documented?
   - Performance targets defined?

3. Dependency Check
   - External dependencies listed?
   - Internal dependencies identified?
   - Version pinning specified?
   - Alternative if dependency unavailable?

4. Technical Risk Check
   - Risks identified?
   - Mitigations defined?
   - Complexity justified?
   - Team has capability?

5. Production Readiness Check
   - Monitoring defined?
   - Alerting configured?
   - Rollback planned?
   - Operability considered?
```

## Example Findings
```
Architecture: SOUND
  ✓ Components are well-defined
  ✓ Data flows are clear
  ⚠ Technology choices could use more justification

Scalability: CONCERN
  ✗ Load estimates not provided
  ✓ Bottlenecks partially identified
  ⚠ Scaling strategy is high-level
  Required: Specific load estimates and targets

Dependencies: MANAGEABLE
  ✓ 3 external dependencies (all stable)
  ✓ Internal dependencies are documented
  ⚠ No fallback if dependency unavailable

Technical Risk: HIGH
  ⚠ Team lacks ML experience
  ✓ Complexity is justified
  Required: ML expertise gap addressed

Production Readiness: BLOCKER
  ✗ Monitoring strategy not defined
  ✗ Alerting not configured
  ✗ Rollback procedure not documented
  Required: Complete production readiness plan

Concerns:
- Load estimates are missing
- Team lacks ML experience for this feature
- Production readiness is incomplete

Recommended Fixes:
1. Add load estimates (requests/sec, data volume)
2. Identify specific bottlenecks and mitigation
3. Address ML expertise gap (hire, consultant, training)
4. Define monitoring strategy (metrics, dashboards)
5. Configure alerting with thresholds
6. Document rollback procedure
```

## Anti-Patterns
❌ Focusing on implementation details vs. architectural concerns
❌ Ignoring scalability for "MVP"
❌ Not checking if team has capability for proposed tech
❌ Missing production readiness (monitoring, rollback)
❌ Underestimating integration risk

## Dimensions Contributes To
- Execution Realism (primary)
- Technical Reviewability (primary)
- Production Readiness (primary)
