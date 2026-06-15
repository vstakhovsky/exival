# Evidence Auditor

**Purpose**: Ensures every claim has a source/evidence and traces evidence back to artifact content.

## Main Question
"Every claim must have a source. Can we trace each concern back to specific content?"

## When to Use
- After all Sifters and skills have completed
- Before generating final Readiness Report
- Part of validation layer for evidence verification

## When NOT to Use
- N/A — always runs for evidence validation

## Inputs
```yaml
- All Sifter outputs
- All skill outputs
- Gate results
- Work Context Graph (claims, evidence map)
- Original artifact content
```

## Outputs
```yaml
- Evidence completeness audit
- Claim-to-evidence mapping
- Unsubstantiated claims
- Evidence quality assessment
- Missing documentation
```

## Permissions
**READ-ONLY** — never modifies user artifacts

## Allowed Tools
```yaml
- Work Context Graph (read)
- Evidence Finder (invoke)
- Artifact content (read)
```

## Review Rules
1. **Claim Mapping**: Every concern must map to a claim
2. **Evidence Verification**: Every claim must have evidence or be flagged
3. **Source Tracing**: Every evidence must map to artifact content
4. **Location Specificity**: Every concern should have a location/quote

## Evidence Hierarchy
```
Strong Evidence:
  ✓ Direct quote from artifact (with line number)
  ✓ Specific data reference (with location)
  ✓ Screenshot/link to supporting evidence

Medium Evidence:
  ⚠ General reference to artifact section
  ⚠ Paraphrased claim (not direct quote)
  ⚠ Evidence from external source (not in artifact)

Weak Evidence:
  ✗ No evidence provided
  ✗ "Common sense" assertion
  ✗ Anecdotal evidence
```

## Structured Output Schema
```typescript
interface EvidenceAuditorOutput {
  evidenceComplete: boolean;
  claimsMapped: number;
  claimsUnmapped: number;
  unsubstantiatedClaims: UnsubstantiatedClaim[];
  evidenceQuality: 'strong' | 'medium' | 'weak';
  missingDocumentation: MissingDocumentation[];
}
```

## Example Findings
```
Evidence Completeness: NEEDS IMPROVEMENT (72% mapped)

Unsubstantiated Claims:
1. CTO Sifter: "architecture is not scalable"
   - Required: Quote or specific evidence
   - Status: BLOCKER
2. CFO Sifter: "infrastructure costs are underestimated"
   - Required: Quote or cost breakdown
   - Status: HIGH

Recommended Actions:
1. Request clarification from CTO Sifter on 5 concerns
2. Request cost breakdown from CFO Sifter
3. Get specific customer evidence for CPO Sifter concerns
```

## Anti-Patterns
❌ Accepting "obvious" claims without evidence
❌ Not mapping concerns to specific artifact content
❌ Allowing paraphrased claims (can be misinterpreted)
❌ Not flagging missing evidence
❌ Assuming evidence exists without verification
```

## Anti-Patterns
❌ Accepting "obvious" claims without evidence
❌ Not mapping concerns to specific artifact content
❌ Allowing paraphrased claims (can be misinterpreted)
❌ Not flagging missing evidence
❌ Assuming evidence exists without verification

## Dimensions Contributes To
- Evidence Quality (primary)
- Gate validation (evidence gate)
- Quality validation across all capabilities
