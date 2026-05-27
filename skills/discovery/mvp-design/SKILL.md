---
name: discovery-mvp-design
description: |
  Scope and plan a Minimum Viable Product from a validated opportunity. Produces problem statement, value proposition, pain-promise map, prototype plan, and launch criteria.

  TRIGGERS: Use when scoping an MVP, defining what to build first, planning a prototype, or deciding launch criteria for a new product/feature.
topic: discovery
subtopic: validation
output: MVP scope document, pain-promise map, prototype plan, launch criteria, metrics plan
kb-source: PM-Knowledge-Base/02-Discovery-Validation/mvp-design.md
---

# MVP Design

> **One-liner**: Scope the smallest product that validates or kills your riskiest assumption — using pain-promise mapping, prototype ladder progression, and explicit kill criteria.

---

## When to Use

- Opportunity is validated (strategic fit + user value + business value confirmed)
- Moving from "should we build this?" to "what's the smallest version?"
- Team is over-scoping the first version
- Need to define success/failure criteria before building
- Planning prototype fidelity progression

---

## Required Inputs

- **Validated problem**: Research evidence that the problem is real and worth solving
- **Target persona**: Who the MVP is for (from [[persona-jtbd]])
- **Feature candidates**: Brainstormed solutions (from [[constrained-divergence]] or similar)
- **Technical constraints**: Platform, stack, integration limits
- **Timeline**: Available time for the MVP cycle
- **Team capacity**: Engineering, design, QA availability

---

## The Framework

### Step 1: Problem Statement

```
[Target users] experience [problem] when [situation].
This causes [consequence].
We believe [solution direction] will [measurable outcome].
```

### Step 2: Value Proposition

```
Our product helps [target users]
solve [specific problem]
by [solution approach],
unlike [current alternatives]
which [limitation of alternatives].
```

### Step 3: Pain-Promise Map

| User Pain | Product Promise | Must-Have? | Evidence |
|-----------|----------------|------------|----------|
| [What hurts] | [What we fix] | Yes/No | [Research backing] |

Rules:
- Must-have = user has no adequate workaround
- Nice-to-have = workaround exists and is tolerable
- No evidence = flag with ▲

### Step 4: Prototype Ladder

| Level | Fidelity | Duration | Test With | Kill If |
|-------|----------|----------|-----------|---------|
| 1. Sketch | Paper/whiteboard | Days 1–3 | 3–5 users | Can't articulate what product does |
| 2. Low-fi | Clickable wireframes | Days 4–7 | 5–8 users | >50% stuck on critical path |
| 3. Mid-fi | Interactive prototype | Days 8–14 | 8–12 users | <30% would switch from current |
| 4. Functional | Working MVP | Days 15–30 | Real users | D7 retention below category threshold |

### Step 5: Metrics & Launch Criteria

Define only metrics that change your next decision:
- Activation rate, task completion, D1/D7 return rate, time to value

Launch when:
- Core use case is functional
- Critical bugs fixed
- Measurement in place
- Kill criteria defined
- Success criteria defined

---

## Output Template

```markdown
# MVP Design Document

## Problem Statement
[Target users] experience [problem] when [situation].
This causes [consequence].
We believe [solution direction] will [measurable outcome].

## Value Proposition
Our product helps [target users] solve [specific problem] by [solution approach],
unlike [current alternatives] which [limitation].

## Pain-Promise Map

| Pain | Promise | Must-Have? | Evidence |
|------|---------|------------|----------|
| [Pain 1] | [Promise 1] | Yes | [Evidence] |
| [Pain 2] | [Promise 2] | No | ▲ Assumed |

## MVP Scope

### Must-Have (Core)
- [Feature 1]: [Why it's essential]
- [Feature 2]: [Why it's essential]

### Should-Have (If capacity allows)
- [Feature 3]: [Value add]

### Won't-Have (Explicitly excluded)
- [Feature 4]: [Why excluded; future consideration]

## Critical Path (User Flow)
1. Entry point → 2. Core action → 3. Value moment → 4. Next step

## Prototype Plan

| Phase | Fidelity | Timeline | Test Goal | Kill Criteria |
|-------|----------|----------|-----------|---------------|
| 1 | Sketch | [Dates] | Concept validation | [Threshold] |
| 2 | Low-fi | [Dates] | Flow validation | [Threshold] |
| 3 | Mid-fi | [Dates] | Desirability | [Threshold] |
| 4 | Functional | [Dates] | Retention | [Threshold] |

## Metrics

| Metric | What It Measures | Target |
|--------|-----------------|--------|
| Activation rate | Core value experienced | [X%] |
| Task completion | Core job doable | [X%] |
| D7 return | Users come back | [X%] |
| Time to value | Speed to first benefit | [< X min] |

## Launch Criteria
- [ ] Core use case functional
- [ ] Critical bugs fixed
- [ ] Measurement in place
- [ ] Kill criteria defined
- [ ] Success criteria defined

## Decision Framework

| Signal | Decision | Next Step |
|--------|----------|-----------|
| Activation + retention meet targets | Continue | Expand scope |
| Activation works, retention fails | Pivot | Change solution, keep problem |
| Neither works | Kill | Archive learnings |

---

## ▲ Assumptions
- [Assumption 1]
- [Assumption 2]

## Next Actions
1. [Action with owner]
2. [Action with owner]

## Open Questions
- [Question]

## Risks
- ⚠ [Risk]: [Mitigation]
```

---

## Output Conventions

- User flow must be ≤7 steps (if more, it's not minimal)
- Every must-have needs evidence backing; flag assumptions with ▲
- Kill criteria must be defined *before* building (prevents sunk cost bias)
- Mark vanity metrics explicitly and exclude them
- End with: **Next Actions** + **Open Questions** + **Risks**

---

## Related Frameworks

- [[skills/strategy/gist-framework/SKILL|GIST Framework]] — Step-project layer above MVP scoping
- [[persona-jtbd]] — Defines who the MVP serves
- [[opportunity-validation]] — Validates the opportunity before MVP scoping
- [[constrained-divergence]] — Generates solution candidates for the MVP
- [[experiment-design]] — Designs tests for MVP hypotheses
