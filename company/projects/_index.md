# Projects

```dataview
TABLE WITHOUT ID
  file.link as Name,
  status,
  phase,
  flc.dev_start as "Dev start",
  flc.production as Production,
  flc.current_step as "FLC step",
  domain,
  subdomain,
  deadline,
  updated
FROM "company/projects"
WHERE type = "project"
SORT deadline ASC
```
