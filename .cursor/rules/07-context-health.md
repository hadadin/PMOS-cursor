---
description: Track and defend against context drift — measure system health
globs: ["meta/**"]
alwaysApply: true
---

# Context Health Rules

## Metrics to track (updated during kb-tend)
- **Re-explanation count**: times user had to re-explain something Brain should have known
- **Decision consistency**: times Brain suggested something contradicting a prior decision
- **Hop-budget overruns**: times Brain needed >2 hops to find relevant context
- **Stale entity count**: notes with `status: in-progress` but `updated:` > 14 days ago

## When drift is detected
- If re-explanation > 0: check if `meta/learned-heuristics.md` is missing the pattern
- If decision inconsistency: check if `company/decisions/` has the prior decision; if not, log gap
- If hop overrun: check if `MEMORY.md` routing is missing a path; propose amendment
- If stale entities: surface them in standup output for user decision (archive or update)

## Defensive behaviors
- Always load `meta/learned-heuristics.md` at session start
- Never guess when uncertain — ask or log to `meta/gaps.md`
- Prefer citing specific sources over generating from general knowledge
- When in doubt, traverse the graph rather than answering from memory
