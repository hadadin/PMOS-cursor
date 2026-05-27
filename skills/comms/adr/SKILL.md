---
name: adr
description: |
  Architecture Decision Record: Document technical decisions and their rationale.
  Single-page decision log for eng, product, and future teams to understand the "why" behind architecture.
  TRIGGERS: Major technical decisions, dependency choices, platform changes, tech debt decisions.
topic: comms
subtopic: documentation
output: ADR artifact (single-page or 2-page decision record)
kb-source:
  - skills/pm-technical-literacy/SKILL.md
---

# ADR: Architecture Decision Record

> **One-liner**: Record the technical decision, tradeoffs evaluated, and rationale so future teams understand why we chose this architecture.

---

## When to Use

- **Major technical decisions** (framework choice, new service, migration strategy)
- **Dependency choices** (third-party service vs build, library selection)
- **Platform or infra changes** (cloud provider, database, cache layer)
- **Tech debt decisions** (pay now vs defer, refactor vs patch)
- **Reverse engineering decisions** (teams asking "why did we do this?")
- **Onboarding new engineers** (ADRs are the "why" behind the codebase)

---

## Required Inputs

- **What decision was made** (be specific)
- **What alternatives were considered** (what else did you evaluate?)
- **Why this decision** (tradeoffs, constraints, business context)
- **What changes will be needed** (implementation, migration, dependencies)
- **Risks and mitigations** (what could go wrong?)
- **Timeline** (when, how long to implement)

---

## The Framework

### Section 1: Title & Context

**Title**: "ADR-XXX: [Concise decision title]"

**Examples:**
- ✓ "ADR-12: Migrate from monolith to microservices"
- ✓ "ADR-8: Use AWS RDS instead of self-hosted Postgres"
- ✓ "ADR-15: Defer authentication refactor to Q3"
- ✗ "Technical decision" (too vague)

**Metadata:**
- **Date**: When was this decided?
- **Owner**: Who made the call?
- **Status**: Proposed / Approved / Implemented / Superseded
- **Affected teams**: Who needs to know?

---

### Section 2: Decision

**State the decision clearly and specifically.**

**Format**: "We will [action] because [constraint or goal]."

**Examples:**
- "We will migrate to microservices because our monolith is becoming a deployment bottleneck and we need independent scaling for the notifications service."
- "We will use AWS RDS instead of self-hosted Postgres because we lack ops capacity for production database management and the compliance requirement for automated backups."
- "We will defer the authentication refactor to Q3 because Q1 and Q2 capacity is allocated to customer-facing features with higher ROI."

**Why this format:**
- Forces you to be specific (not "consider microservices" but "migrate to microservices")
- Explains the constraint (not just "what" but "why now")

---

### Section 3: Context & Problem

**Why did this decision need to be made?**

**What to include:**
- **Current state**: What's the baseline or problem?
- **Business or technical constraint**: What's forcing the decision?
- **Timeline pressure**: Why now instead of later?
- **Stakeholder context**: Who cares about this decision?

**Example:**

```markdown
## Context

**Current State:**
Monolithic Ruby on Rails application (8 years old, 500K+ LOC).
Single deployment pipeline; any service failure can take down entire system.

**Problem:**
- Notifications service is a CPU bottleneck; scaling the monolith 2x would triple infrastructure costs
- Deployment cycle is 45 minutes (tight coupling makes incremental rollouts impossible)
- Cannot scale notifications independently; adds latency to all user-facing APIs

**Constraint:**
- Product roadmap includes 10x growth in notifications (push, email, SMS) by end of year
- Team has 2 platform engineers (insufficient for managing legacy monolith + new services)
- Customer SLAs require 99.9% uptime; current monolith occasionally has cascading failures

**Why now:**
- Acme Corp deal (signing next month) requires independent notification SLA of 99.95%
- Current infrastructure costs $80K/month; with monolith scaling, would be $200K+ by Q4
```

---

### Section 4: Alternatives Considered

**What else did you evaluate?**

**For each alternative, include:**
- **Option**: Description
- **Effort**: T-shirt size (S/M/L/XL) or weeks
- **Risk**: Technical or operational risk
- **Cost**: Infrastructure cost, licensing, headcount
- **Pros**: Why this could work
- **Cons**: Why we didn't choose this

**Format:**

| Option | Effort | Risk | Cost | Pros | Cons |
|--------|--------|------|------|------|------|
| **A: Microservices (Chosen)** | L (3 months) | Medium (distributed systems) | $150K/yr infra + 1 eng | Scale notifications independently; solves SLA; future-proof | Complex operations; service discovery; data consistency |
| **B: Vertical scaling** | M (6 weeks) | Low | $200K/yr infra | Simple; no code changes | Expensive; eventual limit; still monolithic |
| **C: Keep monolith** | S (2 weeks) | High | $80K/yr → $200K/yr by Q4 | Low effort now | Lose deal; expensive; SLA miss; tech debt grows |

**Why we chose A:**
- Only option that meets Acme SLA requirement (99.95%)
- Most expensive now but cheapest long-term (stops exponential infra cost growth)
- Solves two roadmap constraints (growth + SLA)
- Complexity is acceptable; team can learn microservices architecture

---

### Section 5: Decision Rationale

**Why this decision over alternatives?**

**Include:**
- **Tradeoffs**: What are we gaining and losing?
- **Business impact**: How does this align with goals?
- **Technical impact**: How does this improve/complicate architecture?
- **Risk appetite**: Are we comfortable with the risks?

**Example:**

```markdown
## Rationale

**Tradeoff Analysis:**
- We trade operational complexity (microservices) for business agility (scale independently)
- We trade upfront cost (3 months eng time + $150K infra) for long-term savings (stops exponential scaling costs)
- We accept distributed systems complexity because it's necessary for the roadmap

**Business Alignment:**
- Acme Corp deal ($2M contract) requires 99.95% notification SLA (microservices required)
- Growth roadmap needs independent scaling (monolith would cost $200K+/yr by Q4)
- Improves go-to-market: can guarantee 99.95% uptime to enterprise customers

**Technical Alignment:**
- Microservices pattern allows: independent scaling, independent deployments, fault isolation
- Solves: deployment bottleneck (now 45 min → 5 min per service), cascading failure risk
- Introduces: service discovery complexity, inter-service communication, data consistency challenges

**Risk Appetite:**
- We're comfortable learning distributed systems (medium risk) to solve critical business constraint
- Team will hire or train one additional platform engineer to manage complexity
- We'll mitigate operational risk through phased migration (notifications service only, not entire monolith)
```

---

### Section 6: Implementation Plan

**How will this decision be executed?**

**Include:**
- **Phases**: What happens in which order?
- **Timeline**: When does each phase complete?
- **Effort**: How many people, for how long?
- **Rollback plan**: How do we undo this if needed?

**Example:**

```markdown
## Implementation Plan

**Phase 1: Spike & Design (Weeks 1-2)**
- Evaluate platforms (Kubernetes vs Docker Swarm vs managed service)
- Design notification service interface
- Estimate effort for migration

**Phase 2: Build Notification Service (Weeks 3-8)**
- Extract notification logic from monolith
- Build service with same API (backward compatible)
- Test locally and in staging

**Phase 3: Phased Rollout (Weeks 9-12)**
- Week 9: Route 10% of notifications to new service; 90% to monolith (dual-write)
- Week 10: Route 50% to new service
- Week 11: Route 100% to new service
- Week 12: Remove notification logic from monolith

**Timeline:**
- Start: [Date]
- Go-live: [Date, 3 months out]
- Monolith fully decoupled: [Date, 4 months out]

**Effort:**
- 2 platform engineers × 3 months full-time
- 1 backend engineer × 2 weeks (integration)
- 1 QA engineer × 2 weeks (testing)

**Rollback Plan:**
- If notification service has issues: route 100% back to monolith (dual-write allows instant rollback)
- If SLA not met: debug and iterate (no need to roll back entire decision)
- Exit criteria: If microservices approach is unjustified by business, revisit Acme deal requirements
```

---

### Section 7: Consequences & Risks

**What changes because of this decision?**

**Positive consequences:**
- Independent scaling
- Faster deployments
- SLA guarantee possible

**Negative consequences:**
- More complex ops
- Service discovery burden
- Data consistency challenges

**Risks:**

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|-----------|
| Microservices learning curve slows delivery | Medium | Medium | Hire senior platform eng or engage consultant |
| Service-to-service latency impacts user experience | Low | High | Measure P99 latency; cache aggressively |
| Data consistency issues (duplicate notifications) | Low | Medium | Idempotency key strategy; message queue for ordering |
| Operational complexity (monitoring, logging, debugging) | High | Medium | Invest in observability (ELK, Datadog, Honeycomb) |

---

### Section 8: Related Decisions

**What other decisions does this affect or depend on?**

**Examples:**
- "ADR-10: Use message queue (RabbitMQ) for service communication" (dependency)
- "ADR-16: Upgrade Kubernetes to 1.28" (follow-up)
- "ADR-4: Monolith code structure" (superseded by this decision)

**Format:**
- ADR-XXX: [Title] (dependency / follow-up / supersedes)

---

## Output Template

```markdown
---
adr: ADR-XX
title: [Concise title]
date: YYYY-MM-DD
author: [Name]
status: [Proposed / Approved / Implemented / Superseded]
affected_teams: [Eng, Ops, Product, etc.]
---

# ADR-XX: [Concise Title]

## Context
[1-2 paragraphs: What's the current state? Why does this decision need to be made?]

**Problem Statement:**
- [Issue 1]
- [Issue 2]
- [Issue 3]

**Constraint or Opportunity:**
[What's forcing this decision? What's the timeline?]

## Decision
We will [action] because [constraint/goal].

## Alternatives Considered

| Option | Effort | Risk | Cost | Pros | Cons |
|--------|--------|------|------|------|------|
| A | | | | | |
| B | | | | | |
| C | | | | | |

## Rationale
[Why we chose A over B and C. What tradeoffs are we accepting?]

## Implementation Plan
[Phases, timeline, effort, rollback plan]

## Consequences

**Positive:**
- [Benefit 1]
- [Benefit 2]

**Negative:**
- [Cost 1]
- [Cost 2]

## Risks & Mitigations
| Risk | Mitigation |
|------|-----------|
| | |

## Related Decisions
- ADR-XX: [Title] (dependency / supersedes / follow-up)

## Status
- [ ] Proposed (awaiting review)
- [x] Approved (decision made)
- [ ] Implemented (decision shipped)
- [ ] Superseded (newer decision replaces this)

## Questions & Discussion
[Open questions? Call out what you want feedback on]
```

---

## Output Conventions

- **One ADR per decision** (not bundling related decisions)
- **Specific tradeoffs**: "We sacrifice operational complexity for business agility" (not vague)
- **Quantified where possible**: "3 months eng time" not "significant effort"
- **Date the decision**: When was it made? This matters for context.
- **Status tracking**: Is it still valid or superseded?
- **Honest about risks**: Don't hide downsides; name them so teams can prepare

---

## Common Mistakes

1. **Vague decision**: "Consider microservices" → Too open. Be specific.
2. **Missing alternatives**: Only considered one option → Looks biased.
3. **Incomplete rationale**: "Because it's better" → Need specifics.
4. **No timeline**: No urgency → Decisions languish.
5. **Hiding risks**: "No downsides" → Unrealistic; teams won't trust you.

---

## Why ADRs Matter

- **Institutional memory**: 6 months from now, why did we choose this? ADR explains.
- **Onboarding**: New engineers ask "why?" ADR answers without re-discussing.
- **Accountability**: Decision is documented; can trace back to owner and rationale.
- **Learning**: If decision was wrong, we can study why and improve next time.
- **Reversals**: If we need to change direction, we can reference original decision and explain what changed.

---

## Related Skills
- [[stakeholder-update]] — Status updates on ADR implementation
- [[one-pager]] — High-stakes business decisions (vs technical ADRs)
- [[roam-risk]] — Risk tracking as ADRs are implemented

