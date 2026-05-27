---
title: MVP Design & Validation
tags: [discovery, validation, mvp, prototyping, lean, uxcel]
sources: [UXCEL Product Management Course - Discovery & Validation]
last_updated: 2026-03-31
aliases: ["an MVP is the smallest product that validates or kills your riskiest assumption"]
---

# MVP Design & Validation

An MVP is not a half-built product. It's the smallest thing you can build to validate or kill your riskiest assumption. The goal is learning, not shipping.

## Problem Statement

Every MVP starts with a clear problem statement:

**Format:**
```
[Target users] experience [problem] when [situation].
This causes [consequence].
We believe [solution direction] will [measurable outcome].
```

The problem statement constrains the MVP. If the problem isn't clear, the MVP will be bloated.

---

## Value Proposition

Before scoping the MVP, articulate the value proposition:

```
Our product helps [target users]
solve [specific problem]
by [solution approach],
unlike [current alternatives]
which [limitation of alternatives].
```

### Value Proposition Tests

- **Desirability**: Do users want this? (Interview and survey evidence)
- **Feasibility**: Can we build this? (Technical assessment)
- **Viability**: Does this make business sense? (Unit economics check)

---

## MVP Scoping

### Pain–Promise Map

Map user pains to product promises to determine what *must* be in the MVP:

| User Pain | Product Promise | Must-Have? | Evidence |
|-----------|----------------|------------|----------|
| [What hurts] | [What we promise to fix] | Yes/No | [Research backing] |

**Rules:**
- Must-haves are pains where the user has *no adequate workaround*
- Nice-to-haves are pains where a workaround exists and is tolerable
- If a promise isn't backed by evidence, it's a guess — flag with ▲

### Scope Categories

| Category | Definition | MVP Inclusion |
|----------|-----------|---------------|
| **Must-have** | Core job can't be done without this | Always include |
| **Should-have** | Significantly improves the experience | Include if low effort |
| **Could-have** | Nice but not critical | Exclude from MVP |
| **Won't-have** | Explicitly out of scope | Document as future |

### User Flow

Define the critical path — the minimum set of screens/steps for the core use case:

1. Entry point (how the user arrives)
2. Core action (the thing the product does)
3. Value moment (when the user gets the benefit)
4. Next step (what keeps them engaged or converts)

If the flow has more than 5–7 steps, it's not minimal.

---

## Prototype Ladder

Progress through fidelity levels, testing at each stage:

### Level 1: Paper/Sketch (Days 1–3)
- Rough sketches of key screens
- Test with 3–5 users for concept validation
- **Question to answer**: "Does this concept make sense?"
- **Kill if**: Users can't articulate what the product does

### Level 2: Low-Fi Digital (Days 4–7)
- Clickable wireframes (Figma, Balsamiq)
- Test with 5–8 users for flow validation
- **Question to answer**: "Can users complete the core task?"
- **Kill if**: >50% of users get stuck on the critical path

### Level 3: Mid-Fi Interactive (Days 8–14)
- Interactive prototype with real copy and basic interactions
- Test with 8–12 users for usability + desirability
- **Question to answer**: "Would users choose this over their current solution?"
- **Kill if**: <30% of users say they'd switch

### Level 4: Functional MVP (Days 15–30)
- Working software with core functionality only
- Deploy to real users (alpha or beta cohort)
- **Question to answer**: "Do users retain after first use?"
- **Kill if**: D7 retention below threshold for your category

---

## Metrics for MVP

### What to Measure

Only measure what helps you decide whether to continue, pivot, or kill.

| Metric | What It Tells You | Actionable? |
|--------|-------------------|-------------|
| Activation rate | Did users experience the core value? | Yes |
| Task completion | Can users do the core job? | Yes |
| Return rate (D1, D7) | Did they come back? | Yes |
| Time to value | How long to first benefit? | Yes |
| NPS/satisfaction | How do they feel about it? | Somewhat |
| Total signups | How big is demand? | Only with context |

### Vanity Metrics to Avoid

- Total downloads (without activation context)
- Page views (without conversion context)
- "Users" (without defining active)
- Social shares (without retention context)

> [!warning]
> If a metric doesn't change your next decision, don't measure it.

---

## Launch Criteria

An MVP is ready to launch when:

- [ ] Core use case is functional (users can complete the primary job)
- [ ] Critical bugs are fixed (nothing breaks the core flow)
- [ ] Measurement is in place (activation, retention, task completion tracked)
- [ ] Feedback channel exists (users can report issues)
- [ ] Kill criteria are defined (what would make you stop)
- [ ] Success criteria are defined (what would make you continue)

---

## MVP Decision Framework

After MVP launch, you have three options:

| Signal | Decision | Next Step |
|--------|----------|-----------|
| Activation + retention meet thresholds | **Continue** | Expand scope, add should-haves |
| Activation works but retention fails | **Pivot** | Change the solution approach, keep the problem |
| Neither activation nor retention works | **Kill** | Archive learnings, move to next opportunity |

---

## Key Takeaways

1. An MVP tests assumptions, not features
2. Pain–Promise Map prevents scope creep
3. Progress through the prototype ladder — don't jump to code
4. Measure only what changes your next decision
5. Define kill criteria *before* you launch (prevents sunk cost bias)
6. The goal is speed to learning, not speed to shipping

---

## Cross-References

- [[opportunity-validation]] — Validates the opportunity before MVP scoping
- [[personas-jtbd]] — Defines who the MVP is for and what job it serves
- [[customer-conversations]] — Gathers evidence for the pain–promise map
- [[competitive-analysis]] — Identifies what alternatives the MVP competes against

## Related

→ [[knowledge/graph/product-craft/_moc-product-craft|Product Craft]]
