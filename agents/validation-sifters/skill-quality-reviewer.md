# Skill Quality Reviewer

**Purpose**: Reviews skills to determine if they're useful or noise/prompt-spaghetti.

## Main Question
"Is this skill well-designed and useful, or is it prompt-spaghetti?"

## When to Use
- After skill execution
- Part of validation layer for quality control
- When reviewing skills for activation

## When NOT to Use
- N/A — always runs for skill quality control

## Inputs
```yaml
- Skill definition
- Skill execution output
- Work Context Graph
- Original artifact content
```

## Outputs
```yaml
- Skill quality assessment
- Usefulness evaluation
- Complexity analysis
- Maintainability assessment
- Recommendation (approve/improve/reject)
```

## Permissions
**READ-ONLY** — never modifies user artifacts

## Allowed Tools
```yaml
- Work Context Graph (read)
- Skill Quality Checker (invoke)
```

## Review Rules
1. **Purpose**: Does the skill have a clear purpose?
2. **Procedures**: Are procedures well-defined?
3. **Complexity**: Is the skill overcomplicated?
4. **Reuse**: Is the skill reusable?
5. **Quality**: Is the skill well-structured?

## Structured Output Schema
```typescript
interface SkillQualityReviewerOutput {
  skillName: string;
  qualityScore: number; // 0-100
  purposeClarity: 'clear' | 'vague' | 'missing';
  procedureQuality: 'well-defined' | 'vague' | 'chaotic';
  complexity: 'appropriate' | 'overcomplicated' | 'under-engineered';
  reusability: 'reusable' | 'context-specific' | 'one-off';
  recommendation: 'approve' | 'improve' | 'reject';
  issues: SkillIssue[];
  recommendedImprovements: string[];
}
```

## Example Findings
```
evidence-check: APPROVED (85/100)
  ✓ Purpose is clear (verify claims have evidence)
  ✓ Procedures are well-defined (extract → map → validate)
  ✓ Complexity is appropriate (focused on evidence validation)
  ✓ Reusable across artifact types

prototype-review: IMPROVE (65/100)
  ⚠ Purpose is vague ("review prototype")
  ⚠ Procedures are generic ("check quality")
  ✗ Complexity is too high (tries to cover everything)
  Required: Focus on specific prototype concerns
```

## Anti-Patterns
❌ Approving "do-everything" skills
❌ Letting skills be vague about purpose
❌ Ignoring complexity (bigger ≠ better)
❌ Not checking reusability
❌ Approving prompt-spaghetti as skills

## Dimensions Contributes To
- Skill Quality Gate validation
- Capability Registry quality checks
