---
name: design-service-blueprint
description: |
  Create service blueprints mapping frontstage and backstage operations for a service experience. Reveals failure points invisible to journey maps.

  TRIGGERS: Use when mapping operational processes behind a user experience, finding backstage failure points, aligning product and ops teams, or improving service reliability.
topic: design
subtopic: user-experience
output: Service blueprint with customer actions, frontstage, backstage, support processes, failure points
kb-source: PM-Knowledge-Base/03-Design/journey-maps-blueprints.md
---

# Service Blueprint

> **One-liner**: Map what users see (frontstage) and what happens behind the scenes (backstage) to find operational failure points that journey maps miss.

---

## When to Use

- Journey map is complete but you need to understand operational reality
- Finding why user experiences break (root cause is often backstage)
- Aligning product + ops + engineering on service delivery
- Planning a new service or redesigning an existing one
- Improving reliability or reducing support tickets

---

## Required Inputs

- **User journey map** (or customer actions list)
- **Known operational pain points**
- **Team roles involved** in delivering the service
- **Technical systems** supporting the flow
- **Customer feedback** about service failures

---

## The Framework

### Step 1: Map Customer Actions

Use the journey map as input. List what the user does at each stage.

### Step 2: Map Frontstage

For each customer action, what does the user see?
- UI elements, screens, notifications
- Emails, SMS, push notifications
- Human interactions (support, sales)

### Step 3: Draw the Line of Visibility

Everything above: user sees. Everything below: invisible to user.

### Step 4: Map Backstage

For each frontstage element:
- What internal actions support it?
- Who performs them?
- What handoffs happen between teams?

### Step 5: Map Support Processes

Systems, tools, and infrastructure:
- APIs, databases, third-party services
- Monitoring, logging, alerting
- Manual processes, spreadsheets, queues

### Step 6: Identify Failure Points

For each layer, where do things break?
- Severity (blocks user vs degrades experience)
- Frequency (daily vs rare)
- Detection (visible to user or silent failure)

---

## Output Template

```markdown
# Service Blueprint: [Service/Flow Name]

## Blueprint Layers

### Customer Actions
| Stage | Customer Action |
|-------|----------------|
| [Stage 1] | [What user does] |
| [Stage 2] | [What user does] |

### Frontstage (Visible to User)
| Stage | Touchpoint | Channel |
|-------|-----------|---------|
| [Stage 1] | [UI/email/notification] | [App/Web/Email] |

### ─── Line of Visibility ───

### Backstage (Invisible to User)
| Stage | Internal Action | Owner | Handoff To |
|-------|----------------|-------|-----------|
| [Stage 1] | [What happens internally] | [Team] | [Next team] |

### Support Processes
| Stage | System/Tool | Purpose | SLA |
|-------|------------|---------|-----|
| [Stage 1] | [API/DB/Service] | [What it does] | [Uptime/latency target] |

---

## Failure Point Analysis

| ID | Layer | Failure | Severity | Frequency | Detection | Impact |
|----|-------|---------|----------|-----------|-----------|--------|
| F1 | Backstage | [What breaks] | High/Med/Low | Daily/Weekly/Rare | Visible/Silent | [User impact] |
| F2 | Support | [What breaks] | High/Med/Low | Daily/Weekly/Rare | Visible/Silent | [User impact] |

---

## Improvement Opportunities

| Failure ID | Fix | Effort | Impact | Owner |
|-----------|-----|--------|--------|-------|
| F1 | [Proposed fix] | High/Med/Low | High/Med/Low | [Team] |

---

## ▲ Assumptions
- [Assumption]

## Next Actions
1. [Action]

## Open Questions
- [Question]
```

---

## Output Conventions

- Always include the Line of Visibility explicitly
- Failure points must have severity + frequency + detection method
- Every failure point should have a proposed fix (even if "investigate further")
- Mark silent failures specifically — they're the most dangerous
- End with: **Next Actions** + **Open Questions** + **Risks**

---

## Related Frameworks

- [[journey-map]] — Provides the customer actions layer
- [[bottleneck-diagnosis]] — Deep-dives into specific failure points
- [[info-routing]] — Designs communication for backstage coordination
- [[readiness-checklist]] — Uses blueprint to verify launch readiness
