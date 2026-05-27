# Sync: Google Calendar → Vault

## Recipe

1. Read `connectors/config.yaml` for calendar IDs and sync window
2. Call Papaya MCP Calendar tools to fetch events in the sync window
3. For each event:
   - Check if `company/meetings/mtg-<date>-<slug>.md` exists
   - If new: create meeting note with:
     - `topic:` from event title
     - `participants:` from attendees (resolve to `[[person-*]]` wikilinks where possible)
     - `date:` from event start
     - `project:` (inferred from event title keywords or left blank)
   - If updated: update time/participants/title
4. Add `source: "google-calendar:<event-id>"` to frontmatter
5. Persist raw event data to `raw/data/calendar/<event-id>.json`
6. Append to `log.md`: `## [YYYY-MM-DD] ingest/calendar-sync | <N> events synced`

## Notes

- Future events create stub meeting notes (filled in after the meeting happens)
- Past events without a transcript get a "needs transcript" tag
- Attendees are matched against `company/stakeholders/` by name
