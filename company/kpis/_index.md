# KPIs

```dataview
TABLE WITHOUT ID
  file.link as Name,
  current,
  goal,
  domain,
  subdomain,
  projects,
  updated
FROM "company/kpis"
WHERE type = "kpi"
SORT domain ASC
```
