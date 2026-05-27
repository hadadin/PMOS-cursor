---
name: launch-comms
description: |
  Create a post-launch communications plan mapping audiences to objectives and channels.
  TRIGGERS: Use when planning how to communicate about a launched feature to internal teams, executives, and external stakeholders.
topic: launch
subtopic: launch
output: Communications matrix (Audience × Objective × Channel × Cadence) with templates
kb-source: Product Delivery course (Module 4)
---

# Post-Launch Communications Plan

> **One-liner**: Map every audience to their communication need — Educate, Learn, Influence, or Decide — and deliver through the right channel at the right cadence.

---

## When to Use

- Feature is launching and multiple audiences need different messages
- Leadership, dependency teams, and core team all need updates but different ones
- Post-launch period requires structured communication (not ad hoc Slack messages)

---

## Required Inputs

- All audiences (core team, dependency teams, executives, customers)
- Objectives per audience (what do they need from you?)
- Available channels (Slack, email, meeting, dashboard, docs)
- Cadence constraints (exec availability, team meeting schedule)

---

## The Framework

### Audience × Objective Matrix

For each audience, define ONE primary objective:

| Objective | What It Means | Example |
|-----------|--------------|---------|
| **Educate** | They need to understand what shipped and what changed | Support team needs to handle new tickets |
| **Learn** | You need their input or feedback | Dependency team's perspective on integration |
| **Influence** | You need them to take action or change behavior | Marketing to update campaigns |
| **Decide** | They need to make a call based on results | Exec deciding on next phase investment |

### Three Audience Groups

**Core Team** (built the feature)
- Objective: Learn (from launch data) + Decide (iteration)
- Cadence: Daily in first week, then weekly
- Channel: Dedicated Slack channel + standup

**Dependency Teams** (impacted by the feature)
- Objective: Educate (what changed) + Learn (their feedback)
- Cadence: Day 1 notification, then weekly sync for 2-4 weeks
- Channel: Async update + optional sync

**Executive / Leadership**
- Objective: Decide (invest more, iterate, or move on)
- Cadence: Week 1 summary, then bi-weekly until decision
- Channel: Minto Pyramid pre-read + brief meeting
- Format: Situation → Complication → Resolution → Bottom Line

---

## Output Template

### Post-Launch Comms Plan: [Feature Name]

**Communications Matrix**:

| Audience | Objective | Channel | Cadence | Owner | First Send |
|----------|-----------|---------|---------|-------|-----------|
| Core team | Learn + Decide | Slack + standup | Daily → Weekly | [PM] | Day 1 |
| [Dep team] | Educate + Learn | Async doc + sync | Weekly × 4 wks | [PM] | Day 1 |
| [Exec] | Decide | Pre-read + meeting | Week 1, then bi-weekly | [PM] | Week 1 |
| [Support] | Educate | Training doc + FAQ | Day 0 (pre-launch) | [Support lead] | Day 0 |
| [Marketing] | Influence | Brief + channel update | Day 1 | [Mktg lead] | Day 1 |

**Templates**:

**Executive Update (Minto Pyramid)**:
- Situation: [Feature X launched on Date to Y% of users]
- Complication: [Key early signal or challenge]
- Resolution: [What we're seeing and what it means]
- Bottom Line: [Recommendation and ask]

**Dependency Team Notification**:
- What shipped: [One sentence]
- What changed for your team: [Specifics]
- Action needed from you: [If any]
- Questions? Contact: [Name]

**Core Team Day 1 Summary**:
- Deployment status: [Clean / Issues]
- First metrics: [Key numbers]
- Known issues: [List]
- Next standup: [Time]

---

## Visual Output

Always produce an Audience × Objective communications matrix.

---

## Output Conventions

- Mark assumptions with ▲
- Mark risks with ⚠
- End with: Open Questions + Next 2 Actions
- Include confidence level (High / Medium / Low)
