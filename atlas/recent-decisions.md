# Recent Decisions

Last 30 days of decisions. Refreshed during kb-tend.

```dataview
TABLE project, date, status
FROM "company/decisions"
WHERE type = "decision"
SORT date DESC
LIMIT 20
```
