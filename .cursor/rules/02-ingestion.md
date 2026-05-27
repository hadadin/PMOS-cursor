---
description: Rules for the INGEST operation — processing raw artifacts into wiki notes
globs: ["raw/**", "company/**"]
alwaysApply: true
---

# Ingestion Rules

When processing any raw artifact (meeting transcript, article, data dump, paste):

1. Move the raw artifact to `raw/<type>/` — it becomes immutable from this point
2. Extract: claims, decisions, action items, KPI updates, stakeholder mentions, project references
3. For each extracted entity, create or update the corresponding wiki note in `company/`
4. Every wiki note derived from a raw source must carry `source: "[[raw/<path>]]"` in frontmatter
5. Add wikilinks bidirectionally — if note A references note B, note B must reference A
6. Bump `updated: YYYY-MM-DD` on every touched note
7. Append to root `log.md`: `## [YYYY-MM-DD] ingest | <descriptive title>`
8. If two notes contradict each other, log in `meta/contradictions.md` — never silently resolve
9. If you hit a gap ("we don't have info on X"), log in `meta/gaps.md`
10. Action items extracted from meetings → create task files in `company/tasks/` back-linked to the meeting
11. **Stakeholder updates:** set `domain`, `subdomain`, `projects`, and one-line `details` in frontmatter; patch domain `stakeholders:` and project `stakeholders:` in reverse
12. **Index columns** must match `company/ENTITY-INDEX-SCHEMAS.md` — tables are the source of truth for what to populate
