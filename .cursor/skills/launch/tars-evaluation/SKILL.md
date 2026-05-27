---
name: tars-evaluation
description: |
  Assess feature performance post-launch using the TARS framework (Target, Adoption, Retention, Satisfaction).
  TRIGGERS: Use after a feature launch to evaluate success, when deciding whether to iterate or kill a feature, or for periodic feature health reviews.
topic: launch
subtopic: evaluation
output: Post-launch scorecard with TARS analysis, feature classification, and iteration decision
kb-source: PM-Knowledge-Base/05-Launch-Iteration/tars-evaluation.md
---

# TARS Feature Evaluation

> **One-liner**: Evaluate any shipped feature through four lenses — who it's for (Target), whether they found it (Adoption), whether they came back (Retention), and whether they liked it (Satisfaction).

---

## When to Use

- 2-8 weeks after a feature launch to assess performance
- Deciding whether to invest more, redesign, or deprecate a feature
- Quarterly feature portfolio review
- Stakeholders asking "did this feature work?"

---

## Required Inputs

- Feature description and original success criteria
- Analytics access (adoption events, retention data, satisfaction signals)
- Baseline metrics (pre-launch state)
- Time window for evaluation
- Qualitative inputs (user feedback, support tickets, NPS verbatims)

---

## The Framework

### T — Target Population
- Who was this built for? Define the target segment.
- What's the total addressable population within your user base?
- Segmentation: new vs existing, platform, geography, user tier

### A — Adoption
- **Adoption event**: The first meaningful action (not just "saw it")
- **Adoption rate**: Adopted users / Target population
- **Adoption curve**: Is it growing, flat, or declining week-over-week?
- **Key insight**: Adoption ≠ quality. High adoption of a bad feature is worse than low adoption of a good one.
- **Segment analysis**: Which segments adopt fastest? Slowest? Why?

### R — Retention
- **Core action**: The repeated action that signals ongoing value
- **Retention curve**: D1, D7, D30 retention of the core action
- **Natural frequency**: How often should users naturally use this? (Daily? Weekly? Monthly?)
- **Cohort analysis**: Are newer cohorts retaining better or worse?
- **Benchmark**: Compare to similar features or industry standards

### S — Satisfaction
- **In-product signals**: Completion rate, error rate, time-on-task, rage clicks
- **Survey data**: CES (Customer Effort Score), micro-surveys, NPS deltas
- **Qualitative**: Support tickets mentioning the feature, user quotes, social feedback
- **Segment satisfaction**: Are power users satisfied but casuals confused?

### Feature Classification

Based on TARS results, classify the feature:

| Classification | Pattern | Action |
|---------------|---------|--------|
| **Core Value Driver** | High adoption + retention + satisfaction | Invest more, extend |
| **Niche Feature** | Low adoption, high retention + satisfaction | Improve discoverability |
| **Hidden Detractor** | High adoption, low retention or satisfaction | Fix or remove urgently |

### Iteration Decision

| Decision | When | Next Step |
|----------|------|-----------|
| **Optimize** | Metrics are close to target; specific levers identified | Run targeted experiments |
| **Redesign** | Concept is right but execution is failing | Go back to design phase |
| **Roll Back** | Feature is actively hurting experience | Remove and communicate |
| **Move On** | Feature met its goals or isn't worth more investment | Document learnings, shift resources |

---

## Output Template

### TARS Evaluation: [Feature Name]

**Evaluation Period**: [Start] → [End] ([X weeks] post-launch)

| Dimension | Metric | Target | Actual | Status |
|-----------|--------|--------|--------|--------|
| **Target** | Population size | [N] | [N] | — |
| **Adoption** | Adoption rate | [X%] | [Y%] | 🟢/🟡/🔴 |
| **Retention** | D7 core action retention | [X%] | [Y%] | 🟢/🟡/🔴 |
| **Retention** | D30 core action retention | [X%] | [Y%] | 🟢/🟡/🔴 |
| **Satisfaction** | CES / completion rate | [X] | [Y] | 🟢/🟡/🔴 |

**Feature Classification**: Core Value Driver / Niche Feature / Hidden Detractor

**Diagnosis**: [What's working, what's not, and why]

**Interventions**:

| Challenge | Intervention | Expected Impact | Effort |
|-----------|-------------|-----------------|--------|
| [Challenge] | [Action] | [Impact] | [S/M/L] |

**Decision**: Optimize / Redesign / Roll Back / Move On
**Rationale**: [Why this decision based on the evidence]

---

## Visual Output

Always produce a TARS scorecard table and feature classification verdict.

---

## Output Conventions

- Mark assumptions with ▲
- Mark risks with ⚠
- End with: Open Questions + Next 2 Actions
- Include confidence level (High / Medium / Low)
