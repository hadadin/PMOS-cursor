# Meetings

```dataview
TABLE WITHOUT ID
  file.link as Name,
  topic,
  project,
  participants,
  action-items,
  date,
  updated
FROM "company/meetings"
WHERE type = "meeting"
SORT date DESC
```
