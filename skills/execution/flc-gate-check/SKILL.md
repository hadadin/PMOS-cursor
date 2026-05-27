---
name: flc-gate-check
description: |
  Papaya FLC gate and deadline checker. Computes due dates from anchor dates, surfaces overdue steps,
  upcoming gates, and blocked milestones for active projects.
  TRIGGERS: Working on any project, morning standup, pull-context, "what's due", "FLC check",
  "gate reminder", "deadline check", before/after project deliverables, when flc.dev_start or flc.production changes.
---

# FLC Gate Check

## Read first (≤5 files)

1. `knowledge/execution/papaya-feature-lifecycle.md` — step registry + timeline keys
2. `company/projects/proj-<slug>/index.md` — anchors (`flc.dev_start`, `flc.production`, `flc.tier`, `flc.current_step`)
3. `company/projects/proj-<slug>/flc-tracker.md` — step statuses
4. `company/tasks/` — open tasks with `flc_step` for the project

## When to run

| Trigger | Scope |
|---------|-------|
| Morning standup | All active projects |
| Pull-context on one project | That project |
| User edits anchor dates | Recompute + update tracker Due column |
| Before gate meetings | Next gate + participants + evidence checklist |
| Any project deliverable | Append **FLC pulse** (≤5 lines) if overdue or gate due ≤7d |

## Due-date computation

Run `bin/flc-dates.sh DEV_START PRODUCTION` or apply formulas from `papaya-feature-lifecycle.md`:

| Timeline key | Due |
|--------------|-----|
| 6w-dev | dev_start − 42d |
| 4w-dev | dev_start − 28d |
| 2w-dev | dev_start − 14d |
| 1w-dev | dev_start − 7d |
| 2w-prod | production − 14d |
| before-playtest | production − 21d |
| prod | production |
| ongoing | no single due — track per sprint |
| after-ab / after-rollout | manual — set when prior milestone completes |

**Today** = session date. A step is **overdue** if due < today AND status ∉ {done, skipped, n/a}.

## Gate rules (must pass before proceeding)

| Rule | Action |
|------|--------|
| Type = **Gate** or **Milestone** | Flag prominently; list required participants from registry |
| Tier 1 + hard DD | `flc-management-gate` is mandatory (not n/a) |
| Prior step not `done` | Mark gate as **blocked** — do not treat as actionable yet |
| No `flc.dev_start` | All pre-dev dates are ▲ relative only — **first alert: set anchors** |
| Gate due ≤7d, status pending | Create/update task in `company/tasks/` with `flc_step` + `due` |

## Output spec

Produce this structure (visual-first):

```markdown
## FLC Gate Check — [Project name]

**Confidence:** High/Medium/Low | **Anchors:** dev_start / production (or ▲ unset)

### Traffic light
| 🔴 Overdue | 🟡 Due ≤7d | 🟢 On track | ⛔ Blocked gates |
|-----------|------------|-------------|-----------------|
| n | n | n | n |

### Due soon (sorted)
| Step | Type | Due | Status | Owner | Action |
|------|------|-----|--------|-------|--------|

### Next gates (max 3)
| Gate | Due | Participants | Prerequisite | Evidence needed |
|------|-----|--------------|--------------|-----------------|

```mermaid
flowchart LR
  current[Current step] --> nextGate[Next gate]
  nextGate -->|blocked?| prereq[Prior step done?]
```

### Anchor warnings
- ▲ bullets for missing dev_start, production, or tier ambiguity

### Risks · Open Questions · Next 2 Actions
```

## Persistence rules

After a gate check that finds actionable items:

1. Update `flc-tracker.md` Due column if anchors changed (paste from `bin/flc-dates.sh`)
2. Create missing gate tasks in `company/tasks/task-<slug>-<flc-step>.md` with frontmatter:
   - `flc_step: flc-<id>`
   - `project: "[[proj-<slug>/index]]"`
   - `due: YYYY-MM-DD`
   - `source: "[[knowledge/execution/papaya-feature-lifecycle]]"`
3. Bump `updated:` on project hub + tracker
4. Append `log.md`: `## [YYYY-MM-DD] query/flc-check | <project>`

## Do not

- Mark a gate `done` without evidence link on tracker
- Skip management gate on tier 1 without logged decision in `company/decisions/`
- Invent due dates when anchors are unset — show relative offsets only

## Related

- [[knowledge/execution/papaya-feature-lifecycle]]
- `bin/flc-dates.sh`
- `.cursor/rules/10-flc-reminders.md`
