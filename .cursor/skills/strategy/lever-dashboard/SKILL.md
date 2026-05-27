---
name: lever-dashboard
description: |
  Create a KPI hierarchy with outcome metric, lever metrics, and leading indicators. Identifies which metrics actually drive business outcomes.

  TRIGGERS: Use when building metrics dashboards, setting up monitoring, aligning metrics with OKRs, or investigating metric correlation.
topic: strategy
subtopic: metrics
output: Lever Dashboard document with hierarchy, correlation analysis, and monitoring plan
kb-source: PM-Knowledge-Base/01-Strategy/lever-dashboards.md
---

# Lever Dashboard Skill

> **One-liner**: Identify the 5–10 key metrics (levers) that actually move your outcome metric, then track leading indicators weekly to predict future success.

---

## When to Use

- **Building a metrics dashboard** for your product or team
- **Aligning metrics with OKRs** (linking goals to dashboards)
- **Investigating metric correlation** (which metrics actually drive business outcomes?)
- **Setting up weekly monitoring** (what should we obsess over?)
- **Reducing metric noise** (replacing 50-metric dashboards with 15-metric dashboards)

---

## Required Inputs

Before generating a lever dashboard, provide:
- **Product area or feature** you're measuring
- **North Star metric** (or candidates; e.g., DAU, ARR, NPS)
- **Current metrics** you're tracking
- **Team scope** (what can we influence?)
- **Historical data** (12 months of weekly/monthly metrics, if available)
- **Business goals** (what are we trying to optimize for?)
- **Existing review rituals** (daily standups, weekly reviews, monthly business reviews?)

---

## The Framework: KPI Hierarchy

### Layer 1: Outcome Metrics (Your North Star)

**Definition**: The metric that represents success for your business/product

**Characteristics**:
- Lagging indicator (follows action by 1–4 weeks)
- Hard to move directly (you influence indirectly through levers)
- Long-term focus (what we care about in 12 months)
- High-level strategic importance

**Examples by business type**:

| Company Stage | Likely Outcome Metric |
|---|---|
| **Early Stage** | Daily Active Users (DAU) or Monthly Recurring Revenue (MRR) |
| **Growth Stage** | Annual Recurring Revenue (ARR) + Net Retention (NDR) |
| **Mature** | Mix: ARR + NDR + DAU + NPS |

**Examples by product type**:
- **B2C app (retention-focused)**: Monthly Active Users (MAU)
- **B2B SaaS (revenue-focused)**: Annual Recurring Revenue (ARR)
- **Marketplace**: Gross Merchandise Value (GMV)
- **Engagement app**: Average session length, posts per user

**Best practice**: 1–2 outcome metrics (more than that dilutes focus)

---

### Layer 2: Lever Metrics (What You Actually Optimize)

**Definition**: Metrics you can directly influence that drive your outcome metric

**Characteristics**:
- Leading indicators (precede outcome by 1–2 weeks)
- You can move directly (through product changes, marketing, etc.)
- 4–8 levers per outcome metric
- Direct causation: change lever X → outcome Y improves

**Example: DAU Outcome Metric**

```
OUTCOME: Daily Active Users (DAU)
  ↓
LEVERS:
1. New user signups (drive growth)
2. Day 1 retention (stop people from leaving immediately)
3. Day 7 retention (prevent early churn)
4. Month 1 retention (build habit)
5. Reactivation rate (bring back lapsed users)
```

**Example: ARR Outcome Metric**

```
OUTCOME: Annual Recurring Revenue (ARR)
  ↓
LEVERS:
1. New customer acquisition rate (close deals)
2. ARPU per customer (expand accounts)
3. Month 1 retention (don't lose customers fast)
4. Month 12 retention (keep customers long-term)
5. Expansion rate (upsell existing customers)
```

---

### Layer 3: Leading Indicators (What You Track Weekly)

**Definition**: Activities/metrics that predict lever movement 1–2 weeks out

**Characteristics**:
- Very leading (move within days)
- Directly actionable (change today, see impact this week)
- Tactical metrics (what teams optimize for weekly)
- Predictive of lagging metric

**Example: DAU Levers & Leading Indicators**

```
OUTCOME: DAU

LEVER 1: New user signups
  → LEADING INDICATORS:
     • Traffic to homepage: 50k visits/day
     • Signup conversion rate: 5%
     • Signups from each channel: organic 30%, paid 40%, viral 30%

LEVER 2: Day 1 retention
  → LEADING INDICATORS:
     • Onboarding completion: 60% in first session
     • First action completed (e.g., "create first project"): 70%
     • Time to value: <30 min

LEVER 3: Day 7 retention
  → LEADING INDICATORS:
     • Weekly active users (WAU): 45% of signups
     • Daily return rate (coming back 5+ days): 50%
     • Feature adoption (tried core feature): 75%
```

---

## Building a Lever Dashboard: Step-by-Step

### Step 1: Define Your Outcome Metric

**Choose 1–2 metrics that represent success:**

Ask yourself:
- What single metric would indicate we're winning?
- What drives our business model? (growth, retention, revenue, engagement?)
- What metric would executives obsess over?
- What metric would customers care about?

**Define it precisely**:
- **Metric name**: E.g., "Monthly Active Users"
- **Definition**: "Unique users who logged in at least once in a calendar month"
- **Why it matters**: "Indicates sustained engagement and product-market fit"
- **Measurement cadence**: "Updated daily; reported weekly"

---

### Step 2: Identify Levers (KPI Correlation Analysis)

This is the most important step. Answer: "Which metrics actually drive my outcome?"

#### Process:

1. **Brainstorm potential levers** (don't filter yet)
   - All metrics that could influence outcome
   - Talk to teams (sales, success, product) about what they think matters

2. **Collect historical data** (12 months of weekly/monthly data)
   - For each potential lever
   - Also gather outcome metric (e.g., ARR) weekly

3. **Calculate correlation**
   - Which levers correlate most strongly with your outcome?
   - Example: "Month 1 retention correlates at r=0.87 with ARR. Traffic correlates at r=0.23."

4. **Test causation (not just correlation)**
   - Did X move → outcome Y moved?
   - Or did they both move for unrelated reasons?

5. **Prioritize high-correlation levers**
   - Keep only levers that correlate >0.5 with outcome
   - Aim for 4–8 levers

#### Example: Finding DAU Drivers

```
Potential Lever | Correlation with DAU | Action |
---|---|---|
New signups | 0.89 | ✅ Keep (strong driver) |
Day 1 retention | 0.76 | ✅ Keep (strong driver) |
Day 7 retention | 0.84 | ✅ Keep (strong driver) |
Feature discovery | 0.45 | ❌ Drop (weak) |
Support response time | 0.12 | ❌ Drop (weak) |
Onboarding completion | 0.92 | ✅ Keep (strong predictor) |
Referral rate | 0.68 | ✅ Keep (drives signups) |
NPS score | 0.35 | ❌ Drop (lagging, not leading) |
```

**Result**: Your 4–8 levers are those with correlation >0.5

---

### Step 3: Define Leading Indicators for Each Lever

For each lever, identify 2–3 leading indicators that predict lever movement.

**Example**:

```
LEVER: Day 1 Retention (% of signup cohort who return day 1)

LEADING INDICATORS:
1. Onboarding completion rate (% completing first 3 steps)
   - Measure: Daily
   - Target: >70%
   - How it works: Fewer completions → lower retention 1 week later

2. Time to first action (<30 min to complete first meaningful action)
   - Measure: Daily
   - Target: >60% within 30 min
   - How it works: Faster action → higher retention

3. First feature usage (% trying core feature in first session)
   - Measure: Daily
   - Target: >50%
   - How it works: Early feature usage predicts habit formation
```

---

### Step 4: Set Targets for Each Lever

Use historical trends, benchmarks, and strategic goals.

**For each lever/leading indicator**:
- What's the current state?
- What's a realistic 1-quarter improvement?
- What's the annual target?
- What's the "excellence" level (top 10% of industry)?

**Example**:

```
LEVER: Day 1 Retention
- Current: 32%
- 1-quarter target: 38% (6 point improvement)
- Annual target: 45% (13 point improvement)
- Excellence: 55% (world-class)

LEADING INDICATOR: Onboarding completion
- Current: 55%
- Weekly target: 58% (improve gradually)
- Annual target: 70%
- How: Redesign onboarding, reduce steps, add tutorials
```

---

### Step 5: Design Dashboard Display

Create a dashboard showing:
1. **Outcome metric** (what we care about)
2. **Levers** (what we optimize)
3. **Leading indicators** (what we track weekly)
4. **Trends** (moving up/down?)
5. **Status** (on track or off track?)

**Example Dashboard Layout**:

```
┌─────────────────────────────────────────────────┐
│ OUTCOME METRIC: DAU                             │
│ Current: 125k | Target: 150k | Progress: 83%   │
│ Trend: ↑ 5% WoW                                 │
└─────────────────────────────────────────────────┘

┌─────────────────┬──────────────┬────────────┐
│ LEVER #1        │ LEVER #2     │ LEVER #3   │
│ Signups         │ Day 1 Ret.   │ Day 7 Ret. │
│ 2,500/week      │ 32%          │ 25%        │
│ Target: 2,800   │ Target: 38%  │ Target: 30%│
│ Status: ✅ OK   │ Status: ⚠️    │ Status: ❌ │
│ Trend: +3%      │ Trend: -1%   │ Trend: -2% │
└─────────────────┴──────────────┴────────────┘

┌──────────────────────────────────────────────────┐
│ LEADING INDICATORS (Track These Weekly)          │
├──────────────────────────────────────────────────┤
│ Homepage traffic: 50k/week (target: 55k) ✅      │
│ Signup conversion: 5% (target: 5.2%) ✅          │
│ Onboarding completion: 55% (target: 60%) ⚠️      │
│ Time to first action: 45 min (target: <30min) ❌ │
│ Feature discovery: 60% (target: 70%) ⚠️          │
└──────────────────────────────────────────────────┘
```

---

### Step 6: Establish Maintenance Rituals

**Daily**:
- Automated data pipeline refreshes metrics

**Weekly** (Monday):
- PM reviews dashboard
- Identifies which levers moved
- Discusses with teams: "Why did this move?"
- Updates status

**Monthly** (mid-month):
- Deep dive on lagging levers
- Brainstorm optimization ideas
- Adjust tactics if needed

**Quarterly**:
- Re-analyze correlations
- Update targets
- Add/remove levers if needed

---

## Prioritizing Which Levers to Optimize

Once you have your levers, which ones should your team focus on?

### Effort-Impact Matrix

```
                 HIGH IMPACT
                     ↑
            Q1 (Quick Wins)  Q2 (Strategic)
LOW EFFORT  (Do first)       (Worth the effort)

      ------+------+---------+------
            |      |         |
HIGH EFFORT |  Q3  |    Q4   |
            |(Partner)|(Avoid)|
                ↓
              LOW IMPACT
```

**Example**:

| Lever | Current | Impact on DAU | Effort to Move | Priority |
|-------|---------|---|---|---|
| Day 1 retention | 32% | High | Medium | Q1 |
| Day 7 retention | 25% | High | Low | Q1 |
| New signups | 2.5k | Medium | High | Q2 |
| Onboarding completion | 55% | High | Low | Q1 |
| Premium tier adoption | 5% | Medium | Medium | Q2 |
| Reactivation | 2% | Low | High | Q4 |

---

## Output Template

Use this exact structure for your generated dashboard:

```markdown
# Lever Dashboard: [Product Name]

**Last updated**: [Date]
**Review cadence**: [Daily/Weekly/Monthly]

---

## North Star Metric

**Metric**: [Name]
**Definition**: [What it measures]
**Why it matters**: [Strategic context]
**Current**: [Number] | **Target**: [Number] | **Progress**: [%]
**Measurement**: Updated [daily/weekly]; reported [weekly/monthly]

---

## Lever Metrics (What We Optimize)

### Lever 1: [Name]
- **Current**: [Value]
- **1-quarter target**: [Value]
- **Annual target**: [Value]
- **Trend**: [↑/↓] [%] WoW
- **Status**: [Green/Yellow/Red]
- **How it drives outcome**: [Explanation]

### Lever 2: [Name]
[Similar format]

---

## Leading Indicators (What We Track Weekly)

### For Lever 1: [Name]

| Indicator | Current | Target | Trend | Status |
|-----------|---------|--------|-------|--------|
| Indicator 1A | [Value] | [Value] | [↑/↓] | [🟢/🟡/🔴] |
| Indicator 1B | [Value] | [Value] | [↑/↓] | [🟢/🟡/🔴] |
| Indicator 1C | [Value] | [Value] | [↑/↓] | [🟢/🟡/🔴] |

### For Lever 2: [Name]
[Similar format]

---

## Correlation Analysis

| Metric | Correlation with [North Star] | Strength | Keep? |
|--------|---|---|---|
| [Lever 1] | 0.87 | Strong | ✅ |
| [Lever 2] | 0.76 | Strong | ✅ |
| [Potential metric] | 0.35 | Weak | ❌ |

---

## Dashboard Layout & Visualization

[Visual mockup or tool specifications]

---

## Review Rituals & Cadence

| Frequency | Activity | Owner | Questions |
|---|---|---|---|
| **Daily** | Data refresh | Analytics | Systems working? |
| **Weekly** | PM dashboard review | PM | Which levers moved? Why? |
| **Monthly** | Deep dive | Leadership | Which levers should we double down on? |
| **Quarterly** | Correlation re-analysis | Data team | Are our levers still the right ones? |

---

## Prioritization: Which Levers to Optimize This Quarter

| Lever | Impact on North Star | Effort | Priority | Owner |
|-------|---|---|---|---|
| [Lever 1] | High | Low | Q1 (Do first) | [Name] |
| [Lever 2] | High | Medium | Q2 (Strategic) | [Name] |
| [Lever 3] | Medium | High | Q3 (Partner) | [Name] |

---

## Connection to OKRs

**How do these levers tie to [[okr-loops]]?**
- OKR "Increase DAU from 50k to 75k" →
  - Key lever: Day 1 retention (move from 32% to 38%)
  - Key lever: New signups (move from 2.5k to 3k per week)

---

## Tools & Technology

**Current dashboard tool**: [Tableau / Looker / Amplitude / etc.]
**Data source**: [Google Analytics / warehouse / custom events]
**Refresh cadence**: [Daily / Real-time]
**Access**: [Who can view?]

---

## Assumptions & Open Questions

▲ **Assumptions**:
- Assumes [assumption about correlation strength]
- Assumes [assumption about causation]

⚠ **Risks**:
- [Risk 1]: [Mitigation]
- [Risk 2]: [Mitigation]

**Open Questions**:
- [Question 1]: [What we need to learn]
- [Question 2]: [What we need to test]

---

## Next 2 Actions

1. [Action 1]: [Description] (Timeline)
2. [Action 2]: [Description] (Timeline)
```

---

## Visual Output

This skill produces:
1. **Lever Dashboard document** (hierarchy, targets, leading indicators)
2. **Correlation matrix** (heatmap showing metric relationships)
3. **Dashboard spec** (for analytics team to build)
4. **Weekly review template** (for recurring reviews)

---

## Output Conventions

- **Assumptions**: Mark with ▲ (e.g., ▲ Assumes Day 1 retention is leading indicator for Month 1 retention)
- **Risks**: Mark with ⚠ (e.g., ⚠ If we improve onboarding but break signup flow, overall DAU could drop)
- **End with**:
  - **Open Questions**: Which levers are we least confident about? What should we validate?
  - **Next 2 Actions**:
    1. [Action 1]: Run correlation analysis on 12 months of data (1 week)
    2. [Action 2]: Set up automated dashboard in [tool] (1 week)
  - **Confidence level**: High / Medium / Low (on lever identification)

---

## Common Lever Dashboard Mistakes

### Mistake 1: Tracking Too Many Metrics
**Fix**: Max 15–20 total metrics (1–2 outcome + 4–8 levers + 2–3 leading indicators per lever)

### Mistake 2: Vanity Metrics
**Problem**: "Page views" (doesn't correlate with retention or revenue)
**Fix**: Only track metrics that correlate with your outcome. Test causation.

### Mistake 3: Lagging Indicators Only
**Fix**: Focus on leading indicators you can move this week

### Mistake 4: Levers That Don't Correlate
**Fix**: Run correlation analysis. Only keep levers with r > 0.5.

### Mistake 5: No Targets
**Fix**: Set 1-quarter and annual targets for every lever

### Mistake 6: Dashboard Not Updated
**Fix**: Daily automated refresh; weekly PM review; monthly team discussion

---

## Cross-References

- [[okr-loops]] — OKRs should drive lever selection
- [[4d-roadmaps]] — Roadmap initiatives should move your levers
- [[lever-dashboards]] — This dashboard tracks progress toward roadmap/OKRs

---

## Key Takeaways

1. **Not all metrics matter equally.** Identify the 4–8 levers that actually drive your outcome metric.
2. **Use correlation analysis.** Find which metrics correlate with business outcome.
3. **Layer your metrics**: Outcome → Levers → Leading Indicators
4. **Set targets for every lever.** Know what success looks like quarterly and annually.
5. **Update dashboards weekly.** Daily automated refresh; PM review; team discussion.
6. **Make it actionable.** Dashboards should drive decisions, not just look pretty.
7. **Connect to OKRs.** Every OKR should have corresponding levers and leading indicators.
8. **Optimize ruthlessly.** Focus on moving levers; ignore vanity metrics.

---
