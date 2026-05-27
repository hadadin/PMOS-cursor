---
title: Metrics Frameworks & Data Storytelling
tags: [data-analytics, metrics, aarrr, heart, data-storytelling, dashboards, uxcel]
sources: [UXCEL Product Management Course - Analytics & Metrics]
last_updated: 2026-03-31
aliases: ["AARRR and HEART are complementary frameworks for structuring product metrics"]
---

# Metrics Frameworks & Data Storytelling

Metrics without structure are noise. AARRR and HEART provide complementary lenses — AARRR for growth-stage metrics, HEART for user-experience metrics. Data storytelling turns metrics into decisions.

## AARRR (Pirate Metrics)

Dave McClure's framework organizes metrics along the user lifecycle:

| Stage | Question | Example Metrics |
|-------|----------|----------------|
| **Acquisition** | How do users find us? | Channel visits, signups, install rate |
| **Activation** | Do they have a great first experience? | Onboarding completion, time-to-value, activation rate |
| **Retention** | Do they come back? | D1/D7/D30 retention, DAU/MAU, session frequency |
| **Referral** | Do they tell others? | Viral coefficient, invite sends, referral conversion |
| **Revenue** | Do they pay? | ARPU, conversion to paid, MRR, LTV |

### When to Use AARRR

- Growth-focused products where lifecycle optimization matters
- Identifying which funnel stage is the bottleneck
- Aligning marketing, product, and revenue teams on shared metrics
- Early-stage products establishing their first metrics framework

### AARRR Pitfalls

- **Treating it as a funnel**: It's not strictly linear — users may monetize before referring
- **Over-indexing on acquisition**: Acquisition without retention is a leaking bucket
- **Missing leading indicators**: AARRR stages are lagging — pair with leading metrics

---

## HEART Framework

Google's framework focuses on user-experience quality:

| Dimension | What It Measures | Example Metrics |
|-----------|-----------------|----------------|
| **Happiness** | User satisfaction and sentiment | NPS, CSAT, in-app rating, sentiment analysis |
| **Engagement** | Depth and frequency of use | Sessions/week, actions/session, feature adoption |
| **Adoption** | New users successfully starting | New user activation rate, feature trial rate |
| **Retention** | Users continuing to use over time | D7/D30 retention, churn rate, reactivation |
| **Task Success** | Efficiency and effectiveness of core tasks | Completion rate, time-on-task, error rate |

### HEART + Goals-Signals-Metrics (GSM)

HEART is most powerful when combined with GSM:

1. **Goal**: What user outcome are you trying to improve?
2. **Signal**: What user behavior indicates progress toward the goal?
3. **Metric**: How do you measure that signal?

**Example:**

| HEART | Goal | Signal | Metric |
|-------|------|--------|--------|
| Happiness | Users feel the game is fair | Users rate matchmaking positively | Post-match CSAT > 4/5 |
| Engagement | Users play more tournaments | Increased session frequency | Avg tournaments/user/week |
| Adoption | New users complete their first tournament | FTUE completion | % completing tutorial + first cash game |
| Retention | Users return after first week | Second-week login | D7 retention rate |
| Task Success | Users can deposit without friction | Successful deposit flow | Deposit completion rate |

### When to Use HEART

- UX-focused improvements where user quality of experience matters
- Products with engagement-driven business models (games, social, content)
- When AARRR feels too growth-focused and misses experience quality
- Complementing AARRR with user-centered perspective

---

## AARRR vs HEART: When to Use Which

| Situation | Use |
|-----------|-----|
| Growth-stage optimization | AARRR |
| UX quality assessment | HEART |
| Funnel leak diagnosis | AARRR |
| Feature-level success measurement | HEART |
| Investor/board reporting | AARRR |
| Design and UX team alignment | HEART |
| Comprehensive product health | Both |

---

## Metric Classification

### Leading vs Lagging

| Type | Definition | Example |
|------|-----------|---------|
| **Leading** | Predicts future outcomes; actionable today | Feature adoption rate, NPS, setup completion |
| **Lagging** | Confirms past outcomes; hard to change directly | Revenue, churn rate, LTV |

**Rule**: Every lagging metric should have 2–3 leading metrics feeding it.

### Vanity vs Actionable

| Vanity | Actionable |
|--------|-----------|
| Total signups (ever) | Weekly activated users |
| Page views | Conversion rate per page |
| App downloads | D7 retention rate |
| "Users" (undefined) | DAU with specific engagement criteria |

**Test**: If a metric goes up, do you know what to do next? If no, it's vanity.

### Primary vs Guardrail

- **Primary metric**: The thing you're optimizing
- **Guardrail metric**: The thing you must not break while optimizing

**Example**: Optimizing activation rate (primary) while guarding deposit completion rate (guardrail). Don't let aggressive onboarding optimization break the payment flow.

---

## Data Storytelling

Metrics only drive decisions when communicated effectively.

### Narrative Arc

Every data story follows four beats:

1. **Context**: Why are we looking at this? What's the business situation?
2. **Cause**: What's happening in the data? What's the insight?
3. **Consequence**: So what? What does this mean for the business?
4. **Recommendation**: What should we do? Who owns it? By when?

### Visualization Selection

| Data Type | Best Chart | Avoid |
|-----------|-----------|-------|
| Trend over time | Line chart | Pie chart |
| Comparison across categories | Bar chart | 3D bars |
| Part of whole | Stacked bar, treemap | Pie chart (>5 slices) |
| Correlation | Scatter plot | Dual-axis line |
| Distribution | Histogram, box plot | Bar chart |
| Funnel conversion | Funnel chart | Stacked bar |
| Retention cohorts | Heatmap | Line chart (if >5 cohorts) |

### Dashboard Design

Apply progressive disclosure to dashboards:

| Layer | Content | Audience |
|-------|---------|----------|
| **Headline** | 3–5 key numbers with trend arrows | Executives (10-second glance) |
| **Detail** | Charts with segment breakdowns | Managers (2-minute review) |
| **Appendix** | Raw data, methodology, caveats | Analysts (deep dive) |

---

## Key Takeaways

1. AARRR structures metrics along the growth lifecycle; HEART structures them around user experience
2. Use GSM (Goals-Signals-Metrics) to make HEART actionable
3. Every lagging metric needs leading indicators
4. Flag vanity metrics explicitly — if it doesn't change your decision, don't track it
5. Always pair primary metrics with guardrails
6. Data stories follow Context → Cause → Consequence → Recommendation
7. Progressive disclosure in dashboards serves different audiences

---

## Cross-References

- [[mixpanel-measurement-framework]] — Focus → L1 → L2 hierarchy complements AARRR/HEART
- [[altitude-maps]] — How feature metrics connect to company-level goals
- [[instrumentation]] — How to implement the metrics you define
- [[experimentation]] — How to test changes to metrics

## Related

→ [[knowledge/graph/product-craft/_moc-product-craft|Product Craft]]
