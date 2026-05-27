---
name: dudd-milestones
description: |
  Plan value-first milestones using the DUDD framework (Discoverability, Usability, Utility, Dependencies).
  TRIGGERS: Use when defining delivery milestones, planning sprints, sequencing feature delivery, or creating a development timeline.
topic: execution
subtopic: planning
output: Milestone plan with DUDD value chain and exit criteria per milestone
kb-source: PM-Knowledge-Base/04-Development/milestone-planning.md
---

# DUDD Milestone Planning

> **One-liner**: Define delivery milestones through a value lens — each milestone must advance Discoverability, Usability, Utility, or resolve Dependencies.

---

## When to Use

- Starting a new feature build and need to sequence work into meaningful chunks
- Feature scope is large enough to require multiple delivery phases
- Stakeholders need visibility into incremental progress (not just "done" at the end)

---

## Required Inputs

- Feature scope and PRD/spec
- Hard deadlines or launch windows
- Known technical risks and dependencies
- Team capacity and environment constraints
- Environments (staging, prod, etc.)

---

## The Framework

### DUDD Value Chain — Apply to Each Milestone

**D — Discoverability**: Can users find the feature?
- Navigation paths, entry points, feature flags
- Internal/external communication about the feature
- Testing: can a new user discover this without guidance?

**U — Usability**: Is it easy to use?
- Physical friction: steps, taps, load times
- Cognitive friction: clarity, jargon, error states
- Testing: can users complete the core task without help?

**U — Utility**: Does it solve problems?
- Population coverage: which user segments benefit?
- Completeness: does it handle edge cases?
- Value realization: does the user get the promised benefit?

**D — Dependencies**: Are blockers resolved?
- Sequencing: what must ship before this milestone?
- Cross-team dependencies: APIs, data pipelines, legal approvals
- Handling: own it, negotiate, escalate, or remove

### Milestone Design Process

1. **List all scope items** from the PRD
2. **Group into milestones** — each milestone delivers visible, testable value
3. **Apply DUDD** to each milestone — score each dimension
4. **Define exit criteria** — what must be true to advance
5. **Add telemetry readiness** — can you measure success at each stage?
6. **Map dependencies** — which milestones are blocked by what?
7. **Add buffers** — especially before hard deadlines

---

## Output Template

### Milestone Plan: [Feature Name]

**Milestone 1: [Name] — Target: [Date]**

| DUDD Dimension | What's Delivered | Exit Criteria | Test Plan |
|---------------|-----------------|---------------|-----------|
| Discoverability | [How users find it] | [Criteria] | [How to test] |
| Usability | [UX state] | [Criteria] | [How to test] |
| Utility | [Value delivered] | [Criteria] | [How to test] |
| Dependencies | [What's unblocked] | [Criteria] | [Status] |

**Telemetry**: [Events/dashboards ready at this milestone]
**Risks**: [Top risks for this milestone]

[Repeat for each milestone]

### Dependency Map

| Dependency | Type | Owner | Status | Milestone Blocked |
|-----------|------|-------|--------|-------------------|
| [Dep] | Internal/External/3P | [Name] | Green/Yellow/Red | M[#] |

### Timeline with Buffers

| Milestone | Start | End | Buffer | Hard Deadline? |
|-----------|-------|-----|--------|---------------|
| M1 | [Date] | [Date] | [Days] | [Y/N] |

---

## Visual Output

Always produce a milestone timeline showing DUDD progression and a dependency map table.

---

## Output Conventions

- Mark assumptions with ▲
- Mark risks with ⚠
- End with: Open Questions + Next 2 Actions
- Include confidence level (High / Medium / Low)
