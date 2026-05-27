---
name: roam-risk
description: |
  ROAM risk status log: Track risks through Resolved, Owned, Accepted, or Mitigated states.
  Prevents risks from being forgotten; escalates when thresholds breached.
  TRIGGERS: Project kickoff, weekly risk reviews, when new risks surface, escalation gates.
topic: comms
subtopic: risk
output: ROAM risk log (live document or status report)
kb-source:
  - PM-Knowledge-Base/10-Frameworks-Reference/fever.md
---

# ROAM Risk Log: Resolved, Owned, Accepted, Mitigated

> **One-liner**: Track risks systematically so they don't blindside you. Move them from Owned → Mitigated → Resolved.

---

## When to Use

- **Project kickoff**: Identify risks upfront (don't wait for surprises)
- **Weekly status checks**: Are risks still relevant? Any new ones?
- **Gate reviews**: Before moving to next phase, verify risks are owned or mitigated
- **Escalations**: Risks that breach thresholds or go unowned
- **Post-mortems**: What risks did we miss? How do we catch them next time?

---

## Required Inputs

- **Risk description**: What could go wrong?
- **Probability**: Likely / Possible / Unlikely
- **Impact**: High / Medium / Low (if it happens, what's the damage?)
- **Owner**: Who is actively managing this risk?
- **Status**: Resolved / Owned / Accepted / Mitigated
- **Mitigation strategy**: What's the plan if this happens?

---

## The Framework

### The Four States

#### 1. **Resolved**
The risk is gone. It either didn't happen or we eliminated it.

**Examples:**
- "Vendor X lost SOC2" → Switch vendors → RESOLVED
- "Database migration might fail" → Test in staging, rollback plan ready → RESOLVED
- "Key engineer might leave" → Stock options offered, counteroffer made → RESOLVED

**How to get here:**
- Mitigations worked (risk no longer exists)
- Risk was unlikely and didn't materialize
- Different approach eliminates the risk entirely

#### 2. **Owned**
Someone is actively working to mitigate this risk. Status is improving.

**Examples:**
- "API dependency might be slow" → Eng is optimizing, caching, and testing latency → OWNED
- "Budget might overrun" → Finance is tracking spend weekly; pausing lower-priority work if needed → OWNED
- "Feature might not adopt" → Product is A/B testing, studying friction, designing UX improvements → OWNED

**How to get here:**
- Assign an owner (not "we'll handle it" but "[Name] owns this")
- Define what "mitigation" means (not vague, but specific actions)
- Set a timeline (when will this be resolved?)

#### 3. **Accepted**
The risk will likely happen, but we've decided it's acceptable. No mitigation efforts.

**Examples:**
- "Vendor lock-in is inevitable" → Accepted risk; cost/benefit favors buying SaaS anyway
- "Feature launch might slip 2 weeks" → Accepted; it's low priority, so we're OK with risk
- "We're learning microservices as we build" → Accepted; learning curve is worth the upside

**How to get here:**
- Explicit decision (not lazy, but deliberate choice)
- Clear tradeoff: "We accept risk X because benefit Y outweighs it"
- Only for low-impact risks or where mitigation cost exceeds benefit

#### 4. **Mitigated**
We've taken action to reduce the impact or probability. Risk still exists, but it's managed.

**Examples:**
- "Database might go down" → Mitigated with automated backups, failover, monitoring → MITIGATED
- "Timeline might slip" → Mitigated with 20% buffer, phased rollout, flexible scope → MITIGATED
- "Enterprise deal might fall through" → Mitigated with contract terms, legal review, relationship checks → MITIGATED

**How to get here:**
- Execute specific mitigations (not just "plan to mitigate" but actual actions taken)
- Verify mitigations work (test, monitor, measure)
- Accept remaining risk (you've reduced it, not eliminated it)

### How to Transition

```
Identified Risk
    ↓
OWNED (someone is actively working)
    ↓
Either RESOLVED (problem solved), MITIGATED (problem reduced), or ACCEPTED (OK with risk)
    ↓
Document status + move on or escalate if needed
```

**Key rule**: Risks should never stay in "Owned" forever. Set a deadline for when it moves to Resolved/Mitigated/Accepted.

---

## ROAM Log Structure

### Weekly Risk Check-in

```markdown
# Risk Log — [Project Name]

Last updated: [Date]
Owner: [PM Name]
Stakeholders: [Who should know about these risks]

## Active Risks (Status: Owned / Mitigated)

### Risk 1: [Brief description]
- **Status**: OWNED
- **Probability**: [Likely / Possible / Unlikely]
- **Impact**: [High / Medium / Low]
- **Owner**: [Name]
- **Mitigation**: [What we're doing about it]
- **Timeline**: By [Date] we will [action]
- **Escalation threshold**: If [condition], escalate to [Stakeholder]

---

### Risk 2: [Brief description]
- **Status**: MITIGATED
- **Probability**: [What was it before mitigation? What is it now?]
- **Impact**: [Reduced from High to Medium by mitigation]
- **Owner**: [Name]
- **Mitigation**: [What we did]
- **Monitor**: [How do we know if mitigation is working?]

---

## Accepted Risks

### Risk A: [Brief description]
- **Status**: ACCEPTED
- **Probability**: Likely
- **Impact**: Medium
- **Why we accept it**: [Tradeoff analysis: benefit outweighs risk]
- **Escalation**: If [condition], we'd revisit this decision

---

## Resolved Risks

### Risk X: [Brief description] ✓
- **Status**: RESOLVED
- **How resolved**: [What we did or what happened]
- **Lesson learned**: [What do we apply to future projects?]
```

### Format for Escalation

If a risk moves from OWNED to critical (unowned, about to impact), escalate:

```markdown
# ESCALATION: [Risk Name]

**Status**: OWNED → CRITICAL (owner unable to resolve)

**Situation:**
- Risk: [Description]
- Timeline: Impact expected [Date]
- Owner has [tried X, Y, Z] but situation not improving

**What we need:**
- Decision from [Stakeholder] on [Option A vs B]
- Resources: [Additional budget / headcount / vendor approval]
- Escalation level: [Eng lead / Director / VP / CEO]

**Recommend:**
[Your recommendation on how to handle this]
```

---

## Common Risk Categories

### Technical Risks
- **Learning curve**: New technology unfamiliar to team
- **Dependency**: Relying on third-party service, API, vendor
- **Performance**: System might not scale or load times might be slow
- **Integration**: API integration might fail or be slower than expected
- **Security**: Data handling, compliance, or vulnerability risk
- **Data consistency**: Distributed systems might have sync issues

### Schedule Risks
- **Timeline slip**: Underestimated effort, unexpected blockers
- **Resource constraints**: Team too small, key person unavailable
- **Dependency delays**: Waiting for another team, vendor, or approval
- **Scope creep**: Requirements expanding mid-project

### Business Risks
- **Deal risk**: Customer deal might fall through
- **Market risk**: Competitive move, market shift makes feature irrelevant
- **Adoption risk**: Feature ships but users don't adopt
- **Budget risk**: Costs overrun, vendor price increases
- **Talent risk**: Key team member leaves

### Process Risks
- **Communication breakdown**: Stakeholders misaligned on priorities
- **Decision delays**: Waiting for approval or alignment
- **Testing gaps**: QA insufficient, edge cases not covered
- **Launch risk**: Announcement/GTM not ready

---

## Example Risk Log

```markdown
# Risk Log — Q1 Feature Launch

**Owner**: [PM Name]
**Last updated**: Mar 24, 2026
**Next review**: Mar 31, 2026

---

## OWNED RISKS (Active Mitigation)

### Risk 1: API latency might be > 200ms
- **Status**: OWNED
- **Probability**: Possible (50%)
- **Impact**: High (would delay launch)
- **Owner**: [Eng Lead]
- **Mitigation**:
  - Caching layer added (Redis)
  - Load testing scheduled for this week
  - Fallback API endpoint identified
- **Timeline**: Latency testing complete by Mar 28
- **Escalation threshold**: If P99 latency > 250ms on test, escalate to Eng Director
- **Last update**: Mar 24 — caching layer in staging, first tests show 30% improvement

---

### Risk 2: Feature adoption might be < 5%
- **Status**: OWNED
- **Probability**: Possible (60%)
- **Impact**: Medium (would require iteration)
- **Owner**: [Product Lead]
- **Mitigation**:
  - In-app tutorial added (being designed now)
  - Onboarding email sequence written
  - Early access for 100 power users to gather feedback
- **Timeline**: Tutorial ready by Apr 1; email sequence by Apr 5
- **Escalation threshold**: If adoption < 5% at 2-week mark, we iterate (not escalation, just plan)
- **Last update**: Mar 24 — tutorial design in review; early access signup started

---

## MITIGATED RISKS (Addressed, But Still Possible)

### Risk 3: Vendor dependency (Stripe payments)
- **Status**: MITIGATED
- **Probability**: Before mitigation: Possible (20%) | After: Unlikely (5%)
- **Impact**: High (would block payments)
- **Mitigation taken**:
  - Backup payment processor (Square) integrated
  - Automatic failover logic tested
  - SLA agreement signed with Stripe (99.95% uptime guaranteed)
  - Monitoring set up for outages
- **Monitor**: Stripe status dashboard + daily checks
- **Owner**: [Platform Eng]
- **Last update**: Mar 24 — failover tested successfully; no recent Stripe incidents

---

### Risk 4: Enterprise customer churn if performance degrades
- **Status**: MITIGATED
- **Probability**: Before: Likely (70%) | After: Possible (30%)
- **Impact**: High ($500K ARR at risk)
- **Mitigation taken**:
  - Performance guardrails added (alert if P99 > 200ms)
  - SLA commitment to Acme Corp (99.95% uptime, <200ms latency)
  - Dedicated support engineer assigned
  - Weekly health checks with customer
- **Monitor**: SLA dashboard, weekly customer touchbase
- **Owner**: [Customer Success]
- **Last update**: Mar 24 — SLA metrics on track; no degradation detected

---

## ACCEPTED RISKS (No Mitigation Effort)

### Risk 5: Vendor lock-in with SaaS solution
- **Status**: ACCEPTED
- **Probability**: Likely (80%)
- **Impact**: Medium (switching cost if needed)
- **Why accepted**:
  - Cost of building equivalent = $500K + 6 months
  - Benefit of SaaS (speed, reliability, no ops) outweighs switching cost
  - Can migrate if needed (difficult but possible)
- **Escalation**: If vendor loses SOC2 or has major security incident, we'd reconsider
- **Owner**: [PM]
- **Last update**: Mar 24 — vendor still SOC2 compliant; no concerns

---

## RESOLVED RISKS (Eliminated) ✓

### Risk X: Authentication might be too complex ✓
- **Status**: RESOLVED
- **How resolved**: Simplified auth flow from 5 steps to 2 steps; added OAuth option
- **Impact**: Reduced auth support tickets by 60%
- **Lesson learned**: Complexity kills adoption. Always test with users early.

### Risk Y: Engineer unfamiliarity with microservices ✓
- **Status**: RESOLVED
- **How resolved**: Hired senior platform engineer who led training; team shipped first service successfully
- **Lesson learned**: Invest in team capability for complex decisions. Knowledge transfer matters.

---

## Summary & Escalation

**Green** (Low risk): Risks 3, 4, 5 — well-managed, no action needed

**Yellow** (Medium risk): Risk 1, 2 — actively owned, on track; no escalation needed yet

**Red** (High risk): None currently. Risk 1 would escalate if latency > 250ms.

**Next review**: Mar 31, 2026
```

---

## Output Conventions

- **Probability**: Likely (70%+) / Possible (30-70%) / Unlikely (<30%)
- **Impact**: High (project/deal at risk) / Medium (timeline/cost impact) / Low (minor issue)
- **Owner**: [Specific name], not "the team" or "we"
- **Timeline**: By [Date] we will [action]; not vague
- **Escalation threshold**: Be specific: "If X happens, escalate to Y"
- **Status update**: What changed since last review? Is mitigation working?

---

## Common Mistakes

1. **No owner**: "We're mitigating this risk" → Who specifically? Assign a name.
2. **Vague mitigations**: "We'll be careful" → Not actionable. Need specific tactics.
3. **Risks stay in OWNED forever**: Set a deadline to move to Resolved/Mitigated/Accepted.
4. **Not escalating when needed**: Risk breaches threshold but nobody acts → Risk happens.
5. **Ignoring accepted risks**: "We're OK with it" but then surprised when it happens → Document it.

---

## Weekly Risk Rhythm

**Monday**: Review risk log; flag any new risks
**Tuesday-Thursday**: Owners execute mitigations
**Friday**: Quick check-in on progress; update status
**Monthly**: Deep dive on which risks were right/wrong; lessons for next project

---

## Related Skills
- [[one-pager]] — Escalation decision document if risk threshold breached
- [[adr]] — Technical risk documentation in decisions
- [[stakeholder-update]] — Risk communication to leadership

