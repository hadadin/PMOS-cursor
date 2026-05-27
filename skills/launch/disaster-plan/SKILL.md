---
name: disaster-plan
description: |
  Plan responses to post-launch failure modes with severity grading, corrective strategies, and trigger metrics.
  TRIGGERS: Use before a high-risk launch, when building incident response protocols, or when things go wrong post-launch.
topic: launch
subtopic: launch
output: Failure mode grid with severity classification, corrective strategies, trigger metrics, and owners
kb-source: Product Delivery course (Module 4)
---

# Post-Launch Disaster Plan

> **One-liner**: Plan for what goes wrong before it goes wrong — map failure modes, define trigger metrics, and pre-assign corrective actions.

---

## When to Use

- Before any launch with meaningful user or business risk
- When building the "what if" section of a launch plan
- When early negative signals emerge post-launch and you need a structured response

---

## Required Inputs

- Feature risk profile (technical, UX, business, regulatory)
- Likely failure modes (brainstorm with eng and design)
- Available corrective actions (feature flags, rollback capability, hotfix SLA)
- Trigger metrics and thresholds
- Regulatory or security constraints

---

## The Framework

### Failure Mode Classification

Map each failure mode on two dimensions:

| | Low Difficulty to Fix | High Difficulty to Fix |
|---|---|---|
| **High Severity** | Fix immediately (optimize in place) | Throttle or rollback |
| **Low Severity** | Queue for next sprint | Accept and monitor |

### Corrective Strategies

| Strategy | When to Use | Speed | Risk |
|----------|------------|-------|------|
| **Optimize in place** | Bug is clear, fix is small, users can tolerate | Fast (hours) | Low |
| **Throttle** | Reduce exposure while investigating | Fast (minutes via feature flag) | Low |
| **Temporarily block** | Specific user segment is badly affected | Medium (hours) | Medium |
| **Rollback** | Broad negative impact, no quick fix | Medium (depends on deploy) | High (lost progress) |

### Trigger Metrics

For each failure mode, define:
- **Metric**: What to watch (crash rate, error rate, conversion drop, support tickets)
- **Threshold**: At what level do you act? (absolute or relative to baseline)
- **Window**: How long must the metric exceed threshold before triggering? (avoid false positives)
- **Owner**: Who monitors and who decides?

### Gear Selection (Post-Launch Operating Mode)

Based on early signals, select your operating gear:

| Gear | Signal | Posture | Focus |
|------|--------|---------|-------|
| **Accelerate** | Metrics exceeding targets | Invest more, extend | Growth and optimization |
| **Improve** | Metrics positive but below target | Iterate on specific levers | Fix identified issues |
| **Restart** | Concept is right but execution failed | Go back to design | Redesign key flows |
| **Wind Down** | Feature isn't working and isn't fixable | Remove gracefully | Minimize damage, learn |

---

## Output Template

### Disaster Plan: [Feature Name]

**Failure Mode Grid**:

| # | Failure Mode | Severity | Fix Difficulty | Corrective Strategy | Trigger Metric | Threshold | Owner |
|---|-------------|----------|---------------|---------------------|---------------|-----------|-------|
| 1 | [Mode] | High/Low | High/Low | [Strategy] | [Metric] | [Value] | [Name] |
| 2 | [Mode] | High/Low | High/Low | [Strategy] | [Metric] | [Value] | [Name] |

**Escalation Protocol**:

| Severity Level | Response Time | Who's Notified | Decision Authority |
|---------------|---------------|----------------|-------------------|
| Critical (user-facing outage) | 15 min | Eng lead + PM + VP | VP |
| High (degraded experience) | 1 hour | Eng lead + PM | PM |
| Medium (minor issue) | 4 hours | Eng lead | Eng lead |
| Low (cosmetic/edge case) | Next sprint | PM | PM |

**Rollback Procedure**:
1. Decision maker confirms rollback
2. Eng kills feature flag / reverts deploy
3. PM confirms rollback via monitoring dashboard
4. PM notifies stakeholders per launch-comms plan
5. Post-incident: Root Cause Analysis within 48h

**Current Gear**: Accelerate / Improve / Restart / Wind Down
**Switch Criteria**: [What signals would change the gear]
**Review Cadence**: [When to reassess]

---

## Visual Output

Always produce a failure mode severity × difficulty grid and escalation protocol table.

---

## Output Conventions

- Mark assumptions with ▲
- Mark risks with ⚠
- End with: Open Questions + Next 2 Actions
- Include confidence level (High / Medium / Low)
