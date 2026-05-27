---
description: Rules for LINT operations — rollups, maintenance, KB self-improvement
globs: ["journal/**", "meta/**", "atlas/**"]
alwaysApply: true
---

# Lint & Rollup Rules

## EOD Rollup
- Write/update `journal/day/YYYY-MM-DD.md` with: meetings held, tasks moved, decisions made, KPI snapshot, narrative summary
- Compact into the current week's note `journal/week/YYYY-Www.md`

## EOW Rollup
- Aggregate 5–7 dailies into one weekly summary: top movements, KPI week-over-week, decisions, themes
- Write to `journal/week/YYYY-Www.md`

## EOM Rollup
- Aggregate 4–5 weeklies into one monthly summary: KPI month-over-month trends, top projects by touches, decisions, patterns/themes
- Write to `journal/month/YYYY-MM.md`

## KB-Tend (weekly)
1. Review `meta/gaps.md` — can any gaps now be filled from recent context?
2. Review `meta/proposed-amendments.md` — present pending amendments to user
3. Merge approved amendments with a changelog entry
4. Deprecate stale notes (untouched 60+ days with status: draft) → move to `_archive/`
5. Recompute `meta/orphans.md` — list notes with zero inbound wikilinks
6. Refresh `atlas/` cross-cut files (active-projects, hot-kpis, recent-decisions)
7. Update `meta/context-health.md` with metrics
8. Append to `log.md`: `## [YYYY-MM-DD] lint/kb-tend | <summary>`
