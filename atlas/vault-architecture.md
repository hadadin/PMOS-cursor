# Vault Architecture

## Three Layers
1. **Raw** (`raw/`) — immutable source artifacts; Brain reads, never modifies
2. **Wiki** (`company/`, `journal/`, `knowledge/`, `atlas/`) — LLM-owned, compounding artifact
3. **Schema** (`AGENTS.md`, `MEMORY.md`, `.cursor/rules/`, `.cursor/skills/`) — configuration

## Three Operations
1. **Ingest** — raw artifact enters → wiki notes created/updated
2. **Query** — question asked → deliverable produced → filed back to wiki
3. **Lint** — maintenance pass → contradictions/gaps/orphans addressed

## Four Failure Modes Defended Against
1. **Pollution** — provenance links to raw sources
2. **Distraction** — ≤2 hop budget, skill-specific read-first lists
3. **Confusion** — one-purpose skills and rules
4. **Clash** — contradictions logged, never silently resolved

## Entity Types
- Projects, Tasks, Meetings, KPIs, Stakeholders, Domains, Decisions

## Time Hierarchy
- Day → Week → Month → Quarter → Year (each rolls up to parent)
