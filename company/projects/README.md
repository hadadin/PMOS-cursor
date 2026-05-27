# Projects

Every active feature lives in a **folder** tracked against the Papaya Feature Lifecycle (FLC).

## Structure

```
company/projects/
├── _index.md                          ← portfolio (Dataview)
├── README.md                          ← this file
└── proj-<slug>/
    ├── index.md                       ← hub: status, stakeholders, FLC anchors
    ├── flc-tracker.md                   ← 34 FLC steps + status + due dates
    ├── 01-conceptualization/
    │   ├── _index.md
    │   ├── research/
    │   ├── spec/
    │   └── outputs/
    ├── 02-grooming/
    │   ├── _index.md
    │   ├── plan/
    │   └── outputs/
    ├── 03-execution/
    │   ├── _index.md
    │   ├── demos/
    │   └── outputs/
    └── 04-launch/
        ├── _index.md
        ├── launch/
        └── outputs/
```

## Create a project

```bash
bin/new-project.sh proj-my-feature "My Feature Title"
```

Then:
1. Edit `index.md` — domain, stakeholders, KPIs
2. Set `flc.dev_start` and `flc.production` on the hub
3. Run `bin/flc-dates.sh 2026-07-01 2026-09-15` → paste due dates into `flc-tracker.md`
4. Link bidirectionally from [[company/domains/_index|domains]], [[company/stakeholders/_index|stakeholders]], [[company/kpis/_index|KPIs]]

## FLC reference

Full step registry: [[knowledge/execution/papaya-feature-lifecycle]]

| Part | Folder | PM intensity |
|------|--------|--------------|
| Conceptualization | `01-conceptualization/` | High |
| Grooming | `02-grooming/` | Medium → handoff |
| Execution | `03-execution/` | Gates only |
| Launch | `04-launch/` | High through AB |

## On-time operating model

```mermaid
flowchart LR
  A[Set dev_start + production] --> B[flc-dates.sh]
  B --> C[Update flc-tracker]
  C --> D[Create tasks per step]
  D --> E[Weekly: overdue check]
```

**Rule:** Any FLC step due within 7 days with status ≠ done → standup + task or blocked log.

## Gate & deadline reminders

Brain runs skill **`flc-gate-check`** automatically on:
- Morning standup (all active projects)
- Pull-context on a project
- Any project work session (FLC pulse if overdue or gate due ≤7d)

Say **"FLC check"** or **"what gates are due?"** for a full traffic-light report.

Rule: `.cursor/rules/10-flc-reminders.md` · Source CSV: `raw/data/papaya-flc-march-2026.csv`

## Related entities

| Entity | Location | Links via |
|--------|----------|-----------|
| Tasks | `company/tasks/` | `project`, `flc_step`, `due` |
| Meetings | `company/meetings/` | `project` |
| Decisions | `company/decisions/` | `project` |
| KPIs | `company/kpis/` | `projects[]` frontmatter |

## Archive

Legacy project notes: `papaya-projects-archive/` (read-only reference; do not extend).
