# Project template (FLC-aware)

**Use the scaffold script:**

```bash
bin/new-project.sh proj-<slug> "Human Title"
```

This creates:

```
company/projects/proj-<slug>/
├── index.md
├── flc-tracker.md
├── 01-conceptualization/{research,spec,outputs}/
├── 02-grooming/{plan,outputs}/
├── 03-execution/{demos,outputs}/
└── 04-launch/{launch,outputs}/
```

Manual copy source: `templates/tpl-project/`

After create:
1. Set `flc.dev_start` + `flc.production` on hub
2. `bin/flc-dates.sh DEV_START PRODUCTION` → update tracker due column
3. Bidirectional links to domain, stakeholders, KPIs

Reference: [[company/projects/README]] · [[knowledge/execution/papaya-feature-lifecycle]]
