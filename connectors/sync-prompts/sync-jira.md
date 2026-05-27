# Sync: Jira → Vault

## Recipe

1. Read `connectors/config.yaml` for Jira project list and mapping
2. Call Papaya MCP Jira tools to fetch recent tickets (updated since last sync)
3. For each ticket:
   - Check if `company/tasks/task-<issue-key>.md` exists
   - If exists: update frontmatter (status, assignee, due) if changed; bump `updated:`
   - If new: create task file with full frontmatter; link to mapped project
4. For each epic:
   - Check if mapped project exists in `company/projects/`
   - Update project status based on epic status
5. Persist raw MCP response to `raw/data/jira/<issue-key>.json`
6. Append to `log.md`: `## [YYYY-MM-DD] ingest/jira-sync | <N> tickets updated`

## Frontmatter mapping

```yaml
type: task
title: <Jira summary>
assignee: "[[person-<assignee-slug>]]"
project: "[[<mapped-project>]]"
due: <Jira due date>
status: <mapped status: To Do→backlog, In Progress→in-progress, Done→done, Blocked→blocked>
source: "jira:<issue-key>"
```

## Idempotency

File name includes the Jira issue key. Re-syncing the same ticket updates the existing file rather than creating a duplicate.
