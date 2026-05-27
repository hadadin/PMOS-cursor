---
type: flc-tracker
project: "[[index]]"
flc_version: papaya-march-2026
created: 2026-05-27
updated: 2026-05-27
---
# FLC Tracker — Registration Improvement

Anchor dates on [[index]]: `flc.dev_start`, `flc.production`. **Both unset** — due column shows relative offsets until anchors are set.

Reference: [[knowledge/execution/papaya-feature-lifecycle]] · Reminders: skill `flc-gate-check`

## Gates watch (next approvals)

| Gate / Milestone | Due | Status | Participants | Blocked by |
|------------------|-----|--------|--------------|------------|
| flc-games-handshake | ▲ set dev_start | pending | Games GOs, Dir Product, R&D TL | PRD approval |
| flc-kickoff | ▲ set dev_start | pending | R&D TL, stakeholders | Games handshake |
| flc-management-gate | n/a | n/a | tier 2 | — |

▲ **Anchors unset** — run `bin/flc-dates.sh DEV_START PRODUCTION` when dev start is committed.

## At a glance

| Metric | Value |
|--------|-------|
| Current step | flc-discovery-prd |
| Done | 0 / 34 |
| Blocked | 1 (anchors unset) |
| Tier | 2 — management gate n/a |

## Conceptualization

| Step ID | Step | Type | Due | Owner | Status | Task / evidence |
|---------|------|------|-----|-------|--------|-----------------|
| flc-pre-concept-brief | Pre Concept - Brief | Process | 6w before dev | PM-TL | in-progress | [[01-conceptualization/outputs/pre-concept-brief]] |
| flc-feature-milestones-gantt | Feature Milestones (Planning Gantt) | Process | 6w before dev | PM | pending | |
| flc-discovery-prd | Discovery - PRD Gathering & Alignment | Process | 6w before dev | PM | in-progress | [[01-conceptualization/research/branches-ideas-metrics]] |
| flc-prd-initial-review | PRD Initial Review | Process | 4w before dev | PM | pending | |
| flc-prd-approval | PRD Approval | Milestone | 4w before dev | PM | pending | |
| flc-management-gate | Management Gate (Tier 1 only) | Gate | 4w before dev | PM | n/a | tier 2 |
| flc-games-handshake | Games Handshake | Gate | 4w before dev | PM | pending | |
| flc-kickoff | Kickoff | Milestone | 4w before dev | PM | pending | |
| flc-art-kickoff | ART Kickoff | Process | 4w before dev | PM | pending | |

## Grooming

| Step ID | Step | Type | Due | Owner | Status | Task / evidence |
|---------|------|------|-----|-------|--------|-----------------|
| flc-art-grooming | Art Grooming | Process | 4w before dev | PM | pending | |
| flc-ba-bi-grooming | BA & BI Grooming | Process | 2w before dev | BA-TL | pending | |
| flc-dev-grooming | Dev Grooming | Process | 2w before dev | R&D-TL | pending | |
| flc-dev-plan-approval | Dev Plan Approval | Gate | 2w before dev | R&D-TL | pending | |
| flc-jira-gantt | Jira Tickets + Feature Gantt | Process | 2w before dev | R&D-TL | pending | |
| flc-qa-test-cases | QA Test Cases | Process | 1w before dev | QA | pending | |

## Execution

| Step ID | Step | Type | Due | Owner | Status | Task / evidence |
|---------|------|------|-----|-------|--------|-----------------|
| flc-art-design-approval | ART Design Approval | Gate | 1w before dev | PM | pending | |
| flc-initial-sprints | Initial Sprints + Demos | Checkpoint | ongoing | R&D-TL | pending | |
| flc-ba-bi-validation | BA-BI Validation | Process | ongoing | BA-TL | pending | |
| flc-economy-config-approval | Economy Config Approval | Gate | ongoing | PM | n/a | platform UX — likely minimal economy |
| flc-additional-sprints | Additional Sprints + Demos | Checkpoint | ongoing | R&D-TL | pending | |
| flc-ops-config-review | Ops Config Review | Process | before playtest | R&D-TL | pending | |
| flc-playtest | Playtest Gate | Gate | 2w before prod | R&D-TL | pending | |
| flc-last-sprints | Last Sprints + Demos | Checkpoint | ongoing | R&D-TL | pending | |
| flc-faqs-creation | FAQs Creation | Process | 2w before prod | UX Writer | pending | |
| flc-final-playtest | Final Playtest (if needed) | Gate | 2w before prod | R&D-TL | n/a | |
| flc-cx-handover | Feature Handover to CX | Process | 2w before prod | PM | pending | [[person-zvika-koren]] |

## Launch

| Step ID | Step | Type | Due | Owner | Status | Task / evidence |
|---------|------|------|-----|-------|--------|-----------------|
| flc-pre-launch-meeting | Pre Launch Meeting | Gate | 2w before prod | PM | pending | |
| flc-tech-sanity | Tech Sanity | Milestone | production | R&D-TL | pending | |
| flc-production-monitoring | Production Monitoring | Process | ongoing | R&D-TL | pending | |
| flc-ba-sanity | BA Sanity | Milestone | production | BA Analyst | pending | |
| flc-ab-test | AB Test | Milestone | production | BA, PM | pending | |
| flc-poc-game-implementation | POC Game Implementation | Milestone | after AB success | PM | pending | |
| flc-all-games-handover | Handover to ALL Games | Process | after AB success | PM | pending | |
| flc-retro | Retro | Process | after rollout | PM, R&D-TL | pending | |

## Overdue / blocked log

| Date | Step | Issue | Owner | Resolution |
|------|------|-------|-------|------------|
| 2026-05-27 | all | dev_start unset | [[person-noam-hadadi]] | Align with R&D TL on target dev start |
