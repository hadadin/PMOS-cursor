---
name: business-value-analysis
description: |
  Measure and analyze post-launch business impact using structured measurement approaches (A/B, Matched Market, Pre-Post).
  TRIGGERS: Use when measuring ROI of a shipped feature, when leadership asks "what was the business impact?", or when choosing a measurement methodology.
topic: launch
subtopic: evaluation
output: Impact measurement report with metrics hierarchy, measurement approach, early signals, and decision criteria
kb-source: PM-Knowledge-Base/05-Launch-Iteration/business-value-analysis.md
---

# Business Value Analysis

> **One-liner**: Measure what a feature actually did for the business — choose the right measurement approach, define the metrics hierarchy, and set decision thresholds.

---

## When to Use

- After launching a feature to quantify its business impact
- When choosing between A/B test, matched market, or pre-post analysis
- Building the measurement plan before launch (ideally)
- Leadership needs a "was it worth it?" answer

---

## Required Inputs

- Feature details and launch date
- Audience size and segmentation
- Available analytics platform
- Historical baselines for comparison
- Measurement approach constraints (can you run A/B? Is there a holdout?)
- Stakeholder definition of success

---

## The Framework

### Metrics Hierarchy

**Topline Metrics** (Business outcomes)
- Revenue impact, retention rate change, NPS delta
- These move slowly — may take weeks/months to see

**Input Metrics** (Feature-specific usage)
- Adoption rate, frequency of use, core action volume
- These move faster — early indicators of topline movement

**Granular Metrics** (Diagnostics)
- Session duration, error rates, conversion step falloff
- Use to diagnose why input metrics are or aren't moving

### Measurement Approach Selection

| Approach | When to Use | Pros | Cons |
|----------|------------|------|------|
| **A/B Testing** | Can randomize users; sufficient sample size | Gold standard for causality | Needs sample size; takes time |
| **Matched Market** | Can't randomize; have comparable cohorts | Works when A/B isn't possible | Confounders harder to control |
| **Pre-Post Analysis** | No control group available; historical baseline exists | Simple; always possible | Can't isolate feature effect from other changes |

Choose based on: Can you randomize? How big is your audience? What external factors exist?

### Early Signal Identification

| Window | What to Watch | Decision |
|--------|--------------|----------|
| Week 1-2 | Adoption rate, core action completion, errors | Is it working at all? |
| Week 2-4 | Early retention, first cohort comparison | Are people coming back? |
| Week 4-8 | Statistical confidence milestones, topline movement | Is the effect real? |
| Canary | Guardrail regressions, support spikes | Should we course-correct? |

### Decision Criteria

| Outcome | Signal | Action |
|---------|--------|--------|
| Clear success | Primary metric > threshold, guardrails hold | Scale, invest more |
| Partial success | Some metrics positive, some flat | Optimize specific levers |
| Ambiguous | Metrics within noise range | Extend measurement, increase sample |
| Clear failure | Primary metric negative or guardrails broken | Roll back or redesign |

---

## Output Template

### Business Value Analysis: [Feature Name]

**Measurement Approach**: A/B Testing / Matched Market / Pre-Post
**Rationale**: [Why this approach for this feature]

**Metrics Hierarchy**:

| Level | Metric | Baseline | Target | Actual | Status |
|-------|--------|----------|--------|--------|--------|
| Topline | [Revenue/Retention/NPS] | [Value] | [Value] | [Value] | 🟢/🟡/🔴 |
| Input | [Adoption/Frequency] | [Value] | [Value] | [Value] | 🟢/🟡/🔴 |
| Granular | [Session/Error/Conversion] | [Value] | [Value] | [Value] | 🟢/🟡/🔴 |

**Early Signals Timeline**:

| Window | Signal | Observed | Interpretation |
|--------|--------|----------|---------------|
| Week 1-2 | [Metric] | [Value] | [What it means] |
| Week 2-4 | [Metric] | [Value] | [What it means] |
| Week 4-8 | [Metric] | [Value] | [What it means] |

**Confidence Level**: [Statistical confidence achieved]

**Decision**: Scale / Optimize / Extend measurement / Roll back
**Rationale**: [Evidence-based justification]

**Impact Summary**: [One sentence: "Feature X drove Y% improvement in Z, generating $N in estimated annual value"]

---

## Visual Output

Always produce a metrics hierarchy table and early signals timeline.

---

## Output Conventions

- Mark assumptions with ▲
- Mark risks with ⚠
- End with: Open Questions + Next 2 Actions
- Include confidence level (High / Medium / Low)
