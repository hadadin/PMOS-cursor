# Decisions

Every decision with alternatives considered and reasoning attached. File names are claims.

```dataview
TABLE WITHOUT ID
  file.link as Name,
  project,
  date,
  status,
  stakeholders,
  updated
FROM "company/decisions"
WHERE type = "decision"
SORT date DESC
```
