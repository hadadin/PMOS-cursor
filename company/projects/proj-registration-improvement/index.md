---
type: project
status: in-progress
phase: conceptualization
domain: "[[domain-user-management]]"
subdomain: registration
owner: "[[person-noam-hadadi]]"
deadline: 
flc:
  version: papaya-march-2026
  tier: 2
  dev_start: 
  production: 
  current_step: flc-discovery-prd
kpis: ["[[kpi-d1-retention]]", "[[kpi-d7-retention]]"]
stakeholders: ["[[person-noam-hadadi]]", "[[person-zvika-koren]]", "[[person-ran-yechezkel]]"]
meetings: []
tasks: ["[[task-set-registration-dev-start]]"]
decisions: []
created: 2026-05-26
updated: 2026-05-27
source: "[[../index]]"
---
# Registration Improvement

## Decision / Goal

Improve registration flow to increase conversion and reduce friction for new players — top-of-funnel for all monetization.

## FLC status

| Field | Value |
|-------|-------|
| **Current part** | Conceptualization |
| **Current step** | Discovery - PRD Requirements Gathering |
| **Dev start** | ▲ **Not set** — blocks all FLC due dates |
| **Production** | ▲ **Not set** |
| **Tier** | 2 (platform feature; no management gate) |

→ Full checklist: [[flc-tracker]]

```mermaid
flowchart LR
  C[Conceptualization] --> G[Grooming]
  G --> E[Execution]
  E --> L[Launch]
  style C fill:#dbeafe,stroke:#2563eb
```

**Confidence:** Medium — in discovery; dev_start unknown.

## Stakeholders

| Person | Role | FLC touchpoints |
|--------|------|-----------------|
| [[person-noam-hadadi]] | PM owner | All parts |
| [[person-zvika-koren]] | CX | PRD, playtest, CX handover |
| [[person-ran-yechezkel]] | Analytics / BI | PRD KPIs, BA-BI grooming, AB test |
| ▲ Oded Cohen | Analyst | Funnel baseline (not yet in graph) |
| ▲ Itay | R&D TL | Kickoff handoff onward |

## KPIs

- [[kpi-d1-retention]] — guardrail: registration must not hurt D1
- [[kpi-d7-retention]] — primary success signal post-change

## Active tasks

```dataview
TABLE due, status, assignee, flc_step
FROM "company/tasks"
WHERE type = "task" AND project = this.file.link AND status != "done"
SORT due ASC
```

## Upcoming FLC deadlines

▲ Set `flc.dev_start` to populate due dates. Until then, work from [[flc-tracker]] status column.

**Immediate FLC steps (Conceptualization):**
1. `flc-pre-concept-brief` — brief with scope, KPIs, ETA, EE
2. `flc-feature-milestones-gantt` — planning gantt back from dev start
3. `flc-discovery-prd` — **in progress** — see `01-conceptualization/research/`

## Recent decisions

```dataview
TABLE date, status
FROM "company/decisions"
WHERE type = "decision" AND project = this.file.link
SORT date DESC
LIMIT 5
```

## Archive context

Migrated into phase folders:
- Brief: [[01-conceptualization/outputs/pre-concept-brief]]
- Discovery: [[01-conceptualization/research/branches-ideas-metrics]]
- Exploration plan: [[01-conceptualization/research/exploration-meeting-plan]]
- Original archive: [[papaya-projects-archive/registration-improvement/00-brief]]

## Risks

- Dev start not committed → entire FLC timeline is undefined
- Client deploy cadence (~2 weeks) may slip grooming → execution if dev_start optimistic

## Open Questions

- What is current registration conversion baseline? (ask Oded)
- Main drop-off points in funnel?
- iOS / Android / Web scope?
- Client vs server-driven UI change?

## Next 2 Actions

1. **Set `flc.dev_start`** with R&D TL + PM-TL — unlocks all FLC due dates
2. **Complete `flc-discovery-prd`** — funnel baseline + competitive teardown in `01-conceptualization/research/`
