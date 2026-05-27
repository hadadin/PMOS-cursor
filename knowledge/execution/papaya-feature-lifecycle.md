---
type: reference
tags: [execution, papaya, lifecycle, flc]
created: 2026-05-27
updated: 2026-05-27
status: active
source: "[[raw/data/papaya-flc-march-2026]]"
---
# Papaya Feature Lifecycle (FLC)

Canonical reference from Core Business PLC — March 2026. Every **project** tracks against this checklist. Anchor dates drive due dates.

## Anchor dates (set on project hub)

| Anchor | Field | What it drives |
|--------|-------|----------------|
| **Dev start** | `flc.dev_start` | All pre-dev steps (Conceptualization + Grooming) |
| **Production** | `flc.production` | Playtest, launch gates, sanity milestones |

```mermaid
gantt
    title FLC timeline (relative to anchors)
    dateFormat YYYY-MM-DD
    axisFormat %b %d
    section Conceptualization
    Pre-concept → PRD approval     :crit, c1, 2026-05-01, 42d
    section Grooming
    Art → Dev plan → Jira          :crit, g1, 2026-05-29, 21d
    section Execution
    Sprints → Playtest             :active, e1, 2026-06-19, 56d
    section Launch
    Pre-launch → AB → Retro        :l1, 2026-08-14, 42d
```

▲ Example dates assume dev_start = 2026-06-12, production = 2026-09-15.

## Four parts

| Part | PM OS folder | PM role intensity |
|------|--------------|-------------------|
| **Conceptualization** | `01-conceptualization/` | PM owns most steps |
| **Grooming** | `02-grooming/` | PM → R&D TL handoff mid-part |
| **Execution** | `03-execution/` | R&D TL owns; PM on gates |
| **Launch** | `04-launch/` | PM + BA co-own rollout |

## Step types

| Type | Meaning | On-time rule |
|------|---------|--------------|
| **Process** | Work item with deliverable | Due by timeline offset |
| **Milestone** | Named completion point | Hard date; blocks next work |
| **Gate** | Stakeholder approval required | Must pass before proceeding |
| **Checkpoint** | Recurring validation (sprints) | Track each sprint; no fixed single due |

## Full step registry

Timeline keys: `6w-dev` = 6 weeks before dev start, `4w-dev`, `2w-dev`, `1w-dev`, `2w-prod`, `prod`, `before-playtest`, `ongoing`, `after-ab`, `after-rollout`.

### Conceptualization

| ID | Step | Type | Timeline | Owner | Outcome |
|----|------|------|----------|-------|---------|
| `flc-pre-concept-brief` | Pre Concept - Brief | Process | 6w-dev | PM-TL | Scope aligned to company strategy |
| `flc-feature-milestones-gantt` | Feature Milestones (Planning Gantt) | Process | 6w-dev | PM | Timeline: PRD, kickoff, grooming, readiness |
| `flc-discovery-prd` | Discovery - PRD Requirements Gathering, Creation & Alignment | Process | 6w-dev | PM | Finalized PRD with all stakeholder input |
| `flc-prd-initial-review` | PRD Initial Review | Process | 4w-dev | PM | Feedback collected before final approval |
| `flc-prd-approval` | PRD Approval | Milestone | 4w-dev | PM | Final PRD approval |
| `flc-management-gate` | Feature Concept - Management Gate | Gate | 4w-dev | PM | Management approval (Tier 1 + hard DD only) |
| `flc-games-handshake` | Games Handshake | Gate | 4w-dev | PM | Games feedback + alignment email |
| `flc-kickoff` | Kickoff | Milestone | 4w-dev | PM | Handoff to R&D TL with timeline |
| `flc-art-kickoff` | ART Kickoff | Process | 4w-dev | PM | PRD review with Art |

### Grooming

| ID | Step | Type | Timeline | Owner | Outcome |
|----|------|------|----------|-------|---------|
| `flc-art-grooming` | Art Grooming | Process | 4w-dev | PM | Epics, dependencies, task headers |
| `flc-ba-bi-grooming` | BA & BI Grooming | Process | 2w-dev | BA-TL, BI-TL | Validated execution plan + capacity |
| `flc-dev-grooming` | Dev Grooming (Economy + Operation Design) | Process | 2w-dev | R&D-TL | Feature breakdown to epics |
| `flc-dev-plan-approval` | Dev Plan Approval | Gate | 2w-dev | R&D-TL | Green light to start dev |
| `flc-jira-gantt` | Open Jira Tickets + Feature Gantt | Process | 2w-dev | R&D-TL | Tickets estimated, sprint-allocated |
| `flc-qa-test-cases` | QA Test Cases | Process | 1w-dev | QA | Approved test cases |

### Execution

| ID | Step | Type | Timeline | Owner | Outcome |
|----|------|------|----------|-------|---------|
| `flc-art-design-approval` | ART Design Approval - Stakeholders Gate | Gate | 1w-dev | PM | Art assets approved for main flows |
| `flc-initial-sprints` | Initial Sprints + Ceremonies + Demos | Checkpoint | ongoing | R&D-TL | Demos in Slack; sanity date validated |
| `flc-ba-bi-validation` | BA-BI validation | Process | ongoing | BA-TL, BI-TL | Events, tables, tags aligned |
| `flc-economy-config-approval` | Economy Config Approval with First Game | Gate | ongoing | PM | Config approved by Games + CTO |
| `flc-additional-sprints` | Additional Sprints + Ceremonies + Demos | Checkpoint | ongoing | R&D-TL | Demos + due date validation |
| `flc-ops-config-review` | Configuration doc review with Operation | Process | before-playtest | R&D-TL | Ops sign-off before playtest |
| `flc-playtest` | Playtest - Stakeholders Gate | Gate | 2w-prod | R&D-TL | Issues logged; blockers marked |
| `flc-last-sprints` | Last Sprints + Ceremonies + Demos | Checkpoint | ongoing | R&D-TL | Final sprint demos |
| `flc-faqs-creation` | FAQs Creation | Process | 2w-prod | UX Writer | FAQs approved |
| `flc-final-playtest` | Final playtest (if needed) | Gate | 2w-prod | R&D-TL | Final stakeholder playtest |
| `flc-cx-handover` | Feature Handover to CX | Process | 2w-prod | PM | CX ready for launch |

### Launch

| ID | Step | Type | Timeline | Owner | Outcome |
|----|------|------|----------|-------|---------|
| `flc-pre-launch-meeting` | Pre Launch Meeting | Gate | 2w-prod | PM | Release plan: sanity, AB, economy, CX |
| `flc-tech-sanity` | Tech Sanity | Milestone | prod | R&D-TL | Technical release setup agreed |
| `flc-production-monitoring` | Production Monitoring | Process | ongoing | R&D-TL | Stability monitored |
| `flc-ba-sanity` | BA Sanity | Milestone | prod | BA Analyst | Small population validation (≤2k users) |
| `flc-ab-test` | AB Test | Milestone | prod | BA Analyst, PM | Test opened, monitored, closed |
| `flc-poc-game-implementation` | Feature Implementation for POC Game | Milestone | after-ab | PM | AB results shared; success celebrated |
| `flc-all-games-handover` | Feature Handover to ALL Games | Process | after-ab | PM | Full game rollout + documentation |
| `flc-retro` | Retro | Process | after-rollout | PM, R&D-TL | Retro summary + action items |

## Due-date computation

Set `flc.dev_start` and `flc.production` on the project hub. Due dates derive as:

| Timeline key | Formula |
|--------------|---------|
| `6w-dev` | dev_start − 42 days |
| `4w-dev` | dev_start − 28 days |
| `2w-dev` | dev_start − 14 days |
| `1w-dev` | dev_start − 7 days |
| `2w-prod` | production − 14 days |
| `before-playtest` | production − 21 days |
| `prod` | production |
| `ongoing` | dev_start → production (track per sprint) |
| `after-ab` / `after-rollout` | Set manually when prior milestone completes |

## Tier 1 features

If `flc.tier: 1` (hard DD), **must** complete `flc-management-gate`. Tier 2+ can skip with logged decision.

## Key participant roles (from FLC)

| Role | Typical touchpoints |
|------|---------------------|
| PM | Conceptualization → Launch (DRI) |
| PM-TL / PMTL | Brief, PRD review, approvals |
| R&D-TL | Kickoff handoff → Execution |
| BA-TL / BI-TL | Grooming, validation, sanity |
| POC Game Economy / BA | PRD, grooming, economy gates |
| Legal (Ifat Steinman) | Tier 1 gate, FAQs |
| CX (Rotem W, Daniel Cohen) | Handover, pre-launch |
| ProjectM | Gantt, playtest, launch |

## Participant roster (March 2026 CSV)

| Group | Names |
|-------|-------|
| Company Management | Oriel, Talia, Shai, Alex, Andrey, Zvika, Uri |
| GOs | Ben, Ronit, Shira |
| Games PMs | Niv, Ortal, Elya, Nati, Ilya |
| Games BA Leads | Oran, Shai, Asaf |
| Monetization Games | Shahaf, Sam, Gal |
| Games Economy Leads | Ben Kahila (Soli), Dor (Bingo), Nimrod (Bubble) |

## Gate reminder protocol

Brain runs skill **`flc-gate-check`** on standup, pull-context, and project work. Rule: `.cursor/rules/10-flc-reminders.md`.

| Alert | Threshold |
|-------|-----------|
| Overdue | due < today, status not done/skipped/n/a |
| Due soon | Gate or Milestone due ≤7 days |
| Blocked | prior FLC step not complete |
| Anchor missing | dev_start or production unset → relative dates only |

## Links

- Red Flags List: [Feature Concept Alignment](https://papaya.atlassian.net/wiki/spaces/PROD/pages/2924478468/)
- Economy PLC: [Confluence](https://papaya.atlassian.net/wiki/x/CIBbvg)
- Playtest template: [Google Sheet](https://docs.google.com/spreadsheets/d/1XPSsTsgF_lISWPFo-UGeSt65y4r6pgtf47i6yIBhKh0/)

## Related

- [[knowledge/execution/papaya-feature-lifecycle]]
- Project hub template: `templates/tpl-project/index.md`
- FLC tracker template: `templates/tpl-project/flc-tracker.md`
- FLC gate check skill: `.cursor/skills/execution/flc-gate-check/SKILL.md`
