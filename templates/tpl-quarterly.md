---
type: quarterly
quarter: <% tp.date.now("YYYY-[Q]Q") %>
year: <% tp.date.now("YYYY") %>
created: <% tp.date.now("YYYY-MM-DD") %>
updated: <% tp.date.now("YYYY-MM-DD") %>
---
# <% tp.date.now("[Q]Q YYYY") %>

## Quarterly Narrative


## KPI Trends (Quarter-over-Quarter)


## Monthly Rollups

```dataview
LIST
FROM "journal/month"
WHERE quarter = "<% tp.date.now("YYYY-[Q]Q") %>"
SORT month ASC
```

## Strategic Shifts


## Key Decisions


## Retrospective

