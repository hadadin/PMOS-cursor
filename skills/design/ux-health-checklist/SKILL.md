---
name: ux-health-checklist
description: |
  Generate a 5 Elements of UX diagnostic checklist (2-3 questions per layer) to catch logic leaks before design/engineering reviews.
  TRIGGERS: Before a Three Amigos meeting, design review, sprint planning, engineering handoff, or when a feature has gaps you can't pinpoint.
topic: design
subtopic: review
output: Shareable checklist with 2-3 critical questions per UX layer (Strategy, Scope, Structure, Skeleton/Surface)
kb-source: PM-Knowledge-Base/03-Design/design-approval.md
---

# UX Health Checklist — Diagnostic Review

> **One-liner**: Surface 2-3 critical questions per UX layer to catch "logic leaks" before a design or engineering review.

---
## When to Use
- Before a **Three Amigos** (PM + Design + Engineering) meeting
- Before a design review or sprint review
- When a feature has gaps but you can't pinpoint where
- Pre-flight check before writing a PRD or spec
- Engineering handoff preparation

---
## Required Inputs
- **Feature/product context:** 1-2 sentences describing what's being reviewed
- **Review type:** Design review, engineering handoff, sprint planning, or stakeholder review

---
## The Checklist Framework

| Layer | Diagnostic Focus |
|-------|-----------------|
| **Strategy** | User value vs. business viability — are we solving the right problem? |
| **Scope** | MVP boundaries and technical feasibility — do we know what's in/out? |
| **Structure** | Logical flow and edge case navigation — does the flow hold up? |
| **Skeleton/Surface** | Usability, accessibility, visual hierarchy — is it clear to use? |

---
## How to Use

1. Fill in your feature context
2. Generate 2-3 questions per layer
3. Share directly in Slack or paste into meeting agenda
4. Any question the team can't answer confidently = a gap
5. Treat unanswered questions as follow-up actions, not blockers — note, assign owner, timebox

---
## Output Template

```markdown
# UX Health Checklist: [Feature Name]

## Strategy Questions
- [ ] [Question about user value vs. business viability]
- [ ] [Question about whether we're solving the right problem]
- [ ] [Question about success criteria clarity]

## Scope Questions
- [ ] [Question about MVP boundaries]
- [ ] [Question about technical feasibility]
- [ ] [Question about what's explicitly out of scope]

## Structure Questions
- [ ] [Question about logical flow]
- [ ] [Question about edge cases]
- [ ] [Question about error states]

## Skeleton/Surface Questions
- [ ] [Question about usability and cognitive load]
- [ ] [Question about accessibility]
- [ ] [Question about visual hierarchy and CTAs]

## Open Items
| Question | Owner | Due |
|----------|-------|-----|
| [Unanswered question] | [Name] | [Date] |
```

---
## Output Conventions
- Format as a shareable checklist (Slack-ready)
- Each question should be answerable with evidence, not opinion
- Unanswered questions become action items with owners

---
## Cross-References
- [[ux-five-elements]] — the full 5 Elements framework (this is the quick version)
- [[design-approval]] — formal design gate process
- [[pre-mortem]] — complementary risk-finding technique
