---
type: weekly
week: <% tp.date.now("YYYY-[W]ww") %>
month: <% tp.date.now("YYYY-MM") %>
created: <% tp.date.now("YYYY-MM-DD") %>
updated: <% tp.date.now("YYYY-MM-DD") %>
---
# Week <% tp.date.now("ww") %> — <% tp.date.now("MMM D") %> to <% tp.date.now("MMM D", 6) %>

## Weekly Narrative


## KPI Deltas (Week-over-Week)


## Top Movements


## Daily Notes

```dataview
LIST
FROM "journal/day"
WHERE week = "<% tp.date.now("YYYY-[W]ww") %>"
SORT date ASC
```

## Decisions This Week

```dataview
LIST
FROM "company/decisions"
WHERE date >= date("<% tp.date.now("YYYY-MM-DD", 0, tp.date.now("YYYY-MM-DD"), "dddd") %>") AND date <= date("<% tp.date.now("YYYY-MM-DD") %>")
SORT date ASC
```

## Tasks Completed


## Tasks Created


## Themes & Observations

