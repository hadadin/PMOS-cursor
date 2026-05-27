---
name: bottleneck-diagnosis
description: |
  Identify and resolve execution bottlenecks using type classification and Five Whys root cause analysis.
  TRIGGERS: Use when a project is stuck, velocity has dropped, or the same blocker keeps recurring.
topic: execution
subtopic: risk
output: Root cause analysis with bottleneck classification and resolution plan
kb-source: PM-Knowledge-Base/04-Development/execution-management.md
---

# Bottleneck Diagnosis

> **One-liner**: Classify what's slowing you down (New Complexity, Dependencies, or Missing Requirements), then Five-Whys to the root cause.

---

## When to Use

- Sprint velocity has dropped and the team can't explain why
- The same type of blocker keeps recurring across sprints
- A specific workstream is stuck and needs intervention

---

## Required Inputs

- Description of the bottleneck or symptom
- Recent sprint data (velocity, blockers, carryover)
- Team structure and current workload
- Timeline pressure

---

## The Framework

### Step 1 — Classify the Bottleneck Type

| Type | Pattern | Example |
|------|---------|---------|
| **New Complexity** | Scope grew mid-sprint; technical unknowns surfaced | "Auth integration is more complex than estimated" |
| **Dependencies** | Waiting on another team, service, or approval | "Can't test until API team deploys v2" |
| **Missing Requirements** | Spec is ambiguous; edge cases undefined; acceptance criteria unclear | "We don't know what happens when user has no payment method" |

### Step 2 — Five Whys

Start with the symptom. Ask "Why?" five times to reach the root cause.

1. Why is [symptom] happening?
2. Why is [answer 1] the case?
3. Why is [answer 2] the case?
4. Why is [answer 3] the case?
5. Why is [answer 4] the case? → **Root cause**

### Step 3 — Determine Resolution

| Root Cause Type | Resolution Approach |
|----------------|-------------------|
| Process gap | Change the process (add a step, remove friction) |
| Knowledge gap | Spike, research, or consult an expert |
| Resource gap | Reprioritize, add capacity, or reduce scope |
| External dependency | Negotiate, escalate, or build a workaround |

### Step 4 — Prevent Recurrence
- What systemic change prevents this class of bottleneck from recurring?
- Add to team retro actions if it's a pattern

---

## Output Template

### Bottleneck Diagnosis: [Description]

**Classification**: New Complexity / Dependencies / Missing Requirements

**Five Whys Analysis**:
1. Why? → [Answer]
2. Why? → [Answer]
3. Why? → [Answer]
4. Why? → [Answer]
5. Why? → **Root cause: [Answer]**

**Resolution Plan**:

| Action | Type | Owner | Due | Expected Impact |
|--------|------|-------|-----|-----------------|
| [Action] | Process/Knowledge/Resource/External | [Name] | [Date] | [Impact] |

**Recurrence Prevention**: [Systemic change to prevent this class of bottleneck]

---

## Visual Output

Always produce a Five Whys chain and resolution action table.

---

## Output Conventions

- Mark assumptions with ▲
- Mark risks with ⚠
- End with: Open Questions + Next 2 Actions
- Include confidence level (High / Medium / Low)
