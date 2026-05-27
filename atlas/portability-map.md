# Portability Map

**[PORTABLE]** = ships with any PM to any company. Keep forever.
**[TRANSIENT]** = replace when changing company or role.

## PORTABLE (keep)
- `AGENTS.md` — Brain system prompt
- `MEMORY.md` — routing structure (update entity sections)
- `.cursor/rules/` — all rules are universal
- `.cursor/skills/` — PM frameworks are portable
- `skills/` — Obsidian mirror of skills
- `knowledge/` — PM knowledge base (frameworks, not company-specific)
- `templates/` — entity templates
- `atlas/vault-architecture.md` — system design doc
- `atlas/portability-map.md` — this file
- `meta/` — structure portable, content resets
- `dashboard/` — app code is portable
- `connectors/config.yaml` — structure portable, values transient
- `bin/` — setup scripts
- `log.md` — structure portable, content resets

## TRANSIENT (replace when switching companies)
- `company/projects/` — Papaya projects
- `company/tasks/` — current tasks
- `company/meetings/` — meeting history
- `company/kpis/` — company metrics
- `company/stakeholders/` — people at this company
- `company/domains/` — company org structure
- `company/decisions/` — company-specific decisions
- `journal/` — time-bound to this role
- `raw/` — source artifacts from this company
- `atlas/active-projects.md` — auto-generated from transient data
- `atlas/hot-kpis.md` — auto-generated
- `atlas/recent-decisions.md` — auto-generated
- `atlas/stakeholder-map.md` — auto-generated
- `knowledge/confluence/` — company Confluence mirror
- `connectors/config.yaml` values — which channels/projects to sync

## When Switching Jobs
1. Archive `company/`, `journal/`, `raw/` into a dated folder
2. Reset `meta/` files (keep structure, clear content)
3. Clear `log.md` entries
4. Update `connectors/config.yaml` with new channels/projects
5. Re-authenticate Papaya MCP with new company credentials
6. Seed new `company/` with initial stakeholders, domains, projects
