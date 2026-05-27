# Domains

```dataview
TABLE WITHOUT ID
  file.link as Name,
  owner,
  subdomains,
  stakeholders,
  projects,
  kpis,
  updated
FROM "company/domains"
WHERE type = "domain"
SORT name ASC
```
