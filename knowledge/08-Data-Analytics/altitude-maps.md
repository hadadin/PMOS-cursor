---
tags: [data-analytics, metrics, strategy-alignment, okr, scorecard]
sources: [Reforge Data for PMs]
aliases: ["altitude maps connect product work to organizational strategy through metric hierarchy"]
---

# Altitude Maps: Linking Work to Organizational Strategy

## Overview
Altitude maps create a visual and analytical hierarchy connecting your product work to supervisor goals and organizational strategy. They prevent misaligned metrics, ensure you're measuring at the right level of abstraction, and force clarity on how your solutions drive business value.

**Core Purpose**: Translate high-level company/supervisor metrics down through product metrics to specific feature solutions, ensuring every feature ladder back to organizational success.

## The Seven-Step Process

### Step 1: Identify the Altitudes
Create a visual map from your product area up to the company level.

**Three altitude levels:**
- **Altitude 1 (Highest)**: Company/Organization level (e.g., Revenue, Market Share, MAU)
- **Altitude 2 (Middle)**: Your supervisor's/team's domain (e.g., Engagement, Retention, Feature Adoption)
- **Altitude 3 (Your Work)**: Product metrics you directly influence (e.g., Feature A completion rate, Time-to-value)

**Map structure:**
```
Company Goal (Revenue)
  ↓
Supervisor Goal (Retention Rate)
  ↓
Your Metrics (Day-7 Retention, Feature Adoption)
  ↓
Feature Solutions (Feature A, Feature B)
```

### Step 2: Build Supervisor's Metric Scorecard
Define what success looks like at your supervisor's level. This is the *target* you're trying to influence.

**Include:**
- Metric name and definition
- Current baseline
- Target for next quarter/year
- Why this metric matters (connection to company goals)
- Frequency of measurement (weekly, monthly, quarterly)

**Example:**
| Metric | Definition | Baseline | Target | Cadence |
|--------|-----------|----------|--------|---------|
| Day-7 Retention | % of users active 7 days after first use | 42% | 48% | Weekly |
| Feature Adoption | % of users using Feature X within 30 days | 28% | 40% | Weekly |

### Step 3: Qualitative Description (Altitude 2 → 3)
Articulate *why* you care about the supervisor's metrics and what drives them.

**Define:**
- **Who are the audiences?** (new users, power users, specific segments)
- **What user value do they receive?** (time savings, better outcomes, social value)
- **What business value results?** (stickiness, revenue, word-of-mouth)

**Example:**
"New users who discover and adopt Feature X within their first week show 2.3x higher 7-day retention. This is because Feature X solves their core onboarding friction point and builds early habit formation. Business value: higher retention → longer lifetime value → increased revenue."

### Step 4: Create Altitude Scorecard (Your Metrics)
Define the product metrics you directly control that ladder to the supervisor's metrics.

**Include:**
- Metric name and definition
- Measurement method
- Current baseline
- Target impact on supervisor's metric
- Frequency of measurement

**Relationship to Supervisor Metrics:**
Each of your metrics should ladder directly to at least one supervisor metric.

**Example:**
| Your Metric | Definition | Baseline | Impact on Day-7 Retention | Cadence |
|-------------|-----------|----------|---------------------------|---------|
| Feature X Completion | % of new users who complete core task in Feature X | 32% | +0.8% retention per 5% increase | Weekly |
| Time-to-Value | Hours from signup to first meaningful outcome | 4.2 hrs | -0.3% retention per 1 hour | Weekly |

### Step 5: Map Solution Space
Identify the specific features, changes, or solutions you're considering to move your metrics.

**For each solution, document:**
- Feature/solution name
- Problem it solves
- Which altitude metric(s) it targets
- Rough effort estimate
- Expected user impact

**Example:**
| Solution | Problem Solved | Target Metric | Effort | Expected Impact |
|----------|---------------|---------------|--------|-----------------|
| Guided onboarding flow | Users don't discover Feature X | Feature X Completion | Medium | +8% completion |
| Smart defaults | Users waste time on configuration | Time-to-Value | Small | -1 hour |
| In-app nudge | Users forget to use Feature X daily | Weekly Active Users | Small | +5% WAU |

### Step 6: Qualitative Descriptions for Each Solution
For each solution, explain the user/business value story.

**Answer:**
- How does this solution reduce friction?
- How does it increase motivation?
- Which audience benefits most?
- What's the mechanism by which it drives the metric change?

**Example:**
"The guided onboarding flow walks new users through Feature X in 90 seconds with progressive disclosure, addressing cognitive friction from 'where do I start?' Our research showed 58% of users never discovered Feature X on their own. By making it explicit and rewarding (achievement badges), we expect completion to reach 40%, directly driving +0.8% D7 retention."

### Step 7: Build Solution Scorecards
Define quantitative success metrics for each solution that connect back to your altitude metrics.

**Include:**
- Solution name
- Primary KPIs (directly tied to altitude metrics)
- Secondary KPIs (leading indicators, user satisfaction)
- Success thresholds (what counts as a "win")
- Measurement method and frequency

**Example for Guided Onboarding:**
| KPI | Definition | Success Threshold | Measurement |
|-----|-----------|------------------|-------------|
| Feature X Completion | % of new users completing the flow | 40% (vs 32% baseline) | Event tracking, daily |
| Tutorial Completion | % starting who finish the guided flow | 85% | Event tracking, daily |
| Time-to-Value | Median hours to first outcome | 3.5 hours (vs 4.2 baseline) | Event tracking, daily |
| Feature Adoption (7d) | % using Feature X by day 7 | 52% (vs 42% baseline) | Cohort analysis, weekly |
| User Satisfaction | NPS for onboarding experience | 40+ (vs 22 baseline) | Post-tutorial survey |

---

## Three Key Outputs

### 1. Supervisor's Scorecard
- Shows what supervisor cares about
- Baseline + target metrics
- Frequency of review
- Ownership and accountability

### 2. Altitude Scorecard
- Your measurable metrics
- How they ladder to supervisor's metrics
- Leading and lagging indicators
- Measurement methodology

### 3. Solution Scorecards
- Quantitative success criteria for each feature/solution
- Primary and secondary KPIs
- Success thresholds and stopping rules
- Implementation roadmap tied to metrics

---

## What Altitude Maps Prevent

> [!warning] Common Pitfalls Prevented
> - **Wrong metrics**: Measuring vanity metrics instead of business impact
> - **Too high/low level**: Metrics at the wrong altitude (either too abstract or too granular)
> - **Misaligned goals**: Building features your supervisor doesn't care about
> - **No stopping rules**: Shipping features that don't move the needle
> - **Unmeasurable claims**: "Better UX" without defining what success looks like

---

## Using Altitude Maps to Improve OKRs

### 1. **Validate OKR Outcomes**
Altitude maps force clarity on whether your OKR outcomes actually connect to supervisor/company goals. If you can't map your OKR down three levels, it's probably not aligned.

### 2. **Define KRs with Quantitative Laddering**
Each Key Result should have an altitude scorecard showing:
- What metric you're targeting
- Why it matters upstream
- How you'll measure it
- What success looks like quantitatively

### 3. **Identify Leading Indicators**
Build altitude scorecards that include leading indicators (e.g., Feature Adoption by Day 3) that predict lagging outcomes (e.g., Day-7 Retention).

### 4. **Course-Correct Mid-Quarter**
If altitude metrics aren't moving as expected, your altitude map shows you exactly where to investigate:
- Is the supervisor's metric actually moving?
- Are your product metrics moving but not laddering upward?
- Are solutions shipping but not moving product metrics?

### 5. **Build Credibility**
Altitude maps let you show your supervisor exactly how your work drives their goals. "Our Day-7 retention moved 2% because Feature X adoption reached 40%" is compelling and clear.

---

## Decision Framework: When to Build an Altitude Map

**Build an altitude map when:**
- Starting a new strategic initiative
- Redefining your product area's priorities
- Disagreement exists on what to measure
- Your metrics don't obviously connect to business value
- You want to communicate impact to leadership

**Don't build when:**
- Optimizing a single, well-understood metric
- Working on urgent bugs/technical debt
- Executing pre-defined roadmap

---

## Template

```
# Altitude Map: [Initiative Name]

## Altitudes Identified
- Altitude 1 (Company): [metric]
- Altitude 2 (Supervisor): [metric]
- Altitude 3 (Product): [metric list]

## Supervisor's Scorecard
[Table: metric, definition, baseline, target, cadence]

## Value Story (Altitude 2 → 3)
[Qualitative narrative]

## Your Altitude Scorecard
[Table: your metrics, definitions, baselines, targets, cadence]

## Solution Space
[Table: solution, problem solved, target metric, effort, expected impact]

## Solution Qualitative Descriptions
[For each solution: user/business value, mechanism, expected impact]

## Solution Scorecards
[For each solution: primary KPIs, secondary KPIs, success thresholds, measurement]
```

---

## Cross-References
[[lever-dashboards]] — How to track altitude metrics continuously
[[okr-loops]] — Connecting altitude maps to quarterly planning
[[retention-funnel-analysis]] — Detailed methods for measuring retention at different user segments
[[experimentation]] — Testing whether solution changes actually move metrics

## Related
→ [[knowledge/graph/product-craft/_moc-product-craft|Product Craft]]

