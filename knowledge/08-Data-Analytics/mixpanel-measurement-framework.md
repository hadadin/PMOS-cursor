---
type: reference
tags: [metrics, kpi, measurement, analytics, data, mixpanel, framework]
created: 2026-03-28
status: active
source: Mixpanel "Guide to Product Metrics" (Fatih Koca)
aliases: ["the three-level metric hierarchy drives focus without harming product health"]
---

# the Mixpanel measurement framework organizes metrics into a three-level hierarchy

The framework solves the core PM problem: knowing which metrics to track and how they relate. Every metric in the hierarchy should serve one purpose — driving the focus metric without harming the others.

---

## The hierarchy

```
Focus Metric  ←  "If we improve this, will long-term product health improve?"
     │
     ├── L1 Metrics (5 categories, complement the focus)
     │   ├── Reach
     │   ├── Activation
     │   ├── Active Users (the focus metric itself)
     │   ├── Engagement
     │   ├── Retention
     │   └── Business-Specific
     │
     └── L2 Metrics (granular drivers of L1 — broken down by platform, region, segment, feature)
```

**Critical rule**: Focus metrics should be the top priority, not the sole priority. Optimizing the focus metric at the expense of other KPIs signals dysfunction.

---

## The 6 metric categories

### Focus Metric
The single metric that most holistically captures product performance. Typically **WAU or MAU active users** — people who go beyond logging in and take a key action that the product was built for.

Test: *"If we improve this number, will the product's long-term performance improve?"*

Avoid a single "north star" — prefer a focus metric that works in concert with L1 KPIs, not instead of them.

### Reach
Total users who have used the product in a recent time period. Represents the **maximum pool of potential actives** — whether organic or re-engagement campaigns.

### Activation
% of new users who have experienced your product's core value — the "Eureka" moment. Measure as a percentage of new users (not a raw count) to isolate it from growth effects.

Classic example: Facebook found "7 friends in 10 days" as the activation milestone predictive of long-term retention.

### Active Users
People who have taken a key action AND received value within a recent time period. Value can be a single action (play a song) or a set of actions (play 3 songs + create a playlist). The cadence — DAU/WAU/MAU — should match the natural usage cycle of the product.

### Engagement
Frequency and cadence of key actions among active users. Always normalize: **key actions ÷ active user count**. Raw action counts mislead because user growth inflates them.

Engagement answers: "How deeply are active users using the product?"

### Retention
% of active users who return. Measures product staying power. Use **7-day retention as a leading indicator** for 30/90-day retention — short enough for fast feedback loops, long enough to capture real behavior.

Two dimensions of retention: (1) Are you acquiring users who will stick? (2) Are you giving existing users enough reason to return?

### Business-Specific
Metrics unique to your model that the standard categories miss. These are often the truest signal of delivered value.

Examples: "good churn" (dating app users finding a relationship), account balance growth (financial wellness), ARR/DAU (SaaS), rake per tournament (gaming).

---

## Applying the framework: key design decisions

### Defining "active"
The most important decision in building a focus metric. Active = user took a key action and received value. Not just "logged in."

Ask: *What action indicates that someone got the value this product was built to deliver?*

### Time window selection
Pick a window that matches the natural repeat visit cycle:
- Habitual products (Twitter, social) → DAU
- Regular-but-not-daily (productivity, business tools) → WAU
- Monthly-cycle products (bill payment, some finance) → MAU

### L2 metric design
L2 metrics break L1 metrics down by: platform, region, user segment, feature. They are diagnostic — they tell you *where* in the funnel or product a problem is occurring.

Warning: adding too many layers creates confusion. Having too many goals is as ineffective as having none.

---

## Industry examples

### Subscription video streaming
| Level | Metric | Owner |
|-------|--------|-------|
| Focus | Weekly Active Subscribers (WAS) | Company |
| Reach | Subscribers | Marketing |
| Activation | Subscription in 7 days / New users | Growth |
| Engagement | Minutes viewed / WAS | Product & Content |
| Retention | 1-week WAS retention | Product & Marketing |
| Business | Avg. revenue / Subscriber | Product |

### Online clothing retailer
| Level | Metric | Owner |
|-------|--------|-------|
| Focus | Weekly Active Buyers (WAB) | Product |
| Reach | 3-month active users | Marketing |
| Activation | 1st purchase in 7 days / New users | Growth |
| Engagement | Bought items / WAB | Product |
| Retention | 1-month buyer retention | Product & Marketing |
| Business | Average buying price | Product |

---

## Papaya Gaming application

Mapping the Mixpanel framework to Papaya's real-money tournament model:

| Level | Papaya metric | Notes |
|-------|--------------|-------|
| Focus | Daily/Weekly active cash players | Users playing for real money = true value delivery |
| Reach | Registered users | Only registered users can deposit; registration gates everything |
| Activation | FTUE completion + first cash deposit | 2 tutorial tournaments → lobby → first cash play ▲ |
| Engagement | Cash sessions per active player | Depth of engagement = revenue depth |
| Retention | D7 / D30 player retention | 7-day as leading indicator; D30 = revenue health |
| Business-specific | Cash deposited, ARPU, rake per tournament | Revenue model = rake = volume × rake rate |

▲ Assumption: activation should be defined as first cash play, not just FTUE completion — FTUE is a prerequisite gate, not the value moment.

**Registration funnel implication**: Reach → Activation gap is high-leverage because registration conversion directly gates deposit revenue. A 1% improvement in registration conversion = 1% more users eligible to deposit.

---

## Related
→ [[knowledge/graph/product-craft/_moc-product-craft|Product Craft]]
→ [[papaya/_moc-papaya|Papaya overview]]
→ [[altitude-maps]] — L1/L2 metric visualization; altitude maps are a direct application of this hierarchy
→ [[retention-funnel-analysis]] — deep-dive on the retention dimension of this framework
→ [[instrumentation]] — how to instrument these metrics in your product
→ [[skills/pm-data-analytics/SKILL|PM Data Analytics skill]] — applies altitude maps and metric hierarchies in practice
→ [[skills/pm-growth/SKILL|Growth skill]] — growth models that feed into this metrics structure
