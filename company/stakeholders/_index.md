# Stakeholders

Each row is a stakeholder page. Stakeholders map to a **domain** + **subdomain** and the **projects** you work on together.

```dataview
TABLE WITHOUT ID
  file.link as Name,
  domain,
  subdomain,
  projects,
  details
FROM "company/stakeholders"
WHERE type = "stakeholder"
SORT name ASC
```
