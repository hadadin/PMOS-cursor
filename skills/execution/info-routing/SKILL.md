---
name: info-routing
description: |
  Design a communication plan using the 3-tier information filter (Strategic, Tactical, Operational).
  TRIGGERS: Use when setting up project communications, when stakeholders are overwhelmed or under-informed, or when starting a new initiative.
topic: execution
subtopic: communication
output: Communication plan with routing rules, cadence, and channel assignments
kb-source: PM-Knowledge-Base/04-Development/execution-management.md
---

# Information Routing (3-Tier Filter)

> **One-liner**: Route the right information to the right people at the right cadence — filter by Importance, Correctness, and Resolution needed.

---

## When to Use

- Setting up communication norms for a new project
- Stakeholders complaining about too many or too few updates
- Information is getting lost between teams

---

## Required Inputs

- Stakeholder list with roles
- Project phases and key milestones
- Available communication channels (Slack, email, meetings, docs)
- Reporting expectations from leadership

---

## The Framework

### Tier 1 — Strategic (Leadership)
- **What**: Decisions needed, major risks, milestone status
- **Cadence**: Weekly or bi-weekly
- **Format**: One-pager or async doc
- **Filter**: Only escalate if it needs a decision or is a material risk

### Tier 2 — Tactical (Cross-functional partners)
- **What**: Progress updates, dependency status, blockers
- **Cadence**: Weekly standup or async update
- **Format**: Status template (Green/Yellow/Red + key items)
- **Filter**: Include if it affects their work or timeline

### Tier 3 — Operational (Core team)
- **What**: Sprint details, daily blockers, technical decisions
- **Cadence**: Daily standup (async or sync)
- **Format**: 3-2-1 (3 done, 2 doing, 1 blocked)
- **Filter**: Everything relevant to day-to-day execution

### Routing Rules
For each piece of information, ask:
1. **Importance**: Does the audience need this to do their job? (Yes → route, No → skip)
2. **Correctness**: Is this verified enough to share at this tier? (Yes → share, No → verify first)
3. **Resolution**: Does this audience have the authority to resolve it? (Yes → escalate, No → route to someone who can)

---

## Output Template

### Communication Plan: [Project Name]

| Tier | Audience | Channel | Cadence | Format | Owner |
|------|----------|---------|---------|--------|-------|
| Strategic | [Names] | [Channel] | [Weekly/Bi-weekly] | One-pager | [PM] |
| Tactical | [Names] | [Channel] | [Weekly] | Status template | [PM] |
| Operational | [Names] | [Channel] | [Daily] | 3-2-1 | [TL] |

### Routing Decision Tree

| Information Type | Route To | Format | Example |
|-----------------|----------|--------|---------|
| Decision needed | Tier 1 | One-pager with options | "Need exec call on scope cut" |
| Blocker from dependency | Tier 2 | Direct message + status | "API team delayed 1 week" |
| Technical implementation detail | Tier 3 | Standup/PR | "Chose Redis over Postgres for cache" |
| Major risk materialized | Tier 1 + Tier 2 | Escalation brief | "Legal flagged compliance issue" |

### Escalation Paths

| Situation | Escalate To | Format | SLA |
|-----------|------------|--------|-----|
| [Situation] | [Person] | [How] | [Response time] |

---

## Visual Output

Always produce a tier routing table and escalation path matrix.

---

## Output Conventions

- Mark assumptions with ▲
- Mark risks with ⚠
- End with: Open Questions + Next 2 Actions
- Include confidence level (High / Medium / Low)
