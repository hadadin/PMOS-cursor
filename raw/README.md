# Raw — Immutable Source Artifacts

This folder contains the original, unmodified source materials that feed the wiki.

**Rules:**
- Brain reads from `raw/` but NEVER modifies files here
- Once a file is placed here, it is immutable — the historical record
- Every wiki note derived from a raw source carries a `source:` wikilink back to it in frontmatter
- Provenance is traceable: wiki claim → raw source

## Subfolders

- `inbox/` — unrouted captures awaiting Brain INGEST (the only folder that empties)
- `transcripts/` — meeting recordings/transcripts (tacit knowledge mine)
- `articles/` — web clippings, imported documents, Confluence mirrors
- `data/` — CSVs, analytics exports, BigQuery snapshots
- `screenshots/` — visual references
- `assets/` — images and attachments referenced by wiki notes
