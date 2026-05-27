# PM-owned domains (Noam)

Cross-cut of product areas owned by [[person-noam-hadadi]]. Refreshed when domain map changes.

| Domain | Subdomains | Key stakeholders |
|--------|------------|------------------|
| [[domain-cx]] | support, vip | [[person-zvika-koren]] |
| [[domain-marketing]] | — | [[person-dan-hayoun]] |
| [[domain-legal]] | — | — |
| [[domain-push-notifications]] | — | — |
| [[domain-user-management]] | registration, log-in | [[person-ran-yechezkel]] |

```dataview
TABLE WITHOUT ID
  file.link as Name,
  subdomains,
  stakeholders,
  projects,
  kpis
FROM "company/domains"
WHERE type = "domain"
SORT name ASC
```
