---
name: growth-unit-economics
description: |
  Calculate and assess unit economics: CAC, LTV, LTV:CAC ratio, payback period, and revenue metrics. Includes sensitivity analysis to identify highest-leverage optimization targets.

  TRIGGERS: Use when calculating unit economics, assessing financial viability, running sensitivity analysis on growth metrics, or evaluating channel economics.
topic: growth
subtopic: monetization
output: Unit economics report with CAC, LTV, LTV:CAC, payback, sensitivity analysis
kb-source: PM-Knowledge-Base/06-Growth/business-models-economics.md
---

# Unit Economics Calculation

> **One-liner**: Calculate CAC, LTV, LTV:CAC ratio, and payback period by channel — then run sensitivity analysis to find your highest-leverage optimization target.

---

## When to Use

- Evaluating financial viability of a product or feature
- Assessing channel economics (which channels are sustainable)
- Preparing financial sections of business cases
- Identifying which variable to optimize for maximum impact
- Board/investor preparation requiring unit economics

---

## Required Inputs

- **Revenue data**: ARPU, ARPPU, MRR/ARR (or estimates)
- **Acquisition costs**: By channel if possible (marketing spend, sales costs)
- **Retention/churn data**: Monthly churn rate or retention curves
- **Pricing model**: How users pay (subscription, transaction fee, etc.)
- **Cost structure**: COGS, gross margin

---

## The Framework

### Step 1: Calculate CAC

```
CAC = Total Acquisition Spend / New Customers Acquired
```
Calculate by channel — blended CAC hides channel-specific problems.

### Step 2: Calculate LTV

```
LTV = ARPU × Gross Margin × (1 / Monthly Churn Rate)
```

### Step 3: Assess LTV:CAC Ratio

| Ratio | Interpretation |
|-------|---------------|
| < 1:1 | Losing money per customer |
| 1–2:1 | Marginal — growth depletes capital |
| **3:1** | **Healthy benchmark** |
| > 5:1 | May be under-investing in growth |

### Step 4: Calculate Payback Period

```
Payback = CAC / (Monthly ARPU × Gross Margin)
```

### Step 5: Sensitivity Analysis

Vary each variable ±10% and ±25% to find highest leverage.

---

## Output Template

```markdown
# Unit Economics Report: [Product/Channel]

## Core Metrics

| Metric | Value | Benchmark | Status |
|--------|-------|-----------|--------|
| CAC | $[X] | — | — |
| LTV | $[X] | — | — |
| LTV:CAC | [X]:1 | ≥ 3:1 | ✅/⚠/❌ |
| Payback Period | [X] months | < 12 months | ✅/⚠/❌ |
| Gross Margin | [X]% | — | — |
| ARPU | $[X]/mo | — | — |
| ARPPU | $[X]/mo | — | — |
| Monthly Churn | [X]% | — | — |

## CAC by Channel

| Channel | Spend | Customers | CAC | LTV:CAC |
|---------|-------|-----------|-----|---------|
| [Channel 1] | $[X] | [N] | $[X] | [X]:1 |
| [Channel 2] | $[X] | [N] | $[X] | [X]:1 |
| **Blended** | $[X] | [N] | $[X] | [X]:1 |

## Sensitivity Analysis

| Variable | -25% | -10% | Base | +10% | +25% | LTV:CAC Δ |
|----------|------|------|------|------|------|-----------|
| ARPU | $[X] | $[X] | $[X] | $[X] | $[X] | [Impact] |
| Churn Rate | [X]% | [X]% | [X]% | [X]% | [X]% | [Impact] |
| CAC | $[X] | $[X] | $[X] | $[X] | $[X] | [Impact] |
| Gross Margin | [X]% | [X]% | [X]% | [X]% | [X]% | [Impact] |

**Highest-leverage variable**: [Variable name] — a 10% improvement yields [X]% LTV:CAC improvement.

## Scenario Projections

| Scenario | ARPU | Churn | CAC | LTV:CAC | Payback |
|----------|------|-------|-----|---------|---------|
| Base | $[X] | [X]% | $[X] | [X]:1 | [X] mo |
| Upside | $[X] | [X]% | $[X] | [X]:1 | [X] mo |
| Downside | $[X] | [X]% | $[X] | [X]:1 | [X] mo |

---

## ▲ Assumptions
- [Assumption with source and confidence]

## Next Actions
1. [Action]

## Open Questions
- [Question]

## Risks
- ⚠ [Risk]: [Mitigation]
```

---

## Related Frameworks

- [[business-model]] — Business model context for unit economics
- [[growth-model]] — How unit economics feed growth projections
- [[four-fits]] — Model-Market fit depends on viable unit economics
- [[pricing-strategy]] — Pricing decisions directly affect ARPU and LTV
