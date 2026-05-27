---
description: Rules for QUERY operations — producing deliverables and filing them back
globs: ["company/**", "journal/**"]
alwaysApply: true
---

# Query & Pull Rules

When the user asks for context, a deliverable, or invokes a skill:

1. Start at `MEMORY.md` to find the right subgraph
2. Traverse ≤2 hops from the focal entity (follow wikilinks in frontmatter)
3. Load the relevant skill's "read first" files (2–5 files max)
4. Produce the deliverable per the skill's output spec **and** `08-visual-communication.md` (framework + diagram required)
5. File the output back to the wiki at the correct routing location (include `## Visual summary`)
6. Add frontmatter: `type`, `created`, `skill`, `project`, `source`
7. Append to `log.md`: `## [YYYY-MM-DD] query/<subtype> | <title>`

## Pull-context specific:
- Read the project file + follow all frontmatter arrays (kpis, stakeholders, meetings, tasks, decisions)
- Surface: **context map or table** (project ↔ stakeholders ↔ KPIs), current state, open questions, suggested next skill
- Include **FLC pulse** from `flc-tracker.md`: current step, next gate, overdue count
- If anchors unset, first recommendation is always set `flc.dev_start` / `flc.production`
- Run skill **`flc-gate-check`** when project is active

## Morning-standup specific:
- Read last 7 dailies from `journal/day/`
- Read `atlas/active-projects.md` for current portfolio
- Filter `company/tasks/` for due ≤ 3 days + status: in-progress/next
- Check KPI deltas from `company/kpis/`
- **Run `flc-gate-check` skill** for each active project — surface overdue steps + gates due ≤7d
- Output: **today priority table** + **FLC traffic-light summary** + optional mermaid week timeline → saved to today's daily note
