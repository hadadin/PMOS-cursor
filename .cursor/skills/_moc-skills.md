---
type: moc
tags: [navigation, skills, pm-frameworks]
created: 2026-05-27
updated: 2026-05-27
status: active
---
# PM Skills Library

**105 atomic skills** that turn [[knowledge/_index|knowledge base]] frameworks into structured outputs. Cursor Brain loads from `.cursor/skills/` (mirror of this folder).

```mermaid
flowchart LR
  KB["knowledge/ — theory"] --> SK["skills/ — generators"]
  SK --> OUT["company/ — deliverables"]
  SK --> AG["AGENTS.md — routing"]
```

---

## Recently added

| Skill | Category | Use when |
|-------|----------|----------|
| [[skills/strategy/gist-framework/SKILL\|GIST Framework]] | Strategy | Goals → Ideas → Step-projects → Tasks; reject waterfall roadmaps |
| [[skills/execution/flc-gate-check/SKILL\|FLC Gate Check]] | Execution | Papaya FLC gates, deadlines, overdue steps |

---

## Quick paths

| I need to… | Start here |
|------------|------------|
| Plan iteratively (OKRs, not feature lists) | [[skills/strategy/gist-framework/SKILL\|GIST Framework]] |
| Set quarterly goals | [[skills/strategy/okr-loops/SKILL\|OKR Loops]] |
| Check Papaya FLC gates / due dates | [[skills/execution/flc-gate-check/SKILL\|FLC Gate Check]] |
| Validate an opportunity | [[skills/discovery/opportunity-validation/SKILL\|Opportunity Validation]] |
| Write a PRD | [[skills/design/prd/SKILL\|PRD]] |
| Morning standup | [[skills/session-orient/SKILL\|Session Orient]] + FLC gate check |
| Scope an MVP | [[skills/discovery/mvp-design/SKILL\|MVP Design]] |

**GIST + Papaya stack:** [[skills/strategy/gist-framework/SKILL|GIST]] defines the experiment → [[skills/execution/flc-gate-check/SKILL|FLC Gate Check]] enforces gates once in build.

---

## By category

| Folder | README | Skills |
|--------|--------|--------|
| `strategy/` | [[skills/strategy/README\|Strategy README]] | 10 — includes **GIST**, OKR, 4D roadmap, vision |
| `discovery/` | [[skills/discovery/INDEX\|Discovery INDEX]] | 11 |
| `design/` | — | 13 |
| `execution/` | — | 14 — includes **FLC Gate Check** |
| `launch/` | — | 7 |
| `growth/` | — | 11 |
| `retention/` | [[skills/retention/README\|Retention README]] | 11 |
| `data/` | — | 14 |
| `psychology/` | — | 3 |
| `comms/` | — | 10 |
| `workflows/` | — | 5 compound workflows |
| Root | — | `domain-router`, `session-orient`, `context-maintain`, `decision-log`, `pm-strategy-enhanced`, `pm-launch-enhanced` |

---

## Full catalog (auto-updated)

```dataview
TABLE WITHOUT ID
  file.link as Skill,
  name as "Skill ID",
  topic as Topic,
  subtopic as Subtopic
FROM "skills"
WHERE file.name = "SKILL"
SORT topic ASC, name ASC
```

▲ Requires Dataview plugin in Obsidian. If empty, browse folders under `skills/` directly.

---

## Strategy skills (detail)

| Skill | One-liner |
|-------|-----------|
| [[skills/strategy/gist-framework/SKILL\|GIST Framework]] | Goals (OKRs) → Ideas (hypotheses) → Step-projects (≤10w) → Tasks |
| [[skills/strategy/vision-narrative/SKILL\|Vision Narrative]] | Current → Transition → Future (2–3 year) |
| [[skills/strategy/product-strategy-map/SKILL\|Product Strategy Map]] | 6-dimension strategic position |
| [[skills/strategy/4d-roadmap/SKILL\|4D Roadmap]] | Strategy + Vision + Customer + Business lenses |
| [[skills/strategy/now-next-later/SKILL\|Now/Next/Later]] | Simple time-boxed roadmap |
| [[skills/strategy/okr-loops/SKILL\|OKR Loops]] | Set → Socialize → Execute → Review |
| [[skills/strategy/lever-dashboard/SKILL\|Lever Dashboard]] | Metrics that drive outcomes |
| [[skills/strategy/decision-architecture/SKILL\|Decision Architecture]] | Type 1 vs Type 2 authority |
| [[skills/strategy/international-expansion/SKILL\|International Expansion]] | Market entry playbook |
| [[skills/strategy/case-study-to-action/SKILL\|Case Study to Action]] | External learnings → roadmap |

---

## Related

- [[knowledge/_index]] — theory layer
- [[00-index]] — vault master index
- [[MEMORY]] — Brain routing (≤2 hops)
- [[AGENTS]] — INGEST / QUERY / LINT operations
