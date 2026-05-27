---
name: domain-router
description: |
  Context routing skill — always active for PM work. Reads .claude/knowledge/index.md and loads relevant domain context before any task runs. Routes to stable knowledge (pm-craft, me) or swappable role context (company, domains, team, projects, decisions) based on what the task needs.
  TRIGGERS: any PM task, product decision, Papaya-related work, stakeholder mentions (Zvika, Daniel, Uri, Goni, Itay, etc.), domain mentions (CX, push, marketing, legal, user management), or phrases like "knowledge graph", "what do we know about", "check the context".
  Do NOT trigger for: pure casual conversation with no PM/Papaya context needed.
---

# Domain Router

## What This Does

Bridges PM process skills with the knowledge graph.
Ensures the right context loads BEFORE any task — not after being asked.

## Protocol

### Step 1: Load Master Index
Read: `.claude/knowledge/index.md`
This file contains: the routing table, session protocol, self-improvement loop, and skill graph map.
**Follow the SESSION PROTOCOL embedded in that file.**

### Step 2: Route to the Right Files

Follow the ROUTING TABLE in index.md. Load 1-3 files max.

**Progressive disclosure:** Index → Summary → Detail. Stop when you have enough.
Never dump all knowledge into context at once. Load only what the task needs.

### Step 3: Proceed

Activate the relevant process skill (prd, pm-strategy, pm-validation, etc.)
with the loaded context already in place. The context IS the value.

### Step 4: Persist

At session end, follow the PERSIST protocol in index.md.
Append to `meta/session-log.md`.

## Gap Protocol

If context is missing from the graph:
1. Flag with ▲
2. Ask Noam once
3. File the answer in the appropriate knowledge file
4. Note in session log: "Context gaps found"

## Knowledge Graph Root

`.claude/knowledge/` — all knowledge lives here.

---

**Skill graph:** This skill + `papaya-work` form the context layer.
`papaya-work` = master identity. `domain-router` = task-level routing.
All process skills (prd, pm-strategy, pm-validation, etc.) build on top.
