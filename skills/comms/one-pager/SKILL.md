---
name: one-pager
description: |
  Decision-first one-pager: Decision → Problem → Goal → Options → Recommendation.
  Single-page document that wins stakeholder buy-in through clear logic.
  TRIGGERS: Major decisions, roadmap changes, resource requests, strategy changes.
topic: comms
subtopic: documentation
output: One-page decision document (print-ready)
kb-source:
  - PM-Knowledge-Base/10-Frameworks-Reference/fever.md
  - skills/pm-task-management/SKILL.md
---

# One-Pager: Decision-First Format

> **One-liner**: Structure a decision to win buy-in by leading with the decision, problem, goal, options, and clear recommendation.

---

## When to Use

- **Big decisions** that need stakeholder alignment (roadmap changes, major features, pivots)
- **Resource requests** (headcount, budget, external vendor)
- **High-risk decisions** where you need to show your thinking
- **Strategic choices** with tradeoffs (build vs buy, hire vs outsource)
- **Escalations** to leadership needing approval
- **Anything you'd discuss in a meeting** — write it first as a one-pager

---

## Required Inputs

- **The decision to make** (be specific: "Approve $50K for vendor X" not "Should we use vendors?")
- **Why it matters** (problem statement or opportunity)
- **Goal or success criteria** (how do we know this worked?)
- **Options considered** (what else did you think about?)
- **Recommendation** (which option and why?)
- **Tradeoffs or risks** (what's the downside?)
- **Timeline** (when do you need approval? when would we implement?)

---

## The Framework

### Section 1: Decision (Top of Page)

**Lead with the decision**. Make it bold and clear.

**Example:**
- ✓ "DECISION: Approve $50K annual contract with Vendor X for 2-factor authentication"
- ✓ "DECISION: Allocate 2 engineers for 8 weeks to rebuild authentication module"
- ✗ "Discuss authentication options" (too vague)

**Why this matters:**
- Stakeholders scan. Bold decision at the top tells them immediately what you're asking.
- Forces you to be specific (not "improve auth" but "buy SaaS solution").
- Clarifies what needs approval (not "thoughts on auth?" but "approval on contract X").

---

### Section 2: Problem or Opportunity

**Context**: Why are we making this decision now?

**What to include:**
- **What's broken or missing**: "Current auth is 15-year-old homegrown system"
- **Impact on business**: "Auth bugs cause 8% churn; support costs $50K/year"
- **User pain**: "Users can't reset passwords without contacting support"
- **Market signal**: "3 enterprise deals blocked by missing 2FA"
- **Timeline urgency**: "Need decision by Mar 1 to ship by Q1"

**Example:**

```markdown
## Problem
Current authentication system is a homegrown build from 2008. It's fragile, lacks modern
security features (2FA), and creates support burden.

**Impact:**
- 3 enterprise deals blocked by missing 2FA ($500K potential)
- Password reset bugs cause 8% churn annually
- 1 support engineer (50% FTE) dedicated to auth issues ($60K/year)
- Security audit flagged lack of 2FA as high-risk

**Why now:**
- Acme Corp deal closes in 30 days (needs 2FA)
- Auth team is 0.5x capacity (can't maintain legacy system)
- Debt is compounding (bugs increase weekly)
```

---

### Section 3: Goal or Success Criteria

**What does success look like?**

**What to include:**
- **Specific outcome**: "Reduce auth-related support tickets 60%"
- **Timeline**: "Ship 2FA by Q1; full migration by Q2"
- **Measure**: "Churn impact from auth bugs drops to <2%"
- **Non-goal**: "This is NOT about rebuilding everything; only 2FA + password reset"

**Example:**

```markdown
## Success Criteria
✓ 2FA available to all users by Q1 (enables enterprise deals)
✓ Reduce auth support tickets from 10/week to 4/week
✓ Password reset time <5 minutes (currently 24hrs when it fails)
✓ Enterprise deal closure (Acme Corp by Apr 1)

NOT in scope: Full system overhaul, custom identity provider
```

---

### Section 4: Options Considered

**What alternatives did you evaluate?**

**Format:**

| Option | Effort | Risk | Cost | Pros | Cons |
|---|---|---|---|---|---|
| **A: Buy SaaS** (Vendor X) | Low (2 weeks integration) | Low (proven) | $50K/yr | Fast, modern, less support burden | Vendor lock-in, data in third-party system |
| **B: Open source** (Keycloak) | High (3 months build) | Medium (self-hosted) | $0 | Full control, no lock-in | Requires ongoing maintenance, security responsibility |
| **C: Keep legacy** | Low | High | $60K/yr support | Status quo | Loses deals, security risk, churn impact |

**Recommendation logic** (in table or narrative):
- **Eliminate worst options first** ("C is unsustainable")
- **Show tradeoffs** ("A trades control for speed; B trades speed for control")
- **Highlight decision criteria** ("We chose A because enterprise deal timeline requires fast implementation")

---

### Section 5: Recommendation

**Which option and why?**

**Structure:**
1. **Option chosen**: "Recommend Option A: SaaS solution from Vendor X"
2. **Why this one**: "Fastest path to enterprise 2FA; proven product; low integration risk"
3. **Key wins**: "Unblocks $500K deal; reduces auth support 60%; ships by Q1"
4. **Tradeoffs accepted**: "Vendor lock-in; ongoing $50K/year cost; limited customization"
5. **What could change mind**: "If custom identity features required OR Vendor X loses SOC2, we'd revisit"

**Example:**

```markdown
## Recommendation
**Option A: SaaS solution from Vendor X**

**Why:**
- Fastest path to market (2-week integration vs 3 months for B)
- Unblocks Acme Corp deal ($500K revenue at risk)
- Proven security (SOC2, HIPAA compliant)
- Reduces auth support burden (60% fewer tickets)
- Shipping by Q1 is realistic

**Tradeoffs we accept:**
- Vendor lock-in (data lives in third-party system)
- Ongoing $50K/year cost (better than $60K support cost + churn)
- Limited customization (acceptable; we don't need custom features)

**Red flags that would change this:**
- If Vendor X loses SOC2 or security incident occurs
- If we discover need for custom identity features (unlikely based on current roadmap)
- If deal falls through (would revisit lower-cost Option B)
```

---

### Section 6: Timeline & Next Steps

**When does this happen? What's the sequence?**

**Include:**
- **Decision deadline**: "Need approval by Mar 1"
- **Implementation timeline**: "Contract signed by Mar 8; integration weeks of Mar 15-29"
- **Go-live**: "2FA available by Apr 1"
- **Next milestone**: "Enterprise customers can use 2FA by Apr 5"
- **Post-decision**: "Weekly status updates in Slack; monthly review"

**Example:**

```markdown
## Timeline & Approval

**Decision needed by**: Wed, Mar 1 (to hit integration window before Acme deal)

**Implementation plan:**
- Week of Feb 26: Approval + contract negotiation (PM + Legal)
- Week of Mar 15: Integration & testing (Eng + QA)
- Week of Mar 29: Beta rollout to 10% of users
- Week of Apr 1: Full rollout (2FA available to all)
- Week of Apr 5: Enterprise customers enabled (Acme Corp uses 2FA)

**Approval chain:**
- PM: [Name] (recommendation)
- Eng: [Name] (integration plan + risks)
- Finance: [Name] (budget approval)
- Legal: [Name] (contract review)

**Decision rule:**
- If all 4 approve: Proceed (authorized to sign by Mar 8)
- If Eng flagged risk: Discuss risk mitigation, re-approve
- If Finance or Legal has concern: Scheduled discussion by Mar 3
```

---

### Section 7: Risks & Mitigations (Optional)

**What could go wrong?**

**For each risk:**
- **Risk**: What's the downside?
- **Probability**: Likely / Possible / Unlikely
- **Impact**: High / Medium / Low
- **Mitigation**: What's the plan if it happens?

**Example:**

```markdown
## Risks & Mitigations

| Risk | Probability | Impact | Mitigation |
|---|---|---|---|
| Integration takes longer than 2 weeks | Possible | High (misses deadline) | Built 1-week buffer; have Vendor X on standby support |
| Data migration from legacy auth breaks | Possible | High (user disruption) | Plan phased migration (10% → 50% → 100%); rollback plan ready |
| Vendor X raises prices after year 1 | Unlikely | Medium (cost impact) | Lock in 3-year contract at fixed price |
| Enterprise customer wants custom features | Possible | Medium (scope creep) | Out of scope; roadmap for Q2 if deal closes |
```

---

## Output Template

**Print-friendly one-pager:**

```markdown
---
title: ONE-PAGER — [Title]
date: [Date]
owner: [Your name]
status: [Awaiting Approval / Approved / In Progress]
---

# DECISION: [Specific decision to make]
**Approval needed by**: [Date]
**Owner**: [Your name]
**Stakeholders**: [List of who needs to approve]

---

## Problem / Opportunity
[1 paragraph: What's broken or what's the opportunity? Why now?]
**Impact**: [3-4 bullets of business impact]

---

## Success Criteria
✓ [What success looks like]
✓ [By when]
✓ [Measured how]

---

## Options Considered

| Option | Effort | Risk | Cost | Pros | Cons |
|--------|--------|------|------|------|------|
| A: | | | | | |
| B: | | | | | |
| C: | | | | | |

---

## Recommendation
**Option A: [Chosen option]**

Why: [2-3 sentences]
Tradeoffs: [What we're giving up]
Would reconsider if: [What changes our mind?]

---

## Timeline
- **Decision deadline**: [Date]
- **Phase 1**: [Timeline]
- **Phase 2**: [Timeline]
- **Phase 3**: [Timeline]
- **Go-live**: [Date]

---

## Risks & Mitigations
| Risk | Mitigation |
|------|-----------|
| | |

---

## Approval
- [ ] PM: [Name]
- [ ] Eng Lead: [Name]
- [ ] Finance: [Name]
- [ ] [Stakeholder]: [Name]

---

## Questions?
[Your contact info]
```

---

## Output Conventions

- **One page** (or absolutely maximum 1.5 pages)
- **Bold the decision** so it's immediately visible
- **Use tables** for options and risks (easier to scan than prose)
- **Specific numbers**: "$50K/year" not "significant cost"; "30 days" not "soon"
- **Mark assumptions with ▲** (e.g., "▲ Assuming Acme deal stays on track")
- **Show your work** (options table shows you thought about alternatives, not just one idea)

---

## Common Mistakes

1. **Vague decision**: "Should we improve auth?" → Too open. Be specific.
2. **Too much detail**: This is a one-pager, not a 20-page thesis. Summarize.
3. **No clear recommendation**: "Both options are viable" → Stakeholders need your call.
4. **Missing timeline**: No decision will happen without urgency. When do you need approval?
5. **Ignoring tradeoffs**: Every option has downsides. Name them so stakeholders can debate.

---

## Before You Send

**Checklist:**
- [ ] Decision is specific and bold (one sentence at top)
- [ ] Problem is clear and quantified (not vague)
- [ ] Options table compares apples-to-apples
- [ ] Recommendation is clear (not wishy-washy)
- [ ] Timeline has specific dates
- [ ] Approval chain is named
- [ ] Fits on one page (max 1.5)
- [ ] Sent to stakeholders 24+ hours before decision meeting

---

## Related Skills
- [[stakeholder-update]] — Regular status updates to same audience
- [[adr]] — Architecture Decision Record for technical decisions
- [[roam-risk]] — Risk status log for ongoing risk tracking

