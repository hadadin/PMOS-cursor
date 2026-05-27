---
name: team-raci
description: |
  Map team responsibilities using DRI assignments and RACI matrix.
  TRIGGERS: Use when starting a new project, onboarding a new team, or when ownership is unclear.
topic: execution
subtopic: planning
output: RACI matrix with DRI assignments, gap analysis, and kickoff agenda
kb-source: PM-Knowledge-Base/04-Development/development-playbook.md
---

# Team RACI & DRI Mapping

> **One-liner**: Make ownership explicit — assign a DRI to every activity and map who's Responsible, Accountable, Consulted, and Informed.

---

## When to Use

- Kicking off a new feature or project with cross-functional involvement
- Ownership confusion is causing delays or dropped balls
- New team members need clarity on who does what

---

## Required Inputs

- Team roster (names, roles, skills)
- Feature/project scope (what work needs to happen)
- External dependencies and partner teams
- Known capability gaps

---

## The Framework

### Step 1 — List Activities by Phase
Break the project into phases and list every activity:
- **Prep**: Research, specs, design, legal review
- **Execution**: Development, QA, integration, data work
- **Risk Management**: Monitoring, escalation, rollback planning
- **Launch**: Comms, monitoring, support readiness

### Step 2 — Assign RACI per Activity
For each activity, assign exactly one person per role:
- **R** (Responsible): Does the work
- **A** (Accountable): Makes the call, owns the outcome (only ONE per activity)
- **C** (Consulted): Input needed before action
- **I** (Informed): Needs to know after action

### Step 3 — Identify DRIs
Each major workstream gets one DRI (Directly Responsible Individual):
- DRI owns the outcome, not just the tasks
- DRI has authority to make decisions within their scope
- DRI escalates when blocked, doesn't wait

### Step 4 — Gap Analysis
- Where does no one have R or A? → Assign or escalate
- Where does someone have too many A's? → Redistribute
- Where is C overloaded? → Switch to I where possible

---

## Output Template

### RACI Matrix: [Project Name]

| Activity | Phase | R | A (DRI) | C | I |
|----------|-------|---|---------|---|---|
| [Activity] | Prep | [Name] | [Name] | [Name] | [Name] |
| [Activity] | Execution | [Name] | [Name] | [Name] | [Name] |

### DRI Summary

| Workstream | DRI | Decision Authority | Escalation Path |
|-----------|-----|-------------------|-----------------|
| [Stream] | [Name] | [Scope of decisions] | [Who to escalate to] |

### Gap Analysis

| Gap | Impact | Resolution | Owner | Due |
|-----|--------|-----------|-------|-----|
| [Gap] | [High/Med/Low] | Handle/Hybrid/Escalate | [Name] | [Date] |

### Kickoff Agenda
1. Project context and goals (5 min)
2. Walk through RACI — confirm ownership (15 min)
3. Surface gaps and resolve (10 min)
4. Agree on cadence and communication norms (5 min)

---

## Visual Output

Always produce a RACI matrix table and DRI summary table.

---

## Output Conventions

- Mark assumptions with ▲
- Mark risks with ⚠
- End with: Open Questions + Next 2 Actions
- Include confidence level (High / Medium / Low)
