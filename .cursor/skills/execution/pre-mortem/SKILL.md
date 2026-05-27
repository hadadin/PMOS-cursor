---
name: pre-mortem
description: |
  Run a pre-mortem: imagine the project has failed, then work backward to identify and prevent causes.
  TRIGGERS: Use before committing to a plan, before a major launch, or when stakes are high and failure would be costly.
topic: execution
subtopic: risk
output: Ranked failure mode list with preventive actions and owners
kb-source: PM-Knowledge-Base/04-Development/risk-management.md
---

# Pre-Mortem Analysis

> **One-liner**: Assume the project failed spectacularly — now figure out why, and prevent it.

---

## When to Use

- About to commit significant resources to a plan
- High-stakes launch where failure is expensive
- Team feels overconfident and risks aren't being surfaced

---

## Required Inputs

- Project plan or feature spec
- Team roster
- Known constraints and dependencies
- Launch timeline

---

## The Framework

### Step 1 — Set the Scene
"It's [launch date + 2 months]. The project has failed badly. What went wrong?"

### Step 2 — Silent Brainstorm (5 min)
Each team member writes failure causes independently. No discussion yet.
Categories to prompt thinking:
- **Technical**: Architecture broke, performance failed, integration issues
- **Scope**: Built the wrong thing, missed key use cases
- **People**: Key person left, team misaligned, skills gap
- **External**: Dependency missed deadline, legal blocked, market shifted
- **Process**: Communication broke down, decisions were delayed

### Step 3 — Share and Cluster
Go around the room. Group similar causes. Don't debate — collect.

### Step 4 — Score Each Failure Mode
| Factor | Scale |
|--------|-------|
| Likelihood | 1 (unlikely) → 5 (almost certain) |
| Impact | 1 (minor) → 5 (project-killing) |
| Detectability | 1 (obvious early) → 5 (hidden until too late) |

Risk Priority = Likelihood × Impact × Detectability

### Step 5 — Assign Preventive Actions
For top-scored items: What would have prevented this? Assign owner and deadline.

---

## Output Template

### Pre-Mortem: [Project Name]

**Scenario**: "It's [Date]. [Project] has failed. Here's what went wrong:"

| # | Failure Mode | Category | L | I | D | Priority | Preventive Action | Owner | Due |
|---|-------------|----------|---|---|---|----------|-------------------|-------|-----|
| 1 | [Failure] | [Cat] | [1-5] | [1-5] | [1-5] | [L×I×D] | [Action] | [Name] | [Date] |

### Top 3 Failure Modes — Deep Dive

**#1: [Failure Mode]**
- Why it would happen: [Root cause chain]
- Early warning signal: [What to watch for]
- Prevention plan: [Specific action]
- Contingency if it happens anyway: [Backup plan]

---

## Visual Output

Always produce a scored failure mode table sorted by priority score.

---

## Output Conventions

- Mark assumptions with ▲
- Mark risks with ⚠
- End with: Open Questions + Next 2 Actions
- Include confidence level (High / Medium / Low)
