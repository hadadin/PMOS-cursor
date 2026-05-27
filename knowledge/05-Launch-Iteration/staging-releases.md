---
tags: [launch, staging, release-progression, alpha-beta-rollout]
sources: [PM Foundations - Launch]
created: 2026-03-28
aliases: ["four-stage release progression de-risks launches through incremental feedback"]
---

# Staging Releases: 4-Stage Release Progression

A structured approach to rolling out features incrementally, de-risking each stage and gathering high-quality feedback.

## The Four Stages: From Friendly to Full

Rather than launching to everyone at once (risky) or building in a black box until "perfect" (slow), use a four-stage progression.

### Stage 1: Alpha — Test with Friendly Users

**Who:** Friendly internal users (employees, close customers, beta testers who trust you)
- Small group: 5-50 people
- Self-selected (they volunteered)
- Relationship-based (you can call them and ask them things)

**Goal:** Discover if the feature is usable at all

**Feedback quality:** Highest - you can dive deep, observe users, adjust on the fly

**Risk level:** Lowest - if it's broken, only friendly people see it

**What to test:**
- Does the feature work technically? (no major bugs)
- Can users understand how to use it?
- Does it crash or have major issues?
- Are there obvious UX problems?

**Duration:** 1-2 weeks

**Success criteria:** Feature is stable and usable; users can complete core flows without major help

**Typical outcome:** "The core idea works, but the flow is confusing" or "It crashes when..."

#### Alpha Execution

**Setup:**
- Feature is behind a feature flag (Alpha: enabled for group A)
- Logging and monitoring are verbose (capture everything)
- You have direct access to users (Slack/email/calls)

**During alpha:**
- Daily check-ins with users ("How's it going?")
- Watch for crashes and errors
- Look for confusion (do they understand the flow?)
- Take notes on what's working and what's not

**After alpha:**
- Fix critical bugs (crashes, data loss)
- Improve obvious UX issues (confusing flows)
- You decide: Ready for beta? Or need another alpha pass?

---

### Stage 2: Beta — Test with Self-Selected Early Adopters

**Who:** Self-selected users who opted in
- Medium group: 100-1,000 people (or 5-10% of target, whichever is smaller)
- Self-selected (they signed up for beta)
- Relationship-based but less so (in-product sign-up, email list)
- Demographically similar to target (power users, early adopters)

**Goal:** Assess if the feature solves a real problem (utility)

**Feedback quality:** High - self-selected means they're motivated to use it and give feedback

**Risk level:** Low-medium - larger audience, but still self-selected, so if broken it's a smaller problem

**What to test:**
- Does it solve the problem it was supposed to solve?
- Are there edge cases we missed?
- Is performance acceptable under real usage?
- What's the adoption rate among beta users?
- How long do beta users keep using it?

**Duration:** 2-4 weeks

**Success criteria:**
- Adoption rate: 30%+ of beta users try it
- Retention: 50%+ of adopters use it at least 3 times (or more frequently for your cadence)
- Feedback: Users report it solves their problem or has clear value

**Typical outcome:** "Power users love it, but it's too complex for casual users" or "It works great, but performance is slow"

#### Beta Execution

**Setup:**
- Feature is behind a feature flag (Beta: enabled for self-selected group)
- Instrumentation is in place (adoption, retention, errors)
- In-app feedback mechanism (surveys, chat, or email list)

**During beta:**
- Weekly: Check adoption and retention metrics
- Weekly: Synthesize user feedback (what are people saying?)
- Mid-beta: If major issues, fix them; if minor, note for post-launch
- Watch for "power users love it" vs "not useful" signals

**After beta:**
- Synthesize feedback (common themes, not individual comments)
- Decide: Do we need to redesign? Or is it good enough for partial rollout?
- Plan: What feedback do we address before GA? What's post-launch?

**Key question:** Is the core value there? If no, pivot or cancel before full rollout.

---

### Stage 3: Partial Rollout — Test with a Subset of Target Users

**Who:** Random sample of target users (not self-selected)
- Large group: 20-50% of target
- Random or stratified (ensure representation across geographies, segments)
- Not self-selected (they get it whether they signed up or not)

**Goal:** Gauge performance, engagement, and support load at scale

**Feedback quality:** Medium - representative, but less motivated than beta users to give detailed feedback

**Risk level:** Medium - large enough to see real issues, but not entire user base

**What to test:**
- Performance: Does it hold up under real scale?
- Support load: How many help requests/bugs surface?
- Engagement: What's adoption rate among random users (not self-selected)?
- Business metrics: Does it impact the metrics we care about?
- Infrastructure: Are there deployment, database, or infrastructure issues?

**Duration:** 2-4 weeks

**Success criteria:**
- Adoption: 15%+ of users try it (lower than beta since not self-selected)
- Errors: < 0.1% error rate; any critical bugs surfaced
- Support load: Sustainable (can support team handle volume?)
- Infrastructure: No scaling issues

**Typical outcome:** "It's stable at scale, support load is manageable" or "We found a critical bug affecting 1% of users"

#### Partial Rollout Execution

**Setup:**
- Feature is enabled for 20-50% of users (random selection or geographic rollout)
- Monitoring and alerting are strict (watch for anything abnormal)
- Support team is trained and ready
- Communications to users (optional: "We're testing a new feature for some of you")

**During partial rollout:**
- Daily: Check error rates, latency, system health
- Daily: Monitor new support tickets (search for complaints)
- Weekly: Check adoption and engagement metrics
- Weekly: Synthesize any issues (pattern or isolated?)
- If critical bug: Fix it, roll back, or pause further rollout

**After partial rollout:**
- Decide: Scale to 100%? Or fix more issues first?
- Plan: Any final improvements before GA?

**Key question:** Is it stable and valuable at scale? If yes, move to GA.

---

### Stage 4: General Availability (GA) — Rollout to All Target Users

**Who:** All target users who meet the criteria
- Full group: 100% of target
- Automatic (enabled for everyone in target)
- No opt-in/opt-out (unless explicitly designed that way)

**Goal:** Confirm assumptions and measure long-term value

**Feedback quality:** Low - users are just using it; not all give feedback

**Risk level:** High - full audience now sees it; any issue affects everyone

**What to test:**
- Long-term retention: Do users keep using it?
- Business metrics impact: Does it move the needle on what matters?
- Support load: Sustainable long-term?
- Competitive positioning: Does it help us vs competitors?

**Duration:** Ongoing (first month is most critical)

**Success criteria:**
- Stability: < 0.01% error rate
- Performance: No degradation vs baseline
- Adoption: Meets targets (specific to feature)
- Retention: Users continue using (specific to feature)
- Business impact: Moves target metric

#### GA Execution

**Setup:**
- Feature is enabled for all target users
- Monitoring, alerting, dashboards are live
- Support team is fully trained
- Communications to all users (launch announcement)

**During GA (first month):**
- Daily: Check error rates and performance
- Weekly: Check adoption and key business metrics
- Weekly: Synthesize support feedback (patterns, not individual cases)
- Respond to issues within SLA

**After GA (ongoing):**
- Shift to monitoring mindset
- Measure long-term adoption and retention
- Plan iteration/improvements based on feedback

---

## Decision Criteria: Advancing Between Stages

Use objective criteria to decide when to move forward. Don't let launches slip by repeating the same stage indefinitely.

### Alpha → Beta

**Move forward if:**
- [ ] Feature is stable (no crashes or data loss)
- [ ] Core flows are usable (alpha users can complete tasks without constant help)
- [ ] No architectural red flags (if there are, pause, fix, new alpha)

**Pause/repeat alpha if:**
- Crashes or critical bugs
- Unusable (unclear how to use, wrong approach)
- Architectural concerns

### Beta → Partial Rollout

**Move forward if:**
- [ ] Adoption rate: 30%+ of beta users tried it
- [ ] Retention rate: 50%+ of adopters used 3+ times (or meet your natural frequency threshold)
- [ ] Feedback: Clear theme that it's valuable (not "meh", but "useful")
- [ ] No critical bugs found that require redesign

**Pause/iterate if:**
- Adoption < 30% (nobody's using it, why?)
- Retention < 50% (people tried but didn't stick)
- Feedback is negative or mixed (unclear value)
- Critical bugs that require redesign

### Partial → GA

**Move forward if:**
- [ ] Adoption: 15%+ (lower than beta since not self-selected, but meaningful)
- [ ] Error rate: < 0.1%, no new critical bugs
- [ ] Support load: Sustainable (no surprise spike)
- [ ] Performance: Baseline metrics met

**Pause if:**
- Error rate > 0.1% or critical bugs
- Support overloaded (can't maintain quality)
- Performance degradation
- Adoption very low (something's wrong)

### Rollback Criteria (Any Stage)

Stop immediately if:
- **Data loss or corruption** (even if it affects 0.01% of users)
- **Security vulnerability** (any severity)
- **Complete feature failure** (X% of users can't use it at all)
- **Major business impact** (revenue, reputation, customer churn)

Otherwise, plan a fix and continue; don't overreact to isolated issues.

---

## Key Principles

### Incremental > All-at-Once

Shipping to 5% of users on day 1 and 100% by day 7 is much better than shipping to 100% on day 1. You catch issues at scale 1, not scale 100.

### Feedback Quality Decreases at Scale

Alpha users (5-50 people) will tell you the feature is confusing. Beta users (hundreds) will tell you it's not useful. Partial rollout (thousands) will find performance issues. GA (millions) will find rare edge cases.

**Each stage answers a different question.** Don't skip stages looking for the "right" answer; do the stages in order.

### Momentum vs Safety

It's tempting to skip stages ("We're confident, let's go to GA"). But:
- A week of beta feedback saves 2 weeks of user frustration
- A week of partial rollout catches issues before they're embarrassing
- The time you "save" by skipping stages is paid back 10x in support and fixes

### Communication at Each Stage

**Alpha:** "We're testing something; expect bugs"
**Beta:** "We're testing; feedback welcome"
**Partial:** "Some of you are seeing a new feature"
**GA:** "New feature is now available to everyone"

Be honest about the stage you're in.

---

## Cross-References

- [[launch-readiness]] — Cross-functional checklist at each stage
- [[tars-evaluation]] — How to measure adoption, retention, satisfaction

## Related

→ [[knowledge/graph/product-craft/_moc-product-craft|Product Craft]]
