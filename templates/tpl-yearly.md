---
type: yearly
year: <% tp.date.now("YYYY") %>
created: <% tp.date.now("YYYY-MM-DD") %>
updated: <% tp.date.now("YYYY-MM-DD") %>
---
# <% tp.date.now("YYYY") %>

## Annual Narrative


## KPI Year-in-Review


## Quarterly Rollups

```dataview
LIST
FROM "journal/quarter"
WHERE year = "<% tp.date.now("YYYY") %>"
SORT quarter ASC
```

## Major Milestones


## Key Decisions


## Lessons Learned

