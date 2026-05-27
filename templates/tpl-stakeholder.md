---
type: stakeholder
name: ""
domain: "[[domain-]]"
subdomain: ""
projects: []
details: ""
power: ""          # high | medium | low
interest: ""       # high | medium | low
quadrant: ""       # manage-closely | keep-satisfied | keep-informed | monitor
scarf_primary: ""  # status | certainty | autonomy | relatedness | fairness
created: <% tp.date.now("YYYY-MM-DD") %>
updated: <% tp.date.now("YYYY-MM-DD") %>
---
# <% tp.file.title %>

> One-line: [Role + what they care about most]

## Role & Responsibilities

- **Title:**
- **Org / reports to:** ▲
- **Decision authority:** [What they can approve vs. influence vs. inform]
- **Scope:** [Teams, domains, metrics they own]

## Stakeholder Profile

| Dimension | Level | Notes |
|-----------|-------|-------|
| **Power** | High / Med / Low | [Formal authority, budget, veto rights] |
| **Interest** | High / Med / Low | [How much this work affects their goals] |
| **Quadrant** | Manage Closely / Keep Satisfied / Keep Informed / Monitor | |
| **SCARF primary** | Status / Certainty / Autonomy / Relatedness / Fairness | [What triggers resistance or buy-in] |

```mermaid
quadrantChart
    title Power–Interest (this person)
    x-axis Low Interest --> High Interest
    y-axis Low Power --> High Power
    quadrant-1 Manage Closely
    quadrant-2 Keep Satisfied
    quadrant-3 Monitor
    quadrant-4 Keep Informed
```

## Working Style / Preferences

- **Communication:** [Slack vs. meeting vs. doc; async vs. sync]
- **Detail level:** [Headlines vs. deep dives]
- **Decision style:** [Data-driven / intuition / consensus / speed]
- **Pet peeves / landmines:** ▲
- **What wins trust:** 

## Goals & Pressures

- **What they're measured on:**
- **Current priorities:**
- **What keeps them up at night:** ▲

## Key Interactions

- **Domain:** [[domain-]] — subdomain: 
- **Projects:** 
- **Peers / partners:** [[person-]]
- **Escalation path:** ▲

## Communication Plan

| When | Channel | Format | Key message |
|------|---------|--------|-------------|
| [Cadence] | [Slack / meeting / email] | [1-pager / status / verbal] | [What they need to hear] |

## Interaction Log

| Date | Context | Takeaway |
|------|---------|----------|
| YYYY-MM-DD | [Meeting / decision / async thread] | [Preference learned, commitment made, tension surfaced] |

## Open Questions

- ▲ 

---

**Link hygiene:** After saving as `company/stakeholders/person-<firstname-lastname>.md`, add this person to:
- Domain frontmatter → `stakeholders:`
- Project frontmatter → `stakeholders:`
- Any related [[mtg-]] or [[dec-]] notes
