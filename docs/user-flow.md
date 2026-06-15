# User Flow

This document describes the user-facing flow for interacting with Exival through Siftmark.

## Overview

The user flow is designed to be simple and intuitive, while providing transparency and control over the review process. Users should always understand what's happening and why.

## User Personas

### Executive (CEO, CFO, CPO)
- Reviews strategic documents and proposals
- Needs clear, concise feedback
- Cares about business impact, ROI, and risk
- Has limited technical depth

### Technical Leader (CTO, VP Engineering)
- Reviews technical specifications and designs
- Needs detailed technical feedback
- Cares about feasibility, architecture, and execution
- Has deep technical knowledge

### Specialist (Security, AI Safety, ML)
- Reviews specialized artifacts
- Needs domain-specific feedback
- Cares about domain-specific concerns
- Has deep domain knowledge

### Individual Contributor (Engineer, PM)
- Creates artifacts and initiates reviews
- Needs clear guidance on what to improve
- Cares about meeting requirements and getting approval
- Has varying technical depth

## Flow by Persona

### Executive Flow

```
┌─────────────────────────────────────────────────────────┐
│ 1. Open Siftmark Dashboard                               │
└──────────────────────────┬──────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────┐
│ 2. Review Pending Approvals                             │
│    (See all items awaiting your review)                 │
└──────────────────────────┬──────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────┐
│ 3. Select an Item to Review                              │
└──────────────────────────┬──────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────┐
│ 4. View Summary                                          │
│    - Artifact type                                       │
│    - Requested decision                                 │
│    - Readiness Score                                     │
│    - High-level verdict                                  │
└──────────────────────────┬──────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────┐
│ 5. Dive Deeper (Optional)                                │
│    - Readiness Score breakdown                           │
│    - Key blockers and objections                          │
│    - Sifter feedback summaries                            │
└──────────────────────────┬──────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────┐
│ 6. Make Decision                                         │
│    - Approve                                             │
│    - Approve with conditions                             │
│    - Defer                                               │
│    - Reject                                              │
└──────────────────────────┬──────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────┐
│ 7. Provide Feedback (Optional)                           │
│    - Add comments                                        │
│    - Request changes                                    │
│    - Ask questions                                      │
└──────────────────────────┬──────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────┐
│ 8. Submit Decision                                       │
└─────────────────────────────────────────────────────────┘
```

### Technical Leader Flow

```
┌─────────────────────────────────────────────────────────┐
│ 1. Open Siftmark Dashboard                               │
└──────────────────────────┬──────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────┐
│ 2. Review Pending Approvals or Create New Review         │
└──────────────────────────┬──────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────┐
│ 3. If Approving:                                          │
│    - View technical details                              │
│    - Review Sifter feedback                              │
│    - Check gate results                                  │
│    - Examine trace (if needed)                           │
│    - Make decision                                       │
└──────────────────────────┬──────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────┐
│ 4. If Creating:                                          │
│    - Upload artifact                                     │
│    - Specify audience and decision                       │
│    - Review and edit plan                                │
│    - Submit for review                                   │
└──────────────────────────┬──────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────┐
│ 5. Monitor Results                                       │
│    - Watch progress                                      │
│    - Review results when ready                          │
│    - Open Canvas if fixes needed                         │
└─────────────────────────────────────────────────────────┘
```

### Individual Contributor Flow

```
┌─────────────────────────────────────────────────────────┐
│ 1. Create New Review                                     │
└──────────────────────────┬──────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────┐
│ 2. Upload Artifact                                       │
│    - Drag and drop file                                 │
│    - Or paste URL                                       │
│    - Or describe in natural language                    │
└──────────────────────────┬──────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────┐
│ 3. Specify Context                                      │
│    - Select role                                        │
│    - Select audience                                    │
│    - Select decision type                               │
└──────────────────────────┬──────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────┐
│ 4. Review Plan                                           │
│    - See proposed Sifters                               │
│    - See proposed skills                                │
│    - See proposed gates                                 │
│    - Add/remove reviewers as needed                     │
└──────────────────────────┬──────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────┐
│ 5. Submit for Review                                     │
└──────────────────────────┬──────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────┐
│ 6. Monitor Progress                                      │
│    - See which Sifters are running                      │
│    - See intermediate results                           │
│    - Wait for completion                                │
└──────────────────────────┬──────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────┐
│ 7. Review Results                                        │
│    - View Readiness Score                               │
│    - Read verdict                                       │
│    - See blockers and objections                        │
│    - Review recommended fixes                           │
└──────────────────────────┬──────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────┐
│ 8. Fix Issues (Optional)                                │
│    - Open Canvas                                        │
│    - Apply suggested fixes                             │
│    - Make custom edits                                  │
│    - Re-run review                                      │
└──────────────────────────┬──────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────┐
│ 9. Submit for Final Approval                            │
└─────────────────────────────────────────────────────────┘
```

## Key User Interactions

### Creating a Review

**Input**: Artifact file or description
**Output**: Review ID and estimated completion time

**User Steps**:
1. Click "New Review"
2. Upload file or enter description
3. Select role (auto-detected from profile if available)
4. Select audience (suggest based on artifact type)
5. Select decision (suggest based on artifact type)
6. Click "Next"

**System Response**:
- Artifact classification
- Proposed review plan
- Estimated time to completion

### Editing the Review Plan

**Input**: Proposed review plan
**Output**: Final review plan

**User Actions**:
- Remove Sifters (with reason)
- Add Sifters (with reason)
- Add custom instructions for Sifters
- Approve plan as-is

**System Response**:
- Updated plan
- Explanation of changes
- Final approval confirmation

### Viewing Results

**Input**: Completed review
**Output**: Readiness Report

**Display Elements**:
- Readiness Score (large, prominent)
- Verdict badge (approve/approve_with_conditions/reject)
- Quick summary (2-3 sentences)
- Blockers (if any)
- Key dimensions that affected the score

**Drill-Down Options**:
- View dimension breakdown
- Read Sifter feedback
- See gate results
- Examine trace

### Using Canvas

**Input**: Readiness Report with issues
**Output**: Revised artifact

**User Actions**:
- Open Canvas
- See issues highlighted in context
- Apply suggested fixes (one-click)
- Make custom edits
- See score update in real-time

**System Response**:
- Real-time score updates
- Explanation of what changed
- Option to re-run review

### Making a Decision

**Input**: Readiness Report
**Output**: Final decision and feedback

**User Actions**:
- Select decision type
- Add optional comments
- Request changes (optional)
- Submit decision

**System Response**:
- Decision recorded
- Notification to creator
- Update to review status

## Error Handling

### Classification Errors

If the system cannot classify the artifact with high confidence:

**System Response**:
- "I'm not sure what type of artifact this is. Please select from: PRD, Agent Spec, Experiment Report, etc."

**User Action**:
- Select artifact type manually
- Or provide more context

### Plan Generation Errors

If the system cannot generate a review plan:

**System Response**:
- "I couldn't generate a review plan. Please specify which Sifters you'd like to use."

**User Action**:
- Manually select Sifters
- Or provide more context about the review

### Execution Errors

If a Sifter or gate fails during execution:

**System Response**:
- "One of the Sifters encountered an error. Continue with remaining Sifters or retry?"

**User Action**:
- Continue without the failed Sifter
- Or retry the execution
- Or cancel the review

## Transparency Features

### Progress Tracking

Users can see:
- Which Sifters are currently running
- Which have completed
- Which are queued
- Estimated time remaining

### Intermediate Results

Users can see:
- Partial results as Sifters complete
- Running score updates
- Early warnings of blockers

### Trace Access

Users can access:
- Full trace of execution
- What each Sifter did
- How long each step took
- What tools were used

## Next Steps

- See [scoring-model.md](scoring-model.md) for how scores are calculated
- See [quality-gates.md](quality-gates.md) for gate specifications
- See [review-flow.md](review-flow.md) for the system flow

---

**User Flow**: Simple, transparent, and in control.
