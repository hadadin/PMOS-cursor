# Project structure (FLC-aware)

Every project is a **folder** under `company/projects/proj-<slug>/`.

## Required files

| File | Purpose |
|------|---------|
| `index.md` | Hub — `type: project`, FLC anchors, stakeholders, dataviews |
| `flc-tracker.md` | All 34 Papaya FLC steps with status |
| `01-conceptualization/` … `04-launch/` | Phase folders with `_index.md` + deliverable subfolders |

## When creating a project

Run `bin/new-project.sh proj-<slug> "Title"` or copy from `templates/tpl-project/`.

## When filing deliverables

| Deliverable | Save to |
|-------------|---------|
| Research, competitive, interviews | `01-conceptualization/research/` |
| PRD | `01-conceptualization/spec/` |
| Brief, gantt, approvals | `01-conceptualization/outputs/` |
| Grooming plans | `02-grooming/plan/` |
| Sprint demos | `03-execution/demos/` |
| Playtest, gate records | `03-execution/outputs/` |
| Launch checklist, comms | `04-launch/launch/` |
| TARS, retro | `04-launch/outputs/` |

Set frontmatter: `type`, `project: "[[proj-<slug>/index]]"`, `flc_step: flc-<id>` when applicable.

## FLC on-time rules

1. **Anchors required** — `flc.dev_start` and `flc.production` on hub before due dates are meaningful
2. **Update tracker** — mark step `done` only with evidence link
3. **Tasks for gates** — every Gate/Milestone gets a `company/tasks/` entry with `flc_step`
4. **Bidirectional links** — project ↔ stakeholders ↔ domain ↔ KPIs

Reference: `knowledge/execution/papaya-feature-lifecycle.md`

## Do not

- Create flat `proj-*.md` files at `company/projects/` root (deprecated)
- Skip `flc-tracker.md` on new projects
- File outputs only in chat — always write to phase folder
