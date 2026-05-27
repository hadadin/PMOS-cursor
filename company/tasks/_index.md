# Tasks

```dataview
TABLE WITHOUT ID
  file.link as Name,
  assignee,
  project,
  flc_step,
  due,
  status,
  source,
  updated
FROM "company/tasks"
WHERE type = "task"
SORT due ASC
```

## By Status

### In Progress
```dataview
LIST
FROM "company/tasks"
WHERE type = "task" AND status = "in-progress"
SORT due ASC
```

### Next
```dataview
LIST
FROM "company/tasks"
WHERE type = "task" AND status = "next"
SORT due ASC
```

### Blocked
```dataview
LIST
FROM "company/tasks"
WHERE type = "task" AND status = "blocked"
```
