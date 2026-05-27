# Learned Heuristics

Compounding patterns Brain notices about the user and the work. **Loaded into context at every session start** so behavior compounds across sessions instead of resetting.

---

## User preferences
- **Visual-first:** Noam understands and explains better with diagrams, tables, frameworks, and mental models — always lead with these, not prose walls
- Every deliverable needs at least one visual (mermaid, matrix, or named framework filled in)
- Name frameworks explicitly (OST, RICE, Decision Hill, etc.) and show the structure
- One-pagers under 400 words of *prose* unless asked for depth — visuals don't count toward the limit
- Default to action over analysis — bias toward "what should I do?" over "what could I do?"
- Challenge assumptions directly; don't soften feedback

## Company patterns
- Papaya Gaming: mobile gaming company
- "EOQ" resolves to the last business day of the current quarter

## Workflow patterns
- Morning standup is the first interaction of the day
- Meeting transcripts are the highest-leverage ingest source (tacit knowledge)
- Decisions should always capture alternatives considered, not just the choice made
- **FLC gate reminders:** Every project tracks against Papaya FLC (`flc-tracker.md`). Brain runs `flc-gate-check` on standup and project work — surfaces overdue steps, gates due ≤7d, and blocked approvals. Set `flc.dev_start` + `flc.production` to unlock absolute due dates.
