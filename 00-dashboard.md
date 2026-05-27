# Dashboard

## Active Projects

```dataview
TABLE status, phase, flc.dev_start as "Dev start", flc.current_step as "FLC step", deadline, domain, updated
FROM "company/projects"
WHERE type = "project" AND status != "done" AND status != "archived"
SORT deadline ASC
```

## FLC Tasks (open)

```dataview
TABLE project, flc_step, due, status, assignee
FROM "company/tasks"
WHERE type = "task" AND flc_step AND status != "done"
SORT due ASC
```

## KPI Snapshot

```dataview
TABLE name, current, goal, domain, updated
FROM "company/kpis"
WHERE type = "kpi"
SORT domain ASC
```

## This Week's Meetings

```dataview
TABLE topic, project, participants, date
FROM "company/meetings"
WHERE type = "meeting" AND date >= date(today) - dur(7 days)
SORT date ASC
```

## Tasks Due Soon

```dataview
TABLE title, project, due, status, assignee
FROM "company/tasks"
WHERE type = "task" AND status != "done" AND due <= date(today) + dur(3 days)
SORT due ASC
```

## Recent Decisions

```dataview
TABLE project, date, status
FROM "company/decisions"
WHERE type = "decision"
SORT date DESC
LIMIT 10
```

## Last 7 Dailies

```dataview
LIST
FROM "journal/day"
SORT date DESC
LIMIT 7
```

## System Health

- Skills library: [[skills/_moc-skills|PM Skills Library]] (105 skills)
- Unprocessed inbox: check `raw/inbox/`
- Orphan notes: see [[meta/orphans]]
- Context health: see [[meta/context-health]]
