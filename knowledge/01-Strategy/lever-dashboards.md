---
tags: [metrics, analytics, dashboards, reforge-mastering-pm, okrs, measurement]
source-courses: [Reforge Mastering PM]
last-updated: 2026-03-28
aliases: ["lever dashboards translate strategic goals into actionable metrics"]
---

# Lever Dashboards

A **Lever Dashboard** translates your [[okr-loops]] and strategic goals into a actionable metrics system. Instead of tracking 100+ metrics, you identify the 5–10 "levers"—key metrics that, when moved, drive your outcome metrics.

> **Lever Dashboard Philosophy:** Not all metrics matter equally. The best dashboards identify which metrics actually move your business and obsess over those.

---

## The Problem with Traditional Dashboards

**Traditional dashboard:**
- 50+ metrics tracked
- No clear hierarchy
- Metrics don't link to strategy
- Teams optimize for vanity metrics
- No one knows which metrics matter most

**Result:** Noise instead of signal. Team optimizes for wrong things.

**Lever dashboard:**
- 5–10 key metrics maximum
- Clear hierarchy (outcome → levers)
- Every metric ladders up to strategy
- Teams focus on what moves the needle
- Clear causation (change lever X → outcome Y improves)

---

## The KPI Hierarchy: Outcome → Levers → Leading Indicators

### Layer 1: Outcome Metrics (Your North Star)

**Definition:** The metric that represents success for your business/product

**Characteristics:**
- Lagging indicator (follows action by 1–4 weeks)
- Hard to move directly (you influence indirectly through levers)
- Long-term focus (what we care about in 12 months)

**Examples:**
- **Retention:** Month 1 retention, 12-month retention
- **Growth:** Daily Active Users (DAU), Monthly Active Users (MAU), Annual Recurring Revenue (ARR)
- **Engagement:** Average session time, posts per user
- **Satisfaction:** Net Promoter Score (NPS), Customer Satisfaction (CSAT)

**Best practice:** 1–2 outcome metrics (more than that dilutes focus)

### Layer 2: Lever Metrics (What You Actually Optimize)

**Definition:** Metrics you can directly influence that drive your outcome metric

**Characteristics:**
- Leading indicators (precede outcome by 1–2 weeks)
- You can move directly (through product changes, marketing, etc.)
- 4–8 levers per outcome metric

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

### Layer 3: Leading Indicators (What You Track Weekly)

**Definition:** Activities/metrics that predict lever movement 1–2 weeks out

**Characteristics:**
- Very leading (move within days)
- Directly actionable (change today, see impact this week)
- Tactical metrics (what teams optimize for weekly)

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

### Step 1: Define Your Outcome Metric(s)

**Choose 1–2 metrics that represent success.**

| Company Stage | Likely Outcome Metric |
|---|---|
| **Early Stage** | Daily Active Users (DAU) or Monthly Recurring Revenue |
| **Growth Stage** | Annual Recurring Revenue (ARR) + Net Retention (NDR) |
| **Mature** | Mix: ARR + NDR + DAU + NPS |

**Example:**

> "Our business outcome: Grow ARR from $10M to $15M while maintaining 80% net retention."
>
> **Outcome Metrics:**
> - ARR
> - Net Dollar Retention (NDR)

### Step 2: Identify Levers (KPI Correlation Analysis)

This is the most important step. You need to answer: "Which metrics actually drive my outcome?"

#### Correlation Analysis: Find What Drives Your Outcome

**Process:**

1. **Brainstorm potential levers** (don't filter yet)
   - All metrics that *could* influence outcome
   - Talk to teams (sales, success, product) about what they think matters

2. **Collect historical data**
   - For past 12 months, gather weekly data for each potential lever
   - Also gather outcome metric (e.g., ARR) weekly

3. **Calculate correlation**
   - Which levers correlate most strongly with your outcome?
   - Example: "We found that Month 1 retention correlates at r=0.87 with ARR. Traffic correlates at r=0.23."

4. **Test causation (not just correlation)**
   - Did X move → outcome Y moved?
   - Or did they both move for unrelated reasons?
   - Example: "When we improved onboarding (lever), Day 1 retention improved the next week (predictor), and DAU improved 2 weeks later (outcome)."

5. **Prioritize high-correlation levers**
   - Keep only levers that correlate >0.5 with outcome
   - Aim for 4–8 levers

#### Correlation Analysis Example: Finding DAU Drivers

```
Potential Lever | Correlation with DAU | Action |
---|---|---|
New signups | 0.89 | ✅ Keep (strong driver) |
Day 1 retention | 0.76 | ✅ Keep (strong driver) |
Day 7 retention | 0.84 | ✅ Keep (strong driver) |
Feature discovery | 0.45 | ❌ Drop (weak) |
Support ticket response time | 0.12 | ❌ Drop (weak) |
Onboarding completion | 0.92 | ✅ Keep (strong predictor of retention) |
Referral rate | 0.68 | ✅ Keep (drives signups) |
NPS score | 0.35 | ❌ Drop (lagging, not leading) |
Content marketing traffic | 0.71 | ✅ Keep (drives signups) |
Email engagement | 0.28 | ❌ Drop (weak) |
```

**Result:** Your 4–8 levers are those with correlation >0.6

### Step 3: Define Leading Indicators for Each Lever

For each lever, identify 2–3 leading indicators that predict lever movement.

**Example Lever & Leading Indicators:**

```
LEVER: Day 1 Retention (% of signup cohort who return day 1)

LEADING INDICATORS:
1. Onboarding completion rate (% completing first 3 steps)
   - Measure: Daily
   - Target: >70%
   - How it works: Fewer onboarding completions → lower day 1 retention 1 week later

2. Time to first action (<30 min to complete first meaningful action)
   - Measure: Daily
   - Target: >60% within 30 min
   - How it works: Faster time to action → higher day 1 retention

3. First feature usage (% that try core feature in first session)
   - Measure: Daily
   - Target: >50%
   - How it works: Early feature usage predicts habit formation
```

### Step 4: Set Targets for Each Lever

Use historical trends, benchmarks, and strategic goals to set targets.

**For each lever/leading indicator:**
- What's the current state?
- What's a realistic 1-quarter improvement?
- What's the annual target?
- What's the "excellence" level (top 10% of industry)?

**Example:**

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
- Approach: Redesign onboarding flow, reduce steps, add tutorials
```

### Step 5: Design Dashboard Display

Create a dashboard that shows:
1. **Outcome metric** (what we care about)
2. **Levers** (what we optimize)
3. **Leading indicators** (what we track weekly)
4. **Trends** (moving up/down?)
5. **Status** (on track or off track?)

**Example Dashboard Layout:**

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
│ Homepage traffic: 50k/week (target: 55k)         │
│ Signup conversion: 5% (target: 5.2%)             │
│ Onboarding completion: 55% (target: 60%)         │
│ Time to first action: 45 min (target: <30min)    │
│ Feature discovery: 60% (target: 70%)             │
└──────────────────────────────────────────────────┘
```

### Step 6: Establish Maintenance Rituals

**Daily:**
- Automated data pipeline refreshes metrics

**Weekly:**
- PM reviews dashboard
- Identifies which levers moved
- Discusses with teams: "Why did this move?"

**Monthly:**
- Deep dive on lagging levers
- Brainstorm optimization ideas
- Adjust tactics if needed

**Quarterly:**
- Re-analyze correlations
- Update targets
- Add/remove levers if needed

---

## KPI Prioritization: Effort vs. Impact

Once you have your levers, prioritize which ones to optimize.

### The Effort-Impact Matrix

```
                 HIGH IMPACT
                     ↑
            QUADRANT 1    QUADRANT 2
            Quick Wins    Strategic
LOW EFFORT  (Do first)    (Worth the effort)

      ------+------+---------+------
            |      |         |
HIGH EFFORT |  Q3  |    Q4   |
            |(Partner)|(Avoid)|
                ↓
              LOW IMPACT
```

#### Example: DAU Levers Prioritization

```
Lever | Current | Impact on DAU | Effort | Priority |
---|---|---|---|---|
Day 1 retention | 32% | High (moves DAU ~2% per point) | Medium | Q1 |
Day 7 retention | 25% | High (moves DAU ~3% per point) | Low | Q1 |
New signups | 2.5k | Medium (moves DAU ~0.5% per 100) | High | Q2 |
Onboarding completion | 55% | High (predicts retention) | Low | Q1 |
Premium tier adoption | 5% | Medium (expands ARPU) | Medium | Q2 |
Reactivation | 2% of lapsed | Low (small segment) | High | Q4 |
```

**Priority Legend:**
- **Q1 (Do first):** Low effort, high impact. Do immediately.
- **Q2 (Strategic):** High effort, high impact. Plan for next quarter.
- **Q3 (Partner):** High effort, medium impact. Delegate or deprioritize.
- **Q4 (Avoid):** High effort, low impact. Don't do.

---

## Common Lever Dashboard Mistakes

### Mistake 1: Tracking Too Many Metrics
**Problem:** Dashboard has 50+ metrics; no one knows which matter
**Fix:** Max 15–20 total metrics (1–2 outcome + 4–8 levers + 2–3 leading indicators per lever)

### Mistake 2: Vanity Metrics
**Problem:** Tracking metrics that look good but don't drive business value
- Example: "Page views" (doesn't correlate with retention or revenue)
- Example: "Users created" (doesn't correlate with engagement)

**Fix:** Only track metrics that correlate with your outcome. Test causation.

### Mistake 3: Lagging Indicators Only
**Problem:** Dashboard shows what happened last month; too late to course-correct
**Fix:** Focus on leading indicators you can move this week

### Mistake 4: Levers That Don't Correlate
**Problem:** Optimizing Lever X, but it doesn't actually move Outcome Y
**Fix:** Run correlation analysis. Only keep levers with r > 0.5.

### Mistake 5: No Targets
**Problem:** "DAU is 125k" but no target; is that good?
**Fix:** Set 1-quarter and annual targets for every lever

### Mistake 6: Dashboard Not Updated Regularly
**Problem:** "We built a dashboard in January, haven't updated it since"
**Fix:** Daily automated refresh; weekly PM review; monthly team discussion

### Mistake 7: Levers Disconnected from [[okr-loops]]
**Problem:** OKRs say "grow ARPU" but dashboard doesn't track ARPU levers
**Fix:** Dashboards track progress toward OKRs. Link them explicitly.

---

## Dashboard Examples by Product Type

### Example 1: B2C App (Retention-Focused)

**Outcome Metric:**
- Monthly Active Users (MAU)

**Levers:**
1. Day 1 retention (% return day 1)
2. Day 7 retention (% return in week 1)
3. Month 1 retention (% return in month 1)
4. Feature adoption (% using core features)
5. Reactivation rate (% of churned users returning)

**Leading Indicators:**
- Onboarding completion rate
- Time to first action
- Core feature usage %
- Push notification engagement
- Email campaign click-through rate

### Example 2: B2B SaaS (Revenue-Focused)

**Outcome Metrics:**
- Annual Recurring Revenue (ARR)
- Net Dollar Retention (NDR)

**Levers:**
1. New customer acquisition (ACV × close rate)
2. Expansion rate (% of customers upselling)
3. Churn rate (% leaving monthly)
4. ARPU (average revenue per user)
5. Sales cycle length (time from first contact to close)

**Leading Indicators:**
- Pipeline value (opportunities in sales)
- Win rate (% of closed opportunities)
- Average deal size
- Time to close
- Customer health score (risk of churn)

### Example 3: Marketplace

**Outcome Metrics:**
- Gross Merchandise Value (GMV)
- User retention

**Levers (Supply Side):**
1. Number of active sellers
2. Average items per seller
3. Item quality/rating

**Levers (Demand Side):**
1. Number of active buyers
2. Purchase frequency
3. Average order value

**Leading Indicators:**
- Seller onboarding rate
- Time to first sale
- Buyer signup-to-first-purchase rate
- Search → click → purchase conversion

---

## Building a Metrics Culture

### Phase 1: Align on What Matters

**Activity:** Team workshop
- What's our business outcome?
- What drives it?
- What can we influence?

**Output:** Agreement on outcome metric + 4–8 levers

### Phase 2: Instrument & Collect Data

**Activity:** Analytics engineering
- Set up data pipeline
- Define metrics in data warehouse
- Create dashboards

**Output:** Daily/weekly automated metrics

### Phase 3: Weekly Rituals

**Activity:** PM reviews metrics every Monday
- Which levers moved?
- Why?
- What should we do differently?

**Output:** Agenda for team weekly syncs

### Phase 4: Optimization Culture

**Activity:** Teams obsess over moving levers
- Product: "How do we improve onboarding completion?"
- Design: "How do we reduce friction?"
- Growth: "How do we drive more signups?"

**Output:** Continuous lever optimization

---

## Dashboard Tools & Technology

**Popular platforms:**
- **Tableau, Looker:** Self-service BI for technical users
- **Amplitude, Mixpanel:** Product analytics with built-in cohorts
- **Metabase:** Open-source SQL-friendly BI
- **Excel/Google Sheets:** Simple, but requires manual updates
- **Mode:** SQL-friendly BI with beautiful dashboards

**Best practice:** Choose a tool that your team will actually use. A simple Sheets dashboard updated weekly beats a complex Tableau dashboard that no one looks at.

---

## KPI Review Cadence

| Frequency | Activity | Audience | Questions |
|---|---|---|---|
| **Daily** | Data refresh | Analytics | Systems working? |
| **Weekly** | PM review | Product team | Which levers moved? Why? |
| **Weekly** | Team sync | Cross-functional | What should we adjust? |
| **Monthly** | Deep dive | Leadership | Which levers should we double down on? |
| **Quarterly** | Correlation analysis | Data team | Are our levers still the right ones? |
| **Quarterly** | Target update | Leadership | Are our targets still realistic? |

---

## Connecting Dashboards to OKRs

Your [[okr-loops]] should drive your [[lever-dashboards]].

**Example connection:**

```
OKR:
Objective: "Unlock enterprise segment"
KR: "Achieve $1M in enterprise ARR"

DASHBOARD LEVERS:
- Lever 1: Enterprise deal close rate
- Lever 2: Enterprise average deal size
- Lever 3: Enterprise sales cycle length
- Lever 4: Enterprise customer retention

LEADING INDICATORS:
- Enterprise pipeline velocity
- Enterprise win rate
- Enterprise demo-to-proposal rate
- Enterprise customer health scores
```

Every OKR should have corresponding levers on your dashboard. This ensures you're tracking progress toward your strategic goals.

---

## Altitude Maps: Layering Metrics

An advanced technique: **Altitude Maps** show which metrics matter at different time scales.

```
LONG-TERM (Strategic, 12-month):
- Annual Recurring Revenue (ARR)
- Net Retention (NDR)
- Market share

MID-TERM (Tactical, 3-month):
- Monthly Recurring Revenue (MRR)
- Customer acquisition cost (CAC)
- Churn rate

SHORT-TERM (Operational, weekly):
- New signups
- Demo booking rate
- Proposal sent rate
- Closed deals
```

This helps teams understand how their weekly optimizations ladder up to long-term business health.

---

## Cross-References

- [[okr-loops]] — OKRs should drive lever selection
- [[4d-roadmaps]] — Roadmap initiatives should move your levers
- [[altitude-maps]] — Layering metrics across time scales

---

## Key Takeaways

1. **Not all metrics matter equally.** Identify the 4–8 levers that actually drive your outcome metric.
2. **Use correlation analysis.** Find which metrics correlate with your business outcome.
3. **Layer your metrics:** Outcome → Levers → Leading Indicators
4. **Set targets for every lever.** Know what success looks like quarterly and annually.
5. **Update dashboards weekly.** Daily automated refresh; PM review; team discussion.
6. **Make it actionable.** Dashboards should drive decisions, not just look pretty.
7. **Connect to OKRs.** Every OKR should have corresponding levers and leading indicators.
8. **Optimize ruthlessly.** Focus on moving levers; ignore vanity metrics.

---

## Related

→ [[knowledge/graph/product-craft/_moc-product-craft|Product Craft]]
→ [[papaya/org/strategy/the platform PM team impacts revenue through three levers|Platform revenue levers]]
