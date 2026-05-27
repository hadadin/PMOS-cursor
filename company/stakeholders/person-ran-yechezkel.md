---
type: stakeholder
name: Ran Yechezkel
domain: "[[domain-cx]]"
subdomain: analytics
projects: ["[[proj-registration-improvement/index]]"]
details: BA Team Lead; CX analytics; value-first 80/20; needs advance notice on dev, dates, open tickets
power: medium
interest: high
quadrant: manage-closely
scarf_primary: certainty
created: 2026-05-26
updated: 2026-05-27
---
# Ran Yechezkel

> BA Team Lead who partners on CX work — needs clear value, runs many tests, delivers insights under 80/20 constraints.

## Role & Responsibilities

- **Title:** BA Team Lead
- **Org / reports to:** ▲
- **Team:** Leads **5 business analysts**
- **Scope:** Analytics, A/B tests, and insights — primarily **CX-related projects** with [[person-noam-hadadi]]
- **Also supports:** Registration / user-management measurement on [[proj-registration-improvement/index]] (PRD KPIs, BA-BI grooming, AB tests)

## Stakeholder Profile

| Dimension | Level | Notes |
|-----------|-------|-------|
| **Power** | Medium | Team lead; shapes test design, prioritization, and how insights land |
| **Interest** | High | Core partner on CX workstreams; owns test load and conclusions |
| **Quadrant** | Manage Closely | Weekly sync + physical proximity |
| **SCARF primary** | Certainty | Wants upfront clarity on **project value** before committing analyst bandwidth |

```mermaid
quadrantChart
    title Power–Interest (Ran)
    x-axis Low Interest --> High Interest
    y-axis Low Power --> High Power
    quadrant-1 Manage Closely
    quadrant-2 Keep Satisfied
    quadrant-3 Monitor
    quadrant-4 Keep Informed
```

## Working Style / Preferences

- **Value-first:** Always asks *what is the value of the project?* — lead with revenue impact and expected lift
- **80/20:** Focus on highest-leverage work; cut scope to what moves the needle
- **Revenue & minimalism:** Prefer smaller, decisive tests over sprawling analysis
- **Test operator:** Manages **many concurrent tests** — needs clean hypotheses, success criteria, and minimal instrumentation overhead
- **Output:** Insights and **conclusions**, not open-ended exploration
- **Advance notice (critical):** Keep Ran **ahead of upcoming development** — share dates, milestones, and **open tickets** filed from your requests **before** they land on his team. Surprises break his test queue and erode certainty.

## PM ↔ Ran Working Agreement

**Noam owns proactive updates.** Ran should never discover dev timelines or BA tickets cold.

| What to share | When | Why |
|---------------|------|-----|
| Upcoming dev / releases | As soon as dates are known (or best estimate) | Lets him slot instrumentation, test design, and readout timing |
| Key dates (dev start, prod, test readout) | ≥1 week before weekly sync when possible | Feeds his 80/20 prioritization across 5 analysts |
| Open tickets for his team | When created or scope changes | Tickets from your requests = his workload; he needs visibility to plan |

**Minimum update bundle** (Slack or weekly agenda item):

1. **What** is shipping / being tested  
2. **When** — dev start, prod, expected readout  
3. **Tickets** — links or IDs for open BA asks from you  
4. **Value** — one-line revenue / impact hypothesis  

```mermaid
flowchart TD
    A[Date or ticket changes] --> B{Ran informed?}
    B -->|No| C[Update before standup / weekly]
    B -->|Yes| D[Confirm tickets + dates in 1:1]
    C --> E[Share: what / when / ticket IDs / value]
    E --> D
```

## Goals & Pressures

- **What he's measured on:** ▲ Test throughput, actionable insights, revenue-linked outcomes
- **Current priorities:** CX project analytics; balancing test queue across team of 5
- **What keeps him up at night:** ▲ Low-value asks consuming analyst capacity; tests without clear readouts

## Key Interactions

- **Domain:** [[domain-cx]] — analytics / measurement partner to [[person-zvika-koren]] (Head of CX)
- **Projects:** [[proj-registration-improvement/index]] — KPIs, grooming, AB tests
- **Peers / partners:** [[person-noam-hadadi]] (PM), [[person-zvika-koren]] (CX)
- **Escalation path:** ▲

## Communication Plan

| When | Channel | Format | Key message |
|------|---------|--------|-------------|
| **Proactive** | Slack / ticket comment | Dev calendar + ticket links | Upcoming builds, dates, open BA tickets from Noam — **before** work starts |
| Weekly | Standing 1:1 | Agenda + decisions | Value hypothesis, test status, next readout date, ticket backlog review |
| Ad hoc | In-person (adjacent desks) | Quick sync | Blockers, scope cuts, date slips, new tickets |
| Before new work | Slack / brief doc | 3-line value case + ticket | Expected revenue impact, 80/20 scope, success metric, Jira/Linear ID |

## Interaction Log

| Date | Context | Takeaway |
|------|---------|----------|
| 2026-05-27 | Profile capture | Value-first, 80/20, revenue; weekly 1:1 + sits next to Noam |
| 2026-05-27 | Working agreement | **Advance notice required** — dev timelines, dates, open tickets from Noam's requests |

## Open Questions

- ▲ Exact reporting line and how BA capacity is allocated across CX vs. other domains
- ▲ Standard template Ran prefers for new test requests
