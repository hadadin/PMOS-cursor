# Cursor Automations — Ready to Register

These automations run the sync prompts on schedule via `cursor-backend-control` MCP's `create_automation`.

## To register (run once when Papaya MCP is connected):

### 1. Jira Sync (every 5 minutes)
```
Trigger: schedule / every 5 minutes
Action: run prompt from connectors/sync-prompts/sync-jira.md
```

### 2. Google Calendar Sync (every 15 minutes)
```
Trigger: schedule / every 15 minutes
Action: run prompt from connectors/sync-prompts/sync-calendar.md
```

### 3. Slack Sync (every hour)
```
Trigger: schedule / every 60 minutes
Action: run prompt from connectors/sync-prompts/sync-slack.md
```

### 4. Confluence Sync (daily at 6am)
```
Trigger: schedule / daily at 06:00
Action: run prompt from connectors/sync-prompts/sync-confluence.md
```

## Registration command (when ready):

Ask the Brain: "Register the 4 connector automations from connectors/automations.md"

The Brain will call `cursor-backend-control` MCP's `create_automation` for each.
