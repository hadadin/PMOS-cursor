# PM OS — Product Manager Operating System

An end-to-end AI operating system for product managers. Three layers:

- **Brain** — Cursor agent that ingests, queries, and maintains a knowledge graph
- **Company** — Structured markdown entities (projects, tasks, meetings, KPIs, stakeholders, decisions)
- **Skills** — 105 PM frameworks as specialized agent skills — [[skills/_moc-skills|PM Skills Library]]

## Quick Start

```bash
# 1. Clone
git clone <repo-url> ~/Cursor\ PM\ OS
cd ~/Cursor\ PM\ OS

# 2. Setup
chmod +x bin/setup.sh && bin/setup.sh

# 3. Open in Cursor (Brain activates)
# 4. Open same folder as Obsidian vault (graph renders)
# 5. Start dashboard (no terminal)
# Mac: double-click bin/PM OS Dashboard.app
# Win: double-click bin/windows/PM OS Dashboard.vbs
# See bin/LAUNCHERS.md
```

## How It Works

1. **Ingest** — Drop meeting transcripts, articles, data into `raw/inbox/`. Brain processes them into structured wiki notes.
2. **Query** — Ask "what should I do today?" or "pull context on Project X". Brain traverses the graph and produces a deliverable.
3. **Lint** — At EOD/EOW/EOM, Brain rolls up notes and maintains system health.

Every output files back to the wiki. Knowledge compounds.

## New project

```bash
bin/new-project.sh proj-my-feature "My Feature Title"
bin/flc-dates.sh 2026-07-01 2026-09-15   # compute FLC due dates
```

See `company/projects/README.md` for the full FLC folder structure.

## Structure

```
AGENTS.md            # Brain system prompt
MEMORY.md            # <200-line routing index
.cursor/rules/       # Always-on agent behaviors
.cursor/skills/      # 105 PM framework skills — see skills/_moc-skills.md
skills/              # Obsidian-browsable mirror + [[skills/_moc-skills|PM Skills Library]]
raw/                 # Immutable source artifacts
company/             # Wiki entities (projects, tasks, meetings, KPIs, etc.)
                     #   projects: proj-<slug>/index.md + flc-tracker + 4 FLC phase folders
journal/             # Day → Week → Month → Quarter → Year hierarchy
knowledge/           # PM frameworks reference (110 files)
atlas/               # Maps-of-content + cross-cuts
meta/                # Self-improvement signals
dashboard/           # Next.js web app (localhost:3000)
connectors/          # MCP-driven external integrations
templates/           # Entity templates for Obsidian
```

## Setup on a New Machine

1. Clone this repo
2. Run `bin/setup.sh` (installs dashboard deps, validates structure)
3. Open folder in Cursor → Brain activates via AGENTS.md + .cursor/rules/
4. Open same folder as vault in Obsidian → install Dataview, Templater, Periodic Notes
5. `cd dashboard && npm run dev` → dashboard at localhost:3000

## Portability

- **[PORTABLE]** — Brain, skills, knowledge, dashboard code, templates, rules (keep forever)
- **[TRANSIENT]** — Company data, journal, raw artifacts (swap when changing companies)

See `atlas/portability-map.md` for the full breakdown.
