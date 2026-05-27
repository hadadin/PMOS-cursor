# Active Projects

Pre-computed cross-cut refreshed by Brain during rollup/kb-tend. O(1) pull for standup.

```dataview
TABLE status, phase, flc.dev_start as "Dev start", flc.current_step as "FLC step", deadline, domain, updated
FROM "company/projects"
WHERE type = "project" AND (status = "in-progress" OR status = "at-risk" OR status = "blocked")
SORT deadline ASC
```
