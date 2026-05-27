# Sync: Confluence → Vault

## Recipe

1. Read `connectors/config.yaml` for Confluence space list and mapping
2. Call Papaya MCP Confluence tools to list pages in each space (updated since last sync)
3. For each page:
   - Convert content to markdown
   - Write to `knowledge/confluence/<space>/<page-slug>.md`
   - Add frontmatter: `type: reference`, `source: "confluence:<space>:<page-id>"`, `updated:`
4. Persist raw response to `raw/data/confluence/<page-id>.json`
5. Append to `log.md`: `## [YYYY-MM-DD] ingest/confluence-sync | <N> pages updated in <space>`

## Notes

- Confluence pages are read-only mirrors — Brain does not modify them
- They are treated as KB source material (can be referenced by wiki notes)
- Stale pages (deleted in Confluence) are moved to `_archive/`
