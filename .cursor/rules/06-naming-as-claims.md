---
description: File naming convention — claims not categories, stable IDs for entities
globs: ["company/**", "knowledge/**"]
alwaysApply: true
---

# Naming as Claims

File names must answer "is this relevant?" **before** the agent opens the file.

## Entity files (stable IDs)
- Projects: `proj-<descriptor>.md` (e.g., `proj-helix-onboarding.md`)
- Tasks: `task-<descriptor>.md` (e.g., `task-helix-copy-v2-review.md`)
- Meetings: `mtg-YYYY-MM-DD-<topic>.md` (e.g., `mtg-2026-05-26-helix-activation-review.md`)
- KPIs: `kpi-<metric>.md` (e.g., `kpi-d1-retention.md`)
- Stakeholders: `person-<name>.md` (e.g., `person-uri-pearl.md`)
- Domains: `domain-<name>.md` (e.g., `domain-user-management.md`)
- Decisions: `dec-<claim>.md` — the name IS the decision

## Decision naming (claim-style)
Bad: `architecture-decisions.md`, `decisions-may.md`
Good: `dec-drop-gamified-onboarding-because-empty-state-cta-wins.md`
Good: `dec-chose-postgres-because-relational-query-patterns.md`
Good: `dec-postpone-push-to-next-quarter-due-to-legal-blocker.md`

The title alone tells the agent whether to read further. That's context engineering at the file-naming level.

## Knowledge files (claim-style where possible)
Bad: `retention.md`
Good: `retention-cliff-is-at-day-3-for-casual-games.md`
