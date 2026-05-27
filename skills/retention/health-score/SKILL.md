---
name: retention-health-score
description: |
  Design user health scoring systems for churn prediction. Produces health score definitions, risk tiers, intervention protocols, and monitoring dashboards.

  TRIGGERS: Use when building a churn prediction system, designing health scores, creating risk tiers, or planning proactive retention interventions.
topic: retention
subtopic: churn
output: Health score design, risk tiers, intervention protocols, monitoring plan
kb-source: PM-Knowledge-Base/09-User-Psychology/behavioral-design.md
---

# Health Score & Churn Prediction

> **One-liner**: Build a composite health score from behavioral signals, define risk tiers with intervention protocols, and create a monitoring system that turns lagging churn into a leading, actionable signal.

---

## When to Use

- Churn is reactive (you only know after users leave)
- Need proactive identification of at-risk users
- Building or improving a customer health scoring system
- Designing intervention protocols per risk tier
- Setting up retention monitoring dashboards

---

## Required Inputs

- **Churn definition**: What counts as churned (time window, behavior)
- **Behavioral data**: Login frequency, feature usage, session depth, support tickets
- **Current churn rate and trends**: Baseline metrics
- **Existing segmentation**: User segments, value tiers
- **Intervention capabilities**: Email, push, in-app, human outreach

---

## The Framework

### Step 1: Define Churn

Be specific:
- Time-based: "No login in 14 days"
- Behavior-based: "No core action in 7 days"
- Revenue-based: "No deposit in 30 days"

### Step 2: Identify Leading Indicators

Select 5–8 signals that correlate with retention:

| Signal | Example | Weight | Direction |
|--------|---------|--------|-----------|
| Login frequency | Sessions/week | High | ↓ = risk |
| Core action | Games played, items created | High | ↓ = risk |
| Feature breadth | Features used this week | Medium | ↓ = risk |
| Recency | Days since last session | High | ↑ = risk |
| Session depth | Time or actions per session | Medium | ↓ = risk |
| Support tickets | Tickets filed | Medium | ↑ = risk (frustration) |
| Payment activity | Deposits, purchases | High | ↓ = risk |

### Step 3: Build Composite Score

Weight and normalize signals into a 0–100 score.

### Step 4: Define Risk Tiers

| Tier | Score | Characteristics | Action |
|------|-------|-----------------|--------|
| Healthy | 80–100 | Active, engaged, core features | Nurture, upsell |
| At-risk | 40–79 | Declining engagement | Proactive outreach |
| Critical | 0–39 | Dormant or nearly churned | Win-back campaign |

### Step 5: Design Interventions

| Tier | Channel | Message Type | Timing |
|------|---------|-------------|--------|
| Healthy | In-app | Feature discovery, rewards | Weekly |
| At-risk | Push + email | Re-engagement, value reminder | Within 48h of drop |
| Critical | Email + human | Win-back offer, personal outreach | Within 24h |

### Step 6: Choose Prediction Approach

| Method | Data Maturity | Complexity | Start Here? |
|--------|-------------|-----------|-------------|
| Rule-based | Low | Low | Yes |
| Logistic regression | Medium | Medium | When data matures |
| Decision trees | Medium | Medium | For interpretability |
| Random forests | High | High | For accuracy |

---

## Output Template

```markdown
# Health Score Design: [Product]

## Churn Definition
- **Definition**: [Specific behavior + time window]
- **Current rate**: [X]% monthly
- **Trend**: [Improving / Stable / Worsening]

## Health Score Components

| Signal | Weight | Source | Calculation |
|--------|--------|--------|-------------|
| [Signal 1] | [%] | [Data source] | [How calculated] |
| [Signal 2] | [%] | [Data source] | [How calculated] |
| **Total** | 100% | — | Weighted composite |

## Risk Tiers

| Tier | Score Range | % of Users | Characteristics |
|------|-----------|-----------|-----------------|
| Healthy | 80–100 | [X]% | [Description] |
| At-risk | 40–79 | [X]% | [Description] |
| Critical | 0–39 | [X]% | [Description] |

## Intervention Protocols

| Tier | Trigger | Channel | Message | Owner | SLA |
|------|---------|---------|---------|-------|-----|
| At-risk | Score drops below 80 | [Channel] | [Message type] | [Team] | Within [X]h |
| Critical | Score drops below 40 | [Channel] | [Message type] | [Team] | Within [X]h |

## Action Thresholds

| Health Score | Automated Action | Human Action |
|-------------|-----------------|-------------|
| Drops to 79 | [Auto intervention] | None |
| Drops to 59 | [Auto + alert] | [PM reviews] |
| Drops to 39 | [Auto + escalate] | [CS outreach] |

## Monitoring Dashboard

| Metric | Cadence | Alert Threshold |
|--------|---------|----------------|
| Avg health score | Daily | < [X] |
| % in critical tier | Daily | > [X]% |
| Score migration | Weekly | [X]% moving down |
| Intervention response rate | Weekly | < [X]% |

## Prediction Approach
- **Current**: [Rule-based / ML model]
- **Rationale**: [Why this approach for current data maturity]
- **Graduation plan**: [When to move to next approach]

---

## ▲ Assumptions
- [Assumption]

## Next Actions
1. [Action]

## Open Questions
- [Question]

## Risks
- ⚠ [Risk]: [Mitigation]
```

---

## Related Frameworks

- [[churn-reduction]] — Five strategies to reduce churn once identified
- [[bullseye]] — Retention diagnosis framework
- [[retention-funnel]] — Funnel analysis for retention stages
- [[experiment-design]] — Testing intervention effectiveness
