---
type: daily
date: <% tp.date.now("YYYY-MM-DD") %>
week: <% tp.date.now("YYYY-[W]ww") %>
created: <% tp.date.now("YYYY-MM-DD") %>
updated: <% tp.date.now("YYYY-MM-DD") %>
---
# <% tp.date.now("dddd, MMMM D, YYYY") %>

## Visual summary

<!-- Mermaid or table: priorities, domain map, or week timeline -->


## Today's Plan

| Priority | Item | Domain / project |
|----------|------|------------------|
| 1 | | |
| 2 | | |
| 3 | | |

## Meetings

```dataview
LIST
FROM "company/meetings"
WHERE date = date("<% tp.date.now("YYYY-MM-DD") %>")
```

## Tasks Moved


## Decisions Made


## KPI Snapshot


## Blockers


## EOD Summary

