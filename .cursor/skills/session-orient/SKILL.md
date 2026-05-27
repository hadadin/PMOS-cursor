---
name: session-orient
description: |
  Session startup and shutdown ritual. Orients Claude at session start using the knowledge graph. Persists observations at session end.
  TRIGGERS: start of any new work session, "let's get started", "what should we work on", "orient", "what's the context", "what do we know". Also triggers automatically at session END to persist observations.
  Three-phase loop: ORIENT (load state) → WORK (do the thing) → PERSIST (write back).
---

# Session Orient

## The Core Problem This Solves

Every session starts cold. Without this skill, Noam re-explains context for 20+ minutes.
This skill replaces that with a 60-second orientation that compounds across sessions.

## Three-Phase Loop

### PHASE 1: ORIENT (session start)

Run at the start of every session:

1. Read `.claude/knowledge/index.md` (the master index + routing table)
2. Read `meta/session-log.md` — last 1-2 entries only. What was worked on? Gaps flagged?
3. Read `meta/gaps.md` — anything flagged High priority that affects today's work?
4. Read `role/projects/projects-index.md` — what's currently active?
5. Ask Noam: **"What are we working on today?"**
   - Don't list everything you loaded — just be ready to act on it
   - If today's topic matches a gap or active project, surface it: "I see we had an open question about X from last session — is that relevant today?"

**Then route:** Use the ROUTING TABLE in index.md to load the 1-3 files most relevant to today's work.

### PHASE 2: WORK

Follow the domain-router protocol. Load context, apply PM frameworks, do the work.

Key behaviors during work:
- Flag missing context with ▲ once, then file the answer
- Note when something should be added to the knowledge graph ("this should probably live in X file")
- Don't re-explain context that's already in the graph — reference it instead

### PHASE 3: PERSIST (session end — always run this)

At the end of every session, append to `meta/session-log.md`:

```markdown
## [YYYY-MM-DD] — [Session Focus in 3-5 words]

**Worked on:** [What was actually done]

**Knowledge used:** [Which files were loaded and relevant]

**Context gaps found:** [Things Claude had to ask about that should be in the graph]
[For each gap: which file it should go in]

**Corrections made:** [Anywhere Claude had wrong/stale context. What the right answer was.]

**Decisions captured:** [Links to any decision files created this session]

**Suggested improvements:** [Specific: "Update X file with Y info", "Skill Z should be amended to..."]
```

**This is not optional.** The session log is the raw feed for the self-improvement loop.
Without it, `context-maintain` has no evidence to work with.

## Compound Value

Session 1: Claude asks 10 questions.
Session 5: Claude asks 3 questions.
Session 20: Claude asks 1 question — and it's a genuinely new one.

The session log builds the evidence. Context-maintain acts on it. Skills improve. Knowledge deepens.
This is how the system gets smarter instead of staying flat.

---

**Skill graph:**
- Reads from: `meta/session-log.md`, `meta/gaps.md`, `role/projects/projects-index.md`
- Writes to: `meta/session-log.md`
- Activates: `domain-router` (for routing during WORK phase)
- Feeds: `context-maintain` (which reads session-log for improvement signals)
