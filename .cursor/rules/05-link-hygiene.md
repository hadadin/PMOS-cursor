---
description: Enforces graph integrity — bidirectional links, no orphans, updated timestamps
globs: ["company/**", "journal/**", "knowledge/**"]
alwaysApply: true
---

# Link Hygiene Rules

1. **Every new note must wikilink ≥1 existing entity.** Orphan notes don't compound.
2. **Bidirectional linking enforced.** When `[[project-X]]` references `[[kpi-Y]]`:
   - The KPI note's `projects:` frontmatter must include the project
   - Brain patches the reverse link automatically on every write
3. **`updated:` timestamp** in every entity's frontmatter, bumped on every touch
4. **`log.md` append** on every structural change (new entity, schema change, skill revision)
5. **`meta/orphans.md`** lists notes with zero inbound links — surfaced in dashboard
6. **Stable naming convention:**
   - Entity files: `<prefix>-<kebab-case-descriptor>.md` (proj-, kpi-, mtg-, person-, domain-, dec-)
   - Decision files: claim-style names that answer "is this relevant?" without opening
   - Example: `dec-drop-gamified-onboarding-because-empty-state-cta-wins.md`
7. **Never rename a file without updating all inbound wikilinks** to it
