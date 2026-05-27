---
tags: [strategy, decision-making, governance, reforge-mastering-pm, organization-design]
source-courses: [Reforge Mastering PM]
last-updated: 2026-03-28
aliases: ["decision architecture defines who makes which decisions and how they escalate"]
---

# Decision Architecture

**Decision Architecture** is the framework that defines who makes which decisions, how they're escalated, and how teams are empowered to move fast without creating chaos.

> **Core principle:** Decisions should be made at the lowest competent level, as close to customers as possible.

---

## The Core Problem

Without clear decision architecture:
- **Decision paralysis:** "Who's actually making this call?"
- **Bike-shedding:** Trivial decisions escalate to executive review
- **Bottlenecks:** Everything goes through one person
- **Misalignment:** Teams make conflicting decisions independently
- **Resentment:** "My decision got overruled and I don't understand why"

**Solution:** Clear decision architecture that specifies who decides what, when, and how.

---

## Decision Budgets: Type 1 vs Type 2 Decisions

**Decision Budget** = A framework for categorizing decisions by reversibility and impact.

### Type 1 Decisions: Irreversible, High-Impact

**Characteristics:**
- Reversing the decision would be costly and time-consuming
- High-impact if wrong (affects strategy, market position, big dollars)
- Need careful deliberation

**Examples:**
- "Go to market in Japan" (reversing = exit Japan market, expensive)
- "Rewrite core architecture" (reversing = revert codebase, months of work)
- "Change pricing model" (reversing = confuse customers, churn)
- "Hire/fire executive" (reversing = replace person, disruption)
- "Acquire company" (reversing = divest, complex)

**Decision process for Type 1:**
- ⏱️ **Timeline:** 2–4 weeks (careful deliberation)
- 👥 **Who decides:** Executive sponsor (CEO, board if needed)
- 📋 **Process:** Full due diligence, stakeholder input, written recommendation
- 📊 **Documentation:** Decision memo explaining rationale
- 🗳️ **Approval:** Written sign-off from decision-maker

**Decision authority matrix (Type 1):**

| Decision | Authority | Must Consult | Input |
|----------|-----------|---|---|
| Major product pivot | CEO | Executive team | Product strategy memo |
| Acquisition | CEO + Board | Exec team, legal, finance | Investment analysis |
| Major GTM change | VP Sales or CEO | All leaders | Market research, competitive analysis |
| Rewrite core system | VP Eng | Product, architecture leads | Technical RFCs, impact assessment |
| Major pricing change | CFO + CEO | Sales, product, finance | Pricing analysis, customer impact |

### Type 2 Decisions: Reversible, Lower-Impact

**Characteristics:**
- Reversing the decision is easy/cheap (revert, pivot, try something else)
- Lower-impact if wrong (affects one feature, team, small dollars)
- Can be made quickly by individuals

**Examples:**
- "Test A/B variant" (reversing = turn off test, takes hours)
- "Try new marketing channel" (reversing = stop spending, takes days)
- "Adjust feature priority" (reversing = replan, takes 1–2 days)
- "Change design direction" (reversing = redesign, takes days/weeks)
- "Use new tool" (reversing = switch back, takes hours)

**Decision process for Type 2:**
- ⏱️ **Timeline:** Same day or next day (move fast)
- 👥 **Who decides:** Individual contributor or team lead
- 📋 **Process:** Light review, fast feedback, minimal process
- 📊 **Documentation:** Slack message or quick memo (not formal)
- 🗳️ **Approval:** Verbal or asynchronous feedback

**Decision authority matrix (Type 2):**

| Decision | Authority | Must Consult | How |
|----------|-----------|---|---|
| Feature within roadmap | PM | N/A | Own authority |
| Design iteration | Designer | PM for feedback | Async design review |
| Marketing campaign | Growth lead | Marketing team | Weekly sync |
| Ops process change | Ops manager | Affected teams | Email async + 24h window |
| Tool/vendor switch | Team lead | Finance for cost | Slack discussion |

---

## Decision-Making Circles

For any significant decision, identify the circles of people involved.

### Circle 1: Decision-Making Circle

**Who:** Person making the decision + key stakeholders with domain expertise

**Responsibility:**
- Gather information
- Propose recommendation
- Make final call
- Own the consequences

**Example:** Decision to "enter enterprise market"
- **DRI (Directly Responsible Individual):** VP Product
- **Circle:** VP Product + VP Sales + VP Finance + VP Eng
- **Process:** Weekly meetings over 2 weeks; VP Product owns final decision

### Circle 2: Advisory Circle

**Who:** People who should be consulted but not voting

**Responsibility:**
- Provide perspective and expertise
- Challenge assumptions
- Input (but PM/DRI makes final call)

**Example:** Enter enterprise market
- **Advisory:** Head of Customer Success (customer impact perspective)
- **Advisory:** Head of Finance (margin analysis)
- **Process:** Present recommendation; gather concerns; incorporate feedback

### Circle 3: Informed Circle

**Who:** People who should be notified after decision is made

**Responsibility:**
- Get informed (don't learn via rumor mill)
- Understand context so they can execute effectively
- Ask clarifying questions

**Example:** Enter enterprise market
- **Informed:** All team members (planning changes ahead)
- **Process:** All-hands presentation explaining decision, rationale, next steps

### Decision Circle Template

For each major decision, map the circles:

```
DECISION: [What are we deciding?]

DRI: [Person accountable]

DECISION-MAKING CIRCLE:
- [Person 1]: [Their expertise]
- [Person 2]: [Their expertise]
Decision process: [How we'll decide]
Timeline: [Days/weeks]

ADVISORY CIRCLE:
- [Person 1]: [What they add]
- [Person 2]: [What they add]
How we'll gather input: [Meetings / email / surveys]

INFORMED CIRCLE:
- [Team 1]
- [Team 2]
How we'll communicate: [All-hands / email / memo]

DECISION & RATIONALE:
- Decision: [What we decided]
- Key factors: [Why we decided this]
- Trade-offs: [What we gave up]
- Next steps: [What happens next]
```

---

## Decision-Making Frameworks

### Framework 1: Reversibility-Based (RACI-like)

Use this when you need clear authority:

| Decision Type | Timeline | Authority | Process |
|---|---|---|---|
| **Type 1 (Irreversible, high-impact)** | 2–4 weeks | Executive sponsor | Full deliberation, written memo, board approval if $$ |
| **Type 2a (Reversible, high-impact)** | 1 week | Team lead + manager | Async discussion, documented decision |
| **Type 2b (Reversible, low-impact)** | Same day | Individual | Quick Slack discussion, self-decided |

### Framework 2: RACI Matrix

For cross-functional decisions, use RACI to clarify roles:

| Decision | R (Responsible) | A (Accountable) | C (Consulted) | I (Informed) |
|----------|---|---|---|---|
| Pricing strategy | Finance | CFO + CEO | Product, sales | All team |
| Product roadmap | PM | VP Product | Eng, design, sales | All |
| Design direction | Designer | Head of Design | PM, eng lead | Team |
| Marketing campaign | Growth | Growth lead | Creative, brand | Sales, exec |

**Definitions:**
- **R (Responsible):** Does the work
- **A (Accountable):** Final decision-maker; owns consequences
- **C (Consulted):** Provides input (before decision)
- **I (Informed):** Notified (after decision)

### Framework 3: Decision Log

Document decisions so future you (and future team members) understand the rationale.

**Format:**

```markdown
# Decision Log

## Decision: [Title]
- **Date:** [When decided]
- **DRI:** [Who decided]
- **Context:** [Why this mattered]
- **Options considered:** [Option A, B, C]
- **Decision:** [What we chose]
- **Rationale:** [Why we chose it]
- **Stakeholders:** [Who was impacted]
- **Timeline to re-evaluate:** [When we'd revisit]
- **Owner:** [Who tracks execution]

---

## Decision: Shift to enterprise-first GTM
- **Date:** Q2 2026
- **DRI:** VP Product (Sarah)
- **Context:** SMB segment showed <3% YoY growth; enterprise prospects requesting SSO and advanced permissions
- **Options considered:**
  - A: Maintain SMB focus (low effort, cap growth)
  - B: Shift 70% effort to enterprise, 30% to SMB (our choice)
  - C: Parallel run both (splits team)
- **Decision:** Option B (shift to enterprise-first)
- **Rationale:** Enterprise TAM is 10x larger; 3 pilots in progress with $2M+ potential ACV
- **Trade-offs:** SMB team reduces from 5 to 2 people; SMB growth may slow
- **Timeline to re-evaluate:** Q1 2027 (do we have 3+ enterprise customers?)
```

---

## Designing Decision Architecture for Your Team

### Size 0–10 (Startup)

**Pattern:** Founder decides everything (unless delegated)

**Decision process:**
- Type 1: Founder decides (with informal advisor input)
- Type 2: Individuals decide; inform founder

**Anti-pattern:** Everything goes through founder (bottleneck)

**How to improve:**
- Delegate Type 2 decisions early
- Create decision memo template so decisions are documented
- Weekly sync where team shares decisions and gets feedback

### Size 10–50 (Early Growth)

**Pattern:** Clear functional leads (PM, Eng, Design) make decisions in their domain

**Decision process:**
- Type 1 (cross-functional): Exec team decides (1–2 week process)
- Type 2 (within domain): Functional lead decides (daily)
- Type 2 (cross-functional): Async discussion + manager sign-off

**Decision authority:**
- **Product decisions:** VP Product
- **Engineering decisions:** VP Eng
- **Design decisions:** Head of Design
- **Marketing decisions:** VP Marketing
- **Sales decisions:** VP Sales
- **Cross-functional:** Requires exec sign-off

**Anti-pattern:** Every decision goes to CEO

**How to improve:**
- Write decision authorities down (one-pager)
- Create decision log (document rationale)
- Monthly exec reviews to spot conflicts
- Clear RACI for cross-functional decisions

### Size 50–200 (Scale-Up)

**Pattern:** Distributed decision-making; clear escalation path

**Decision architecture:**
- **Type 1 (irreversible, high-impact):** CEO + exec sponsor
- **Type 2a (reversible, high-impact):** VP + stakeholder sign-off
- **Type 2b (reversible, low-impact):** Team lead autonomous

**Governance structure:**
- **Weekly:** Each functional VP owns their domain decisions
- **Bi-weekly:** Cross-functional decisions (product, eng, design alignment)
- **Monthly:** Major initiatives (roadmap, strategy updates)
- **Quarterly:** Strategic decisions (go to market, M&A, etc.)

**Decision escalation:**
- Escalate only if: Reversibility is low + impact is high + functional overlap
- Don't escalate: Single-functional decisions (design lead owns design decisions)

**Anti-pattern:** Centralizing decisions as you grow; creates bottlenecks

**How to improve:**
- Document decision authorities for each function
- Create decision committee for cross-functional decisions
- Implement decision log (track ~20 major decisions/quarter)
- Quarterly decision audit (spot conflicts, over-centralization)

### Size 200+ (Enterprise)

**Pattern:** Distributed autonomous teams; clear guardrails; escalation only for major strategy

**Decision framework:**
- **Autonomous:** Teams own all Type 2 decisions
- **Collaborative:** Cross-functional teams share Type 1 decisions
- **Strategic:** CEO + board owns company-level Type 1 decisions

**Governance:**
- **Daily:** Team-level decisions (no escalation)
- **Weekly:** Cross-team decisions (working groups)
- **Monthly:** Department decisions (VP level)
- **Quarterly:** Strategic decisions (exec + board)

**Escalation criteria (only escalate if):**
- Reversibility is very low (can't undo in <1 month)
- Impact is $1M+ or >20% metric impact
- Functional conflict (multiple VPs disagree)
- Strategic (affects 2+ years of roadmap)

**Anti-pattern:** Too many escalations; slow decision-making

**How to improve:**
- Publish decision framework for all employees
- Train managers on decision authority
- Decision log visible to company (transparency)
- Quarterly reviews of escalated decisions

---

## Common Decision-Making Anti-Patterns

### Anti-Pattern 1: Decision by Committee
**Problem:** Every decision requires 5+ people to sign off → slow, no accountability
**Fix:** Clear DRI (Directly Responsible Individual) who makes call after listening

### Anti-Pattern 2: Reversing Decisions Frequently
**Problem:** No decision sticks → team frustrated, low trust
**Fix:** Give decisions 4–8 weeks to work before reversing (unless data is shocking)

**Exception:** Type 2 decisions can be reversed fast; Type 1 shouldn't be reversed without major new info

### Anti-Pattern 3: No Documentation
**Problem:** 6 months later, "Why did we choose this?" → No one remembers
**Fix:** Decision log for all Type 1 + important Type 2 decisions

### Anti-Pattern 4: Escalating Type 2 Decisions
**Problem:** CEO reviewing marketing tactics; bottleneck, demoralizes team
**Fix:** Clear authority matrix; Type 2 decisions stay at lowest competent level

### Anti-Pattern 5: Deciding Without Stakeholder Input
**Problem:** Make decision; stakeholders blindsided; resentment
**Fix:** Advisory circle; get input before deciding

### Anti-Pattern 6: No Timeline
**Problem:** "When will this be decided?" → Delays execution
**Fix:** Every decision has timeline (Type 1: 2 weeks, Type 2: 1 day)

---

## When to Centralize vs. Decentralize Decisions

### Centralize (Make at Company Level)

✅ **Centralize when:**
- Decision is irreversible (Type 1)
- Decision affects multiple teams
- Decision is strategic (2+ year impact)
- Decision requires company-wide alignment

**Examples:**
- Go-to-market strategy
- Major product pivot
- Pricing changes
- New business line entry
- Acquisitions

### Decentralize (Make at Team Level)

✅ **Decentralize when:**
- Decision is reversible (Type 2)
- Decision affects only one team
- Decision is tactical (1-quarter impact)
- Clear functional owner

**Examples:**
- Feature prioritization within roadmap
- Design iteration
- Marketing campaign tactics
- Hiring within approved budget
- Tool/vendor selection for team

### Hybrid Approach (Best Practice)

```
STRATEGIC (Centralized)
↓
Inform strategic decisions (roadmap, positioning, channels)
↓
TACTICAL (Decentralized)
↓
Teams execute; make daily Type 2 decisions autonomously
↓
Escalate only if: Reversibility is low + impact is high
```

**Example:**
- **Centralized:** "We're entering enterprise market" (strategy)
- **Decentralized:** "This quarter, the enterprise team focuses on SSO integration" (tactical)
- **Escalate:** "Enterprise GTM isn't working; should we pivot back to SMB?" (strategy + data)

---

## Building a Decision-Making Culture

### Phase 1: Document Decision Authorities

**Deliverable:** One-page document per function

```markdown
# Product Decision Authority

## Type 1 Decisions (Reversible, High-Impact)
**Authority:** VP Product (owns final call)
**Advisory:** VP Eng, Head of Design, VP Sales
**Process:** 2-week deliberation period
**Examples:**
- Major product pivot
- New product line launch
- Go-to-market strategy change

## Type 2a Decisions (Reversible, Medium-Impact)
**Authority:** PM owner (owns final call)
**Advisory:** Design lead, Eng lead
**Process:** 1-week discussion
**Examples:**
- Quarterly roadmap prioritization
- Feature scope changes
- Customer feedback integration

## Type 2b Decisions (Reversible, Low-Impact)
**Authority:** PM (autonomous)
**Advisory:** None required
**Process:** Same-day or next-day
**Examples:**
- Feature rollout % and timeline
- A/B test hypothesis
- Copy/messaging iteration

## Escalation Criteria
Escalate to VP if:
- Reversibility is very low (hard to undo)
- Impact is $1M+ or >10% metric change
- Functional conflict (unclear domain)
```

### Phase 2: Create Decision-Making Rituals

**Weekly decision meeting (30 min):**
- Functional lead presents 2–3 major decisions from week
- Quick discussion (5 min per decision)
- Log in decision tracker

**Monthly decision review (1 hour):**
- Review past month's decisions
- Spot conflicts/reversals
- Discuss learnings
- Update authorities if needed

**Quarterly governance review (2 hours):**
- Are we centralizing too much?
- Are teams moving fast?
- Do we need to adjust authorities?

### Phase 3: Transparency & Documentation

**Tools:**
- Shared decision log (Google Sheets or Notion)
- Decision memo template
- Clear RACI matrix for each initiative

**Visibility:**
- All decisions ≥ $500k impact listed publicly
- Decision log shared with whole company (transparency)
- Monthly decision roundup in all-hands

---

## Decision Architecture Template

Use this to design decision architecture for your org:

```markdown
# Decision Architecture: [Company/Product]

## Decision Budget Framework

### Type 1 Decisions (Irreversible, High-Impact)
**Definition:** [Examples]
**Timeline:** [2-4 weeks]
**Authority:** [Who decides]
**Process:**
- Advisory circle: [Who's consulted]
- Documentation: [Decision memo]
- Approval: [Who signs off]

### Type 2 Decisions (Reversible)
**Type 2a:** Medium-impact, 1-week timeline, [Authority]
**Type 2b:** Low-impact, same-day timeline, [Authority]

## Decision Authority Matrix

[RACI matrix with decisions × functions]

## Escalation Criteria

Escalate a Type 2 decision to VP if:
- [ ] Reversibility is very low (can't undo in <1 month)
- [ ] Impact is >$1M or >10% metric
- [ ] Functional conflict (2+ departments affected)
- [ ] [Custom criteria for your org]

## Governance Cadence

- **Weekly:** Function leads log decisions (30 min sync)
- **Monthly:** Decision review + conflict resolution (1 hour)
- **Quarterly:** Governance audit (2 hours)

## Decision-Making Circles

**For major decisions, identify:**
- **Decision-making circle:** [DRI + key stakeholders]
- **Advisory circle:** [Who's consulted]
- **Informed circle:** [Who's notified]

## Decision Documentation

All Type 1 + important Type 2 decisions logged in [Google Sheets / Notion] with:
- Date, DRI, context
- Options considered
- Decision + rationale
- Trade-offs
- Timeline to re-evaluate
```

---

## Cross-References

- [[empowering-specs]] — Specification templates to empower decision-making
- [[development-playbook]] — How decisions flow into execution
- [[okr-loops]] — Using decisions to execute against OKRs

---

## Key Takeaways

1. **Clarity beats perfection.** A clear decision-making framework (even if not perfect) beats ambiguity.
2. **Type 1 vs. Type 2 changes everything.** Reversible decisions can be made fast; irreversible need careful deliberation.
3. **DRI owns the call.** Clarity on who decides prevents bike-shedding and resentment.
4. **Document major decisions.** Decision log is your org's institutional memory.
5. **Decentralize Type 2 decisions.** Push authority as low as possible; escalate only when necessary.
6. **Use decision circles.** Clear advisory and informed circles prevent blindsiding.
7. **Avoid common anti-patterns.** Death by committee, no documentation, reversing decisions too fast.
8. **Scale your framework.** Architecture for 10 people won't work for 100; be intentional as you grow.

---

## Related

→ [[knowledge/graph/product-craft/_moc-product-craft|Product Craft]]
→ [[papaya/org/decisions/_moc-decisions|Papaya decisions]]
