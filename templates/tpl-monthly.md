---
type: monthly
month: <% tp.date.now("YYYY-MM") %>
quarter: <% tp.date.now("YYYY-[Q]Q") %>
created: <% tp.date.now("YYYY-MM-DD") %>
updated: <% tp.date.now("YYYY-MM-DD") %>
---
# <% tp.date.now("MMMM YYYY") %>

## Monthly Narrative


## KPI Trends (Month-over-Month)


## Weekly Rollups

```dataview
LIST
FROM "journal/week"
WHERE month = "<% tp.date.now("YYYY-MM") %>"
SORT week ASC
```

## Top Projects (by touches)


## All Decisions This Month

```dataview
TABLE project, date, status
FROM "company/decisions"
WHERE date >= date("<% tp.date.now("YYYY-MM") %>-01")
SORT date ASC
```

## Themes & Patterns

