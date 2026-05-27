# Hot KPIs

KPIs that are off-track or recently changed significantly. Refreshed during kb-tend.

```dataview
TABLE name, current, goal, domain, updated
FROM "company/kpis"
WHERE type = "kpi"
SORT updated DESC
```
