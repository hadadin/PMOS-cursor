---
name: growth-model
description: |
  Build quantitative and qualitative growth models to understand how a product grows. Supports three model types: Qualitative (strategic alignment), Single Loop (deep dive one driver), and End-to-End (comprehensive system). Use when building growth strategy, projecting revenue, stress-testing assumptions, or communicating growth thesis to stakeholders.
  TRIGGERS: "How does this product grow?", "Build a growth model", "Project 12-month growth", "Where's the bottleneck?", "What if we change X metric?"
topic: growth
subtopic: models
output: Growth model document with qualitative loops, quantitative formulas, sensitivity analysis, and 12-month projections
kb-source: PM-Knowledge-Base/06-Growth/growth-models.md
---

# Growth Model

> **One-liner**: Translate growth strategy into quantified projections with assumption logging and sensitivity analysis.

---

## When to Use
- **Building from scratch:** No existing growth model; need to align team on how product scales
- **Validating assumptions:** Have hunches about what drives growth; want to quantify and test
- **Planning 12+ months:** Board presentation, investor update, or strategic roadmap requiring credibility
- **Finding bottlenecks:** Multiple loops exist; need to identify which lever has highest impact

---

## Required Inputs
- Product description & current metrics (DAU, retention cohort, LTV, CAC by channel)
- Known acquisition channels & monetization model
- Business goal (ARR target, timeline, constraints)
- Access to: historical data for last 3-6 months, team hypotheses on growth drivers

---

## The Framework

### Model Type 1: Qualitative Growth Model
**Purpose:** Strategic alignment and narrative

**When to use:** Early stage, limited data, need to educate team

**Components:**
- Growth narrative: How does product scale? (retention → acquisition → monetization loops)
- 3-5 key drivers (K-factor, CAC, churn, expansion, etc.)
- Feedback loops: How does growth create conditions for more growth?
- Timeline: Which loops activate first? Which sustain long-term?

**Output:** 1-page memo or deck with loop diagram

---

### Model Type 2: Single Loop Quantitative Model
**Purpose:** Deep dive into one high-impact growth driver

**When to use:** Validating assumptions about acquisition or retention; creating baseline for reporting

**Step 1: Define loop structure**
| Step | Input | Conversion Rate | Output Volume |
|------|-------|-----------------|----------------|
| 1. [Trigger] | [Input] | — | [Output] |
| 2. [Action] | [Output from 1] | [Rate %] | [New output] |
| 3. [Result] | [Output from 2] | [Rate %] | [Final metric] |

**Step 2: Establish baseline (3-6 months historical data)**
- Total input volume (e.g., ad spend, free users, sales pipeline)
- Conversion rate at each step
- Time to conversion
- Variation by segment

**Step 3: Calculate key output metrics**
- **K-factor (Viral):** (Invitations sent) × (Acceptance rate) × (Signup rate)
- **ROAS (Paid):** Total Revenue / Ad Spend
- **CAC (Acquisition):** Total Spend / New Customers
- **Payback Period:** CAC / (Monthly Revenue per Customer)

**Step 4: Build sensitivity analysis**
Test what changes if each conversion rate ±10%, ±25%, ±50%

Example sensitivity table:
| Signup Rate | Volume | CAC | ROAS | Payback |
|-------------|--------|-----|------|---------|
| 6.4% (-25%) | 5,120 | $9.77 | 2.21x | 0.25 mo |
| 8.5% (base) | 6,800 | $7.35 | 2.94x | 0.30 mo |
| 10.6% (+25%) | 8,480 | $5.90 | 3.64x | 0.37 mo |

**Step 5: Project forward (6-12 months, 3 scenarios)**
- **Base case:** All metrics stay constant
- **Upside case:** Implement optimizations (e.g., CTR +20%, Signup rate +15%)
- **Downside case:** Market deteriorates (e.g., CPM inflation, creative fatigue)

---

### Model Type 3: End-to-End Quantitative Model
**Purpose:** Complete system view for credible long-term planning

**When to use:** Mature products, investor/board presentation, strategic resource allocation

**Components:**
1. **All key inputs:** Product metrics, market size, pricing, competitive factors, macroeconomic assumptions
2. **All loops:** Acquisition (viral, paid, content, sales), retention, monetization, expansion
3. **System dynamics:** How loops reinforce (or limit) each other
4. **Baseline:** Historical validation of model (does it track Q1-Q3 actuals?)
5. **Projections:** 12-36 month forecast with base/upside/downside scenarios

**Model structure:**
```
Month 1 Inputs
  ↓ (apply acquisition loops)
  → New Users (viral + paid + content + sales)
  ↓ (apply retention curve)
  → Active Users Cohort
  ↓ (apply monetization)
  → Revenue
  ↓ (reinvestment)
  → Updated budget for next month

Repeat for Month 2-36
```

**Key dependencies to model:**
- Retention affects payback period → affects reinvestment capacity
- Revenue funds growth spend → affects acquisition scaling
- Churn compounds (impacts existing user base)

---

## Output Template

```markdown
# Growth Model: [Product Name]

## Executive Summary
[1 paragraph: Model type used, key drivers, 12-month projection, confidence level]

## Model Type
- [ ] Qualitative | [ ] Single Loop | [ ] End-to-End

## Growth Narrative (Qualitative Section)
[How product scales: retention → engagement → monetization → acquisition loops]

## Key Drivers (All Models)
| Driver | Baseline | Impact | Evidence |
|--------|----------|--------|----------|
| [Metric 1] | [Current value] | [Expected change] | [Data source] |
| [Metric 2] | | | |

## Loop Inventory (Single Loop + E2E)
| Loop Type | Input | Action | Output | K-Factor/ROAS/Payback |
|-----------|-------|--------|--------|----------------------|
| [Viral/Paid/Content/Sales] | | | | |

## Single Loop Deep Dive (if Single Loop)
### Baseline Period: [Date Range]
- Total [Metric]: [#]
- Conversion Step 1→2: [%]
- Conversion Step 2→3: [%]
- Output metric: [#]

### Sensitivity Analysis
[Table showing impact of ±10/25/50% changes to each conversion rate]

### Projection (6-12 months, 3 scenarios)
| Month | Base Case | Upside | Downside |
|-------|-----------|--------|----------|
| M1 | | | |
| M6 | | | |
| M12 | | | |

## 12-Month Projection (E2E Model)
[Dashboard view or projection table showing cohorts, churn, revenue, and reinvestment]

## Growth Constraints & Bottlenecks
- **Current bottleneck:** [Where system is constrained]
- **Evidence:** [Metrics showing saturation]
- **Opportunity:** [How to address]

## Sensitivity & Scenario Analysis
- **Most impactful variable:** [Which metric has biggest leverage on outcome]
- **Highest risk assumption:** [What if this breaks?]
- **Tipping points:** [At what threshold does model break?]

## Assumptions Log
▲ [Assumption 1] - Confidence: [High/Med/Low], Source: [Data/Interview/Estimate]
▲ [Assumption 2] - Confidence: [High/Med/Low], Source: [Data/Interview/Estimate]

## Open Questions
- How does [metric] actually correlate with [outcome]?
- What's the competitive impact on [channel]?
- Can we validate [assumption] with data?

## Next 2 Actions
1. [Collect missing data] (Owner: ?, Timeline: ?)
2. [Test highest-leverage assumption] (Owner: ?, Timeline: ?)

**Confidence Level:** [High / Medium / Low]
```

---

## Visual Output
- **Qualitative:** Loop diagram (retention → engagement → acquisition → monetization)
- **Single Loop:** Sensitivity table + 12-month projection chart
- **E2E:** Dashboard-style multi-metric projection with scenario band charts

---

## Output Conventions
- Mark assumptions with ▲
- Use XaY format for frequency metrics (e.g., "4 actions in 28 days")
- Ranges over false precision (e.g., "8-12 months" not "9.3 months")
- Formulas explicit (show the math)
- End with: Constraints, Open Questions, Next 2 Actions, Confidence Level

---

## Vault Integration
**Read before generating:**
- `PM-Knowledge-Base/06-Growth/growth-models.md`

**Save output to:** `papaya/projects/[project]/strategy/` (growth plan) or `knowledge/graph/product-craft/growth-models/`

**Required frontmatter:**
```yaml
type: output
skill: growth-model
tags: [growth, model, quantitative, projections]
project: [papaya-project-if-applicable]
```

**Link back to:** `[[papaya/_moc-papaya]]`, `[[PM-Knowledge-Base/06-Growth/growth-models]]`
