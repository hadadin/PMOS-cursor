# Stakeholder Map

All people in the system with their domains and last interactions.

```dataview
TABLE WITHOUT ID
  file.link as Name,
  domain,
  subdomain,
  projects,
  details
FROM "company/stakeholders"
WHERE type = "stakeholder"
SORT domain ASC
```
