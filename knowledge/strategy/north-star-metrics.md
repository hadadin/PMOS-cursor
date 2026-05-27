---
type: claim
tags: [papaya, metrics, north-star, strategy]
created: 2026-04-08
status: active
---

# North-Star Metrics — Papaya Gaming Platform

The metric tree that governs what gets built, measured, and iterated. Platform PM (Noam) owns the levers that feed these metrics from CX, Marketing, Registration, and Push.

---

## North Star

**Playing Active Users** — users who complete at least one cash tournament in a given period.

> Why: Revenue = rake per tournament. Only users who play cash contribute revenue. DAU without play = cost center, not revenue.

---

## Primary Metrics (L1)

| Metric | Why It Matters | Platform Lever |
|--------|---------------|----------------|
| **DAU** | Total active population; drives absolute revenue ceiling | Push notifications, registration, re-engagement |
| **Playing active users** | Users generating revenue via cash tournaments | Registration funnel, VIP retention, UX friction reduction |
| **Cash sessions** | Volume of revenue-generating actions | Game UX, push CTR, deposit flow |
| **Cash deposited** | Dollars entering the rake pool | Registration conversion, VIP tooling, deposit experience |
| **ARPU / LTV** | Revenue efficiency per user | VIP retention, high-value player tooling, churn prevention |
| **D1 / D7 / D30 retention** | User longevity and compounding value | FTUE, onboarding, push optimization |

---

## Platform PM Revenue Levers

The three mechanism by which platform work directly impacts revenue:

```
Revenue
├── VIP + Elite Player Retention (CX domain)
│   ├── Reduce churn of high-LTV players
│   ├── Faster resolution of disputes → trust → re-deposit
│   └── Optimus tooling → agent throughput
├── Registration Conversion Rate (User Management domain)
│   ├── Only registered users can deposit
│   └── Every % point in registration = direct revenue gate unlocked
└── Marketing Tools (Marketing domain)
    ├── Better attribution → lower eCPI
    └── Retargeting accuracy → higher ROI from spend
```

→ [[papaya/org/strategy/the platform PM team impacts revenue through three levers|Platform PM impacts revenue through three levers]] — canonical claim

---

## User Journey Gates

Five conversion points before a user generates revenue:

```
Download
  → Approve tracking + push notifications   [Push domain: disable rate matters here]
  → Accept ToS                              [Legal domain: compliance = no friction]
  → FTUE: 2 tutorial tournaments            [Product: first experience quality]
  → Lobby                                   [Discovery + retention moment]
  → Cash tournament play                    [Registration required to deposit]
```

→ [[papaya/org/strategy/the papaya user journey has five gates before a player reaches cash play|User journey has five gates before cash play]] — canonical claim

---

## Guardrail Metrics

Metrics we monitor to make sure optimization doesn't break something else:

| Guardrail | What It Protects |
|-----------|-----------------|
| Push disable rate | Aggressive push → users turn off notifications → lose the channel |
| Support ticket volume | Changes that confuse users show up here first |
| Compliance pass rate | Legal sign-off; failing blocks launch |
| Registration error rate | Funnel instrumentation health |

---

## Current Baseline

▲ Actual values TBD — populate from Mixpanel / Oded Cohen during first metrics review.

---

## Related

→ [[papaya/org/strategy/papaya strategy is ship MVPs fast test iterate and expand|Papaya strategy]]
→ [[papaya/org/strategy/the platform PM team impacts revenue through three levers|Platform revenue levers]]
→ [[papaya/_moc-papaya|Papaya overview]]
→ [[atomic-skills/_moc-atomic-skills|Atomic Skills — data/north-star-definition, data/altitude-map]]
