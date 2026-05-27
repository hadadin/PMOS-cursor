# Sync: Slack → Vault

## Recipe

1. Read `connectors/config.yaml` for allowlisted channels
2. Call Papaya MCP Slack tools to fetch messages since last sync for each channel
3. For each batch of messages:
   - Write raw transcript to `raw/transcripts/slack/<channel>/<date>.md`
   - Run Brain INGEST on the transcript:
     - Extract decisions, action items, claims, stakeholder mentions
     - Create/update relevant wiki notes in `company/`
     - Link to source channel transcript
4. Add `source: "slack:<channel>:<timestamp>"` to each derived note
5. Append to `log.md`: `## [YYYY-MM-DD] ingest/slack-sync | <channel>: <N> messages, <M> items extracted`

## Privacy

- Only channels with `opt_in: true` in config.yaml are synced
- DMs are never synced unless explicitly added to the allowlist
- Raw transcripts are stored locally (never leave the machine)
