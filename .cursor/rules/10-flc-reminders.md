---
description: FLC gate and deadline reminders — run when working on projects
globs: ["company/projects/**", "company/tasks/**"]
alwaysApply: true
---

# FLC Reminders

Every **project** follows the Papaya Feature Lifecycle (FLC). Source: `raw/data/papaya-flc-march-2026.csv` → `knowledge/execution/papaya-feature-lifecycle.md`.

## Required project artifacts

| File | Purpose |
|------|---------|
| `index.md` | Hub — `flc.dev_start`, `flc.production`, `flc.tier`, `flc.current_step` |
| `flc-tracker.md` | All 34 steps with status + due dates |

## When to remind

Invoke skill **`flc-gate-check`** when:

1. **Morning standup** — all active projects (`status: in-progress | at-risk | blocked`)
2. **Pull-context** on a project — include FLC pulse in one-pager
3. **User works on project deliverable** — append ≤5-line FLC pulse if overdue or gate due ≤7d
4. **Anchor dates change** — recompute dues via `bin/flc-dates.sh`, update tracker
5. **User asks** "what's due", "FLC", "gate", "deadline" for a feature

## Reminder thresholds

| Condition | Severity | Action |
|-----------|----------|--------|
| Step overdue (due < today, not done) | 🔴 | Surface in response; add to standup |
| Gate/Milestone due ≤7 days | 🟡 | Create/update task with `flc_step` |
| `flc.dev_start` or `flc.production` unset | ▲ | First recommendation: set anchors |
| Gate blocked (prior step incomplete) | ⛔ | Name blocker step; don't schedule gate yet |
| Tier 1, management gate = n/a | ⚠️ | Flag misconfiguration |

## Gate types (require stakeholder approval)

Process = work item · Milestone = completion point · **Gate** = approval required · Checkpoint = recurring (sprints)

Tier 1 + hard DD **must** pass `flc-management-gate` before kickoff.

## Quick reference — timeline offsets

```
dev_start ──42d──► 6w steps (brief, PRD discovery, gantt)
dev_start ──28d──► 4w steps (PRD approval, gates, kickoff, art grooming)
dev_start ──14d──► 2w steps (BA/BI grooming, dev plan, Jira)
dev_start ──7d──►  1w steps (QA cases, art design gate)
production ──14d──► playtest, FAQs, CX handover, pre-launch gate
production ──21d──► ops config review (before playtest)
production ──────► tech sanity, BA sanity, AB test
```

## Do not

- Proceed past a Gate without `done` + evidence on tracker
- Silently skip steps — use `skipped` or `n/a` with reason
- File FLC updates only in chat — update `flc-tracker.md` and tasks
