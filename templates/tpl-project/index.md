---
type: project
status: backlog
phase: conceptualization
domain: ""
subdomain: ""
owner: "[[person-noam-hadadi]]"
deadline: 
flc:
  version: papaya-march-2026
  tier: 2
  dev_start: 
  production: 
  current_step: flc-pre-concept-brief
kpis: []
stakeholders: []
meetings: []
tasks: []
decisions: []
created: <% tp.date.now("YYYY-MM-DD") %>
updated: <% tp.date.now("YYYY-MM-DD") %>
source: ""
---
# <% tp.file.title.replace("proj-", "").replace(/-/g, " ") %>

## Decision / Goal

_One sentence: what we're shipping and why._

## FLC status

| Field | Value |
|-------|-------|
| **Current part** | Conceptualization |
| **Current step** | [[flc-tracker#flc-pre-concept-brief\|Pre Concept - Brief]] |
| **Dev start** | ▲ TBD — set `flc.dev_start` |
| **Production** | ▲ TBD — set `flc.production` |
| **Tier** | 2 (skip management gate) |

→ Full checklist: [[flc-tracker]]

```mermaid
flowchart LR
  C[Conceptualization] --> G[Grooming]
  G --> E[Execution]
  E --> L[Launch]
  style C fill:#dbeafe
```

## Stakeholders

| Person | Role | FLC touchpoints |
|--------|------|-----------------|
| [[person-noam-hadadi]] | PM owner | All parts |
| | PM-TL | Brief, PRD review |
| | R&D-TL | Kickoff handoff → execution |
| | BA / BI | Grooming, validation, sanity |

## KPIs

- 

## Active tasks

```dataview
TABLE due, status, assignee
FROM "company/tasks"
WHERE type = "task" AND project = this.file.link AND status != "done"
SORT due ASC
```

## Upcoming FLC deadlines

See [[flc-tracker]] — sorted by due date. **Rule:** anything due within 7 days with status ≠ done → escalate in standup.

## Recent decisions

```dataview
TABLE date, status
FROM "company/decisions"
WHERE type = "decision" AND project = this.file.link
SORT date DESC
LIMIT 5
```

## Risks

- 

## Open Questions

- 

## Next 2 Actions

1. Set `flc.dev_start` and `flc.production` anchor dates
2. Complete current FLC step on [[flc-tracker]]
