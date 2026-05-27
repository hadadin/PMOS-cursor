---
name: staging-releases
description: |
  Plan a staged rollout using the 4-stage progression (Alpha → Beta → Partial Rollout → GA).
  TRIGGERS: Use when launching a feature that needs gradual exposure, when risk is high, or when you need learning gates between stages.
topic: launch
subtopic: launch
output: Staging plan with advancement criteria, rollback conditions, and learning objectives per gate
kb-source: PM-Knowledge-Base/05-Launch-Iteration/staging-releases.md
---

# Staging Releases (Alpha → Beta → Partial → GA)

> **One-liner**: Roll out gradually — each stage increases exposure only after learning criteria are met.

---

## When to Use

- Feature has meaningful user or business risk
- Need to learn before scaling (new interaction patterns, revenue impact)
- Stakeholders want evidence before full rollout
- Regulatory or compliance sensitivity requires controlled exposure

---

## Required Inputs

- Feature risk profile (user risk, brand risk, technical risk)
- User base distribution (segments, platforms, geos)
- Available staging dimensions (percentage, segment, platform, geo)
- Key metrics to evaluate at each stage
- Rollback capability and cost

---

## The Framework

### Stage 1 — Alpha (1-5% of users)
- **Goal**: Validate core functionality works in production
- **Audience**: Internal users or hand-selected external testers
- **Duration**: 1-2 weeks
- **Advance when**: No critical bugs, core flow completes, instrumentation verified
- **Kill criteria**: Crash rate > X%, core flow failure > Y%

### Stage 2 — Beta (5-25% of users)
- **Goal**: Validate user experience and early engagement signals
- **Audience**: Representative sample (not just power users)
- **Duration**: 2-4 weeks
- **Advance when**: Engagement meets threshold, no regression in guardrails
- **Kill criteria**: Guardrail metric regresses > Z%, negative qualitative signal

### Stage 3 — Partial Rollout (25-50% of users)
- **Goal**: Validate business impact at meaningful scale
- **Audience**: Broad segment, sufficient for statistical significance
- **Duration**: 2-4 weeks
- **Advance when**: Primary metric shows positive lift, guardrails hold
- **Kill criteria**: Business metric regresses, support volume spikes

### Stage 4 — General Availability (100%)
- **Goal**: Full rollout with monitoring
- **Audience**: All users
- **Post-GA**: 2-week intensive monitoring, then shift to steady-state

### Staging Dimensions

| Dimension | When to Use | Example |
|-----------|------------|---------|
| **Percentage** | Technical risk, gradual ramp | 1% → 5% → 25% → 100% |
| **Segment** | Different user types react differently | VIP first → All cash players → All users |
| **Platform** | Platform-specific risk | iOS first → Android |
| **Geography** | Regulatory or market differences | US first → EU → Global |

### Rollback Protocol
- **Automatic**: Feature flag kills feature if crash/error rate exceeds threshold
- **Manual**: PM decision based on metrics review at each gate
- **Partial**: Roll back specific segments while keeping others live

---

## Output Template

### Staging Plan: [Feature Name]

| Stage | % Users | Audience | Duration | Learning Objective | Advance Criteria | Kill Criteria |
|-------|---------|----------|----------|--------------------|-----------------|---------------|
| Alpha | 1-5% | [Who] | [Weeks] | [What to learn] | [Metrics] | [Thresholds] |
| Beta | 5-25% | [Who] | [Weeks] | [What to learn] | [Metrics] | [Thresholds] |
| Partial | 25-50% | [Who] | [Weeks] | [What to learn] | [Metrics] | [Thresholds] |
| GA | 100% | All | Ongoing | [What to monitor] | — | [Thresholds] |

### Gate Review Template

**Stage: [Current] → [Next]**
- Metrics status: [Green/Yellow/Red per metric]
- Qualitative signals: [User feedback, support tickets]
- Blockers resolved: [Y/N]
- Recommendation: Advance / Hold / Rollback
- Decision maker: [Name]

### Rollback Plan

| Trigger | Action | Owner | SLA |
|---------|--------|-------|-----|
| Crash rate > [X%] | Auto-kill via feature flag | Eng | Immediate |
| Guardrail regression > [Y%] | PM review → manual rollback | PM | 4h |
| Support spike > [Z tickets] | Pause rollout, investigate | PM + Support | 24h |

---

## Visual Output

Always produce a staging progression table and rollback trigger matrix.

---

## Output Conventions

- Mark assumptions with ▲
- Mark risks with ⚠
- End with: Open Questions + Next 2 Actions
- Include confidence level (High / Medium / Low)
