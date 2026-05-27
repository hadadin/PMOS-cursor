# MEMORY — Progressive Disclosure Router

**Read this first. Find what you need. Max 2 hops.**
Last updated: 2026-05-26

---

## Active Context (read every session)

- `meta/learned-heuristics.md` — compound behavior from past sessions
- `.cursor/rules/08-visual-communication.md` — **visual-first:** diagrams, frameworks, mental models before prose
- `atlas/active-projects.md` — current portfolio + phases + deadlines
- `meta/context-health.md` — drift signals, re-explanation count

---

## What Do You Need Right Now?

### Ingest something
→ Follow AGENTS.md "INGEST" protocol
→ Drop raw file in `raw/inbox/` or paste into chat

### Strategy work
→ `knowledge/strategy/`
→ Skills: `mastering-pm-strategy` `mastering-pm-roadmap`

### Discovery / research
→ `knowledge/discovery/`
→ Skills: `pm-opportunity` `opportunity-solution-tree`

### Designing a feature
→ `knowledge/design/`
→ Skills: `pm-feature-design` `ux-five-elements` `prd-v2`

### Running execution / delivery
→ `knowledge/execution/`
→ Skills: `pm-feature-development` `delivery-planning`

### Launching
→ `knowledge/launch/`
→ Skills: `pm-feature-launch` `delivery-launch`

### Retention / activation
→ `knowledge/retention/`
→ Skills: `ret-foundation` `ret-activation`

### Metrics / analytics
→ `knowledge/data/`
→ Skills: `mastering-pm-metrics` `analytics-strategy`

### Morning standup
→ Read last 7 dailies in `journal/day/`
→ Read `atlas/active-projects.md`
→ Read `company/tasks/` where `status: in-progress OR status: next`
→ Check `company/kpis/` for recent deltas

### Pull project context
→ Read `company/projects/proj-<slug>/index.md`
→ Check `flc-tracker.md` for FLC step status and due dates
→ Follow wikilinks ≤2 hops: meetings, KPIs, stakeholders, decisions, tasks
→ FLC reference: `knowledge/execution/papaya-feature-lifecycle.md`
→ Check phase folders (`01-conceptualization/` … `04-launch/`) for deliverables

### End of day
→ Write/update `journal/day/YYYY-MM-DD.md`
→ Run eod-rollup into current week

### Weekly tend (KB maintenance)
→ Review `meta/gaps.md` + `meta/proposed-amendments.md`
→ Merge approved amendments
→ Recompute `meta/orphans.md`
→ Refresh `atlas/` cross-cuts
→ Update `meta/context-health.md`

---

## Vault Zones

| Zone | Path | What's There |
|------|------|-------------|
| Schema | `AGENTS.md`, `MEMORY.md`, `.cursor/` | How Brain works |
| Raw | `raw/` | Immutable source artifacts |
| Wiki | `company/`, `journal/`, `knowledge/`, `atlas/` | LLM-owned compounding artifact |
| Meta | `meta/` | Self-improvement signals |
| Skills | `.cursor/skills/`, `skills/` | PM frameworks as specialized agents |
| Templates | `templates/` | Entity templates |
| Dashboard | `dashboard/` | Next.js web app |
| Connectors | `connectors/` | MCP-driven external integrations |

---

## Entity Schemas (quick reference)

Index tables: see `company/ENTITY-INDEX-SCHEMAS.md`. Rows = entity pages; columns = frontmatter.

**Stakeholder:** name, domain, subdomain, projects[], details, updated
**Project:** status, phase, domain, subdomain, owner, kpis[], stakeholders[], meetings[], tasks[], decisions[], deadline, flc{dev_start, production, tier, current_step}, updated

Project hub: `company/projects/proj-<slug>/index.md` + `flc-tracker.md`
FLC parts: `01-conceptualization/` | `02-grooming/` | `03-execution/` | `04-launch/`
Phase values: `conceptualization` | `grooming` | `execution` | `launch`
**Task:** title, assignee, project, flc_step, due, status, source, updated
**Meeting:** topic, project, participants[], action-items[], date, updated
**KPI:** name, current, goal, domain, subdomain, projects[], updated
**Domain:** name, owner, subdomains[], stakeholders[], projects[], kpis[], updated
**Decision:** claim (as title), alternatives[], reasoning, project, date, stakeholders[], status, updated

---

## Current Company: Papaya Gaming

**PM-owned domains** (see [[atlas/pm-owned-domains]]):
- [[domain-cx]] — support, vip
- [[domain-marketing]]
- [[domain-legal]]
- [[domain-push-notifications]]
- [[domain-user-management]] — registration, log-in

- `company/stakeholders/` — people directory
- `company/projects/` — active portfolio
- `company/kpis/` — metrics we track
