---
tags: [risk-management, scope, timeline, D.R.O.P.S.A, trade-offs]
sources: [PM Foundations - Feature Development]
created: 2026-03-28
aliases: ["three types of project changes derail delivery and DROPSA manages them"]
---

# Risk Management

A proactive framework for identifying, discussing, and managing the three types of changes that derail projects.

## The Three Types of Changes

As a feature develops, assumptions change. These changes fall into three categories:

### 1. Delivery Date (Timeline)
**What changed:** The date we can ship has moved

**Common causes:**
- Technical complexity discovered during build
- Dependency delays (waiting for another team)
- Resource constraints (person leaves, skill gap)
- Underestimation (we guessed wrong initially)

**Impact:**
- Stakeholder expectations need resetting
- Marketing launch date may shift
- Other product roadmap items may be affected

**Decision needed:** Do we slip the date, reduce scope, or add resources?

### 2. Scope (Feature Completeness)
**What changed:** What we're building has changed

**Common causes:**
- Requirements clarified during build (the ask was ambiguous)
- New edge case discovered that requires handling
- Stakeholder changed their mind on what's important
- User research shows assumptions were wrong

**Impact:**
- Quality vs completeness tradeoff
- May not solve the original problem if scope is cut wrong
- Affects utility (does it deliver value?)

**Decision needed:** Do we expand scope (slip timeline), cut scope (reduce value), or split into phases?

### 3. Alignment (Strategic Direction)
**What changed:** The "why" shifted

**Common causes:**
- Market changed (competitor shipped, customer needs shifted)
- Company strategy pivoted (new priority)
- Stakeholder disagreement on importance
- Different teams have different definitions of success

**Impact:**
- The hardest to diagnose (feels like a people problem)
- Can't be resolved by working harder
- May require pausing or canceling work

**Decision needed:** Do we proceed as planned, adjust direction, or pause for alignment?

---

## D.R.O.P.S.A Framework: Proactive Risk Management

A framework for surfacing risks early, discussing them openly, and preventing surprises.

### D — Diagnose Risks: What Could Go Wrong?

Identify risks and categorize them by type (timeline, scope, alignment).

#### Risk Identification Process

**During planning:**
- Identify technical unknowns (Ask: "What haven't we built before?")
- Identify dependency risks (Ask: "What do we depend on?")
- Identify alignment risks (Ask: "Is everyone aligned on why?")

**During execution:**
- Standup: "Do we see any risks emerging?"
- Weekly sync: "Did anything surprise us this week?"
- Retro: "What went wrong? What came close to going wrong?"

#### Risk Assessment

For each risk, estimate:
- **Probability:** Low (< 20%), Medium (20-50%), High (> 50%)
- **Impact:** Low (1 day slip), Medium (1-2 weeks), High (month+)
- **Detection time:** How soon will we know? (immediately, 1 week, 2 weeks)

**Example risk register:**

| Risk | Type | Probability | Impact | Detection | Owner |
|---|---|---|---|---|---|
| Third-party API rate-limiting under load | Timeline | Medium | High | Week 2 testing | Engineer |
| Design stakeholder approval slow | Scope | High | Medium | Week 1 kickoff | PM |
| Database migration scripting complex | Timeline | Medium | Medium | Week 2 | DBA |

### R — Recognize Interconnections: What Cascades?

Risks don't happen in isolation. When one thing goes wrong, other things break.

#### Cascade Thinking

**Example:** "Engineering slips on database migration"
- Cascade 1: QA can't test other features that depend on new schema
- Cascade 2: Launch timeline slips
- Cascade 3: Marketing has already committed to launch date, customer comms affected
- Cascade 4: Other features depending on this one now slip

**Questions to ask:**
- If X slips, what else is blocked?
- If Y breaks, what downstream features break?
- What's the critical path? (longest chain of dependencies)
- What has no slack? (Can't slip without cascading)

#### Interconnection Map Example

```
API Integration (High Risk)
  → Backend depends on it
    → QA depends on backend
      → Launch blocked
        → Marketing committed to date
```

**Insight:** If API integration is risky, escalate it early. A 1-week slip cascades into a launch delay.

### O — Offensive Planning: Discuss Uncertainties Early

Offensive = moving the risk forward by discussing it openly.

#### Uncertainty Discussion Framework

For each high-risk item, get the team in a room and ask:

**"Let's talk about the database migration. What could go wrong?"**
- Engineer 1: "We haven't done a schema this complex before"
- Engineer 2: "Data volume might make the migration take longer"
- DBA: "We'll need to test with production-like data first"

**"How would we know if we're in trouble?"**
- "If migration takes > 30 minutes in test"
- "If we find inconsistencies in the data validation"

**"What's our contingency plan?"**
- "We build a rollback script; we test both forward and backward"
- "We do a dry run two weeks before the real migration"
- "If we find problems, we have a 1-week buffer"

#### Anti-Pattern: Hope as a Strategy

**Bad:** "We'll probably figure it out if it becomes a problem"
**Good:** "Here's what could go wrong, here's how we'll detect it, here's our plan"

### P — Probe Defensively: Find Root Causes

Use the Five Whys (or similar) to understand what's really driving the risk.

#### Example: "We're worried the timeline will slip"

**Why 1:** Why are we worried about the timeline?
→ "The estimation is fuzzy; engineering said 'probably 6 weeks'"

**Why 2:** Why is it fuzzy?
→ "We haven't built the integrations before"

**Why 3:** Why haven't we de-risked the integration?
→ "No time for a spike before we started"

**Root cause:** Skipped technical exploration to save time upfront; now risking weeks of delay.

**Defensive probe:** Should we pause execution, do a 1-week spike on the integration, then re-estimate?

#### How to Run Defensive Probes

- Non-blaming ("Help me understand...")
- Curiosity, not accusation
- Goal: understanding, not finding fault
- Result: a specific action to de-risk

### S — Strategic Trade-offs: Make Clear Choices

When a risk materializes (timeline slips, scope grows, alignment breaks), you have three levers:

#### The Iron Triangle: Timeline vs Scope vs Resources

| Lever | What It Means | Example |
|---|---|---|
| **Extend Timeline** | Slip the ship date | Ship in 8 weeks instead of 6 |
| **Reduce Scope** | Cut features, simplify, phase the work | Launch MVP without advanced filtering |
| **Add Resources** | Bring in more people, overtime, contractors | Add 2 engineers (has ramp-up cost) |
| **Reduce Quality** | Ship with known limitations, tech debt | Launch knowing mobile UX isn't perfect |

**You can't improve all three. You choose.**

#### Trade-off Decision Framework

**When timeline is at risk:**
- Option A: Slip date (honest, but impacts marketing/roadmap)
- Option B: Reduce scope (keeps date, reduces value)
- Option C: Add resources (expensive, ramp-up delays, coordination overhead)
- Option D: Accept quality debt (ship, fix later)

**Decision:** Which hurts least? Usually: Reduce scope (if we can still solve the problem) > Slip timeline > Add resources.

#### Example Trade-off Conversation

```
Status: Database migration is taking 3x longer than estimated (at week 2 of 6).

Risk: Timeline slip 3+ weeks.

Trade-off options:
1. Slip ship date 3 weeks (impacts marketing launch)
2. Cut the "advanced filtering" scope (still solves core problem)
3. Add DBA contractor ($15k, 2-week ramp) (unlikely to help, this is knowledge work)
4. Ship with the old database structure, migrate in phase 2 (tech debt, risk)

Recommendation: Cut advanced filtering, ship with basic filtering, add filtering in v2.

Rationale: Core value (search + basic filtering) still delivered, timeline intact, no tech debt.
```

### A — Align Regularly: Cadence of Stakeholder Sync

Risks change. Assumptions break. Stakeholders need to stay in sync on what's possible.

#### Risk Communication Cadence

**Weekly:**
- Standup: Team aware of blockers/emerging risks
- PM review: "Any risks surfaced this week we need to escalate?"

**Bi-Weekly:**
- Stakeholder sync: "Here's where we stand, here are emerging risks, here's our mitigation plan"
- Format: 15 minutes, focused on risks + decisions, not status updates

**When triggered:**
- Risk materializes: Immediate communication
- Timeline at risk: Within 24 hours
- Scope change request: Before committing

#### Example Stakeholder Risk Communication

```
Subject: Emerging Timeline Risk - Database Migration Complexity

Status: Week 2 of estimated 6-week feature development

Risk: Database migration is taking longer than estimated (3x).
Preliminary impact: Timeline may slip 2-3 weeks.

What we're doing:
- DBA is running a full test migration with production-like data
- Should know definitive timeline by Friday
- Planning mitigation options in parallel

Options we're considering:
1. Slip feature ship date 2-3 weeks (impacts marketing launch)
2. Reduce scope (cut advanced filtering, launch with basic filtering)
3. Phase the work (MVP in 6 weeks, advanced features in v2)

Next steps:
- DBA provides timeline by Friday EOD
- We align on tradeoff decision by Monday
- You'll have 2 weeks notice before any final decision

Any questions? Happy to deep-dive on any of this.
```

---

## Risk Management by Change Type

### Timeline Risk (Delivery Date Slip)

**Offensive strategies (prevent the slip):**
- Technical spike to de-risk unknowns before starting
- Dependency mapping; early engagement with dependent teams
- Buffer in estimates (include uncertainty explicitly)
- Parallelize work where possible (design + engineering at same time)

**Defensive strategies (if slip is inevitable):**
- Communicate early (stakeholder expectations shift gradually)
- Reduce scope (cut features that don't affect core value)
- Evaluate trade-offs (slip vs scope vs resources vs quality)
- Extend buffer for next item on roadmap (protect downstream)

### Scope Risk (What We're Building Changes)

**Offensive strategies:**
- Requirements review and sign-off before engineering (reduce ambiguity)
- Design validation (user testing) before engineering starts
- Scope freeze during execution (change control process)

**Defensive strategies:**
- Identify must-haves vs nice-to-haves early (prioritized requirements)
- Phase the work (MVP v1, enhancements in v2)
- Communicate scope changes to stakeholders immediately
- Evaluate: Does reduced scope still solve the problem?

### Alignment Risk (Strategic Direction Breaks)

**Offensive strategies:**
- Alignment meeting at kickoff (all stakeholders aligned on why)
- Written decision documentation (reduces reinterpretation)
- Regular stakeholder check-ins (surface disagreement early)

**Defensive strategies:**
- Call out disagreement directly ("I sense we don't all see this the same way")
- Pause work if alignment is broken (don't ship something nobody agrees on)
- Escalate to leadership (alignment issues need leadership resolution)
- Document the decision and rationale (reference if disagreement resurfaces)

---

## Early Warning Signs: Recognizing Risk Before It's Critical

| Warning Sign | Likely Risk Type | Action |
|---|---|---|
| Engineering asks for a "proof of concept" unexpectedly | Timeline (technical complexity) | Pause execution, do spike, re-estimate |
| Stakeholder feedback contradicts requirements | Scope/Alignment | Call alignment meeting, clarify |
| A dependency team says "it might slip" | Timeline (external) | Plan contingency, consider paralleling work |
| QA finds major edge cases late | Scope (quality) | Evaluate scope cuts or timeline extension |
| Requirement interpretation differs between engineering and design | Scope (ambiguity) | Pause, clarify, document, restart |
| Team feels confused about priorities | Alignment (unclear why) | Revisit problem statement, reset expectations |

---

## Cross-References

- [[development-playbook]] — Team roles that own risk discussions
- [[milestone-planning]] — Milestone structure that surfaces dependencies
- [[execution-management]] — Daily practices that surface emerging risks

## Related

→ [[knowledge/graph/product-craft/_moc-product-craft|Product Craft]]
