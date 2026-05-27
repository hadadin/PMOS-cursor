---
name: decision-log
description: |
  Decision capture skill. Logs meaningful decisions as structured records in the knowledge graph.
  TRIGGERS: "we decided", "I decided", "let's go with", "the decision is", "log this decision", "capture this", or whenever a meaningful product/strategic decision is made during a session.
  Creates: role/decisions/YYYY-MM-DD-title.md + updates decisions-index + optionally appends to me/episodic-memory.
  Do NOT trigger for: minor task choices, stylistic preferences, or reversible micro-decisions.
---

# Decision Log

## Purpose

Decisions are the judgment layer. Log them in real-time, not retroactively.
Memory of reasoning degrades fast. This skill closes the loop while context is fresh.

## When to Trigger

Trigger automatically when Noam says (or implies):
- "We decided to..."
- "Let's go with X"
- "The call is..."
- "I'm going to..."
- Any meaningful product, technical, or strategic decision

When in doubt: better to log and delete than to lose the context.

## Protocol

### Step 1: Capture While Hot
Ask Noam to confirm 3 things (if not already stated):
1. What was decided?
2. What alternatives were considered?
3. What's the reasoning?

### Step 2: Create the Decision Record
Create: `role/decisions/YYYY-MM-DD-[kebab-title].md`

Use this template:
```markdown
---
date: YYYY-MM-DD
domain: [cx|marketing|legal|user-management|push-notifications|cross-cutting|company]
status: active
stakeholders: []
confidence: High | Medium | Low
---

# [Decision — written as a claim, not a category]
# e.g. "We chose to rate-limit push to 3/day to protect disable rate"
# NOT "Push notification frequency decision"

## Context
[Why this decision was needed. What situation triggered it.]

## Decision
[What was decided. Specific and unambiguous.]

## Alternatives Considered
1. [Option A] — not chosen because [reason]
2. [Option B] — not chosen because [reason]

## Reasoning
[Why this option. What made it right given the constraints.]

## Expected Outcome
[What we expect to see. Measurable if possible. With timeframe.]

## Actual Outcome
▲ [Fill this in retroactively. Flag if not filled after 30 days.]
```

### Step 3: Update the Index
Append to `role/decisions/decisions-index.md`:
`[YYYY-MM-DD] | [domain] | [[decisions/filename|Title]] | active`

### Step 4: Episodic Memory Check
Ask: Is this decision relevant across roles (not just Papaya)?
- If yes: append the learning to `me/episodic-memory.md`
- If no: role-specific only

### Step 5: Log in Session
Add to session log entry under "Decisions captured": link to the decision file.

## The "Actual Outcome" Follow-Up

The decision record is incomplete until the outcome is filled in.
`context-maintain` will flag decisions older than 30 days with no outcome.
This creates the feedback loop: decision → outcome → learning.

---

**Skill graph:** Feeds into `me/episodic-memory.md` (stable layer) and `role/decisions/` (swappable).
Works alongside `session-orient` (which persists session state) and `context-maintain` (which surfaces unfilled outcomes).
