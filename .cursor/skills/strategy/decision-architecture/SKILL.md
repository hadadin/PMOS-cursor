---
name: decision-architecture
description: |
  Define decision authority framework: Type 1 (irreversible) vs Type 2 (reversible) decisions, decision circles (Core, Advisory, Informed), and escalation criteria.

  TRIGGERS: Use when designing decision processes, clarifying authority, reducing bottlenecks, or building decision culture.
topic: strategy
subtopic: decisions
output: Decision Architecture document with authority matrix and decision budget
kb-source: PM-Knowledge-Base/01-Strategy/decision-architecture.md
---

# Decision Architecture Skill

> **One-liner**: Define who makes which decisions (Type 1 vs Type 2), how they're escalated, and who's involved (Decision-making circle vs Advisory vs Informed) to move fast without creating chaos.

---

## When to Use

- **Designing decision processes** for your org or product area
- **Clarifying authority** when there's ambiguity ("Who decides this?")
- **Reducing bottlenecks** when everything escalates to leadership
- **Empowering teams** to make Type 2 decisions without approval
- **Building decision culture** with clear documentation and transparency

---

## Required Inputs

Before generating a decision architecture, provide:
- **Team size and structure** (how many people? org chart?)
- **Types of decisions you make** (product, technical, business, prioritization, etc.)
- **Current pain points** (what decisions get stuck? who bottlenecks?)
- **Stakeholder map** (who needs input on decisions?)
- **Company stage** (startup, growth-stage, scale-up, enterprise?)
- **Risk tolerance** (how much can teams decide autonomously?)

---

## The Framework: Decision Budget

**Decision Budget** = A framework for categorizing decisions by reversibility and impact.

### Type 1 Decisions: Irreversible, High-Impact

**Characteristics**:
- Reversing would be costly and time-consuming
- High-impact if wrong (affects strategy, market position, big dollars)
- Need careful deliberation

**Examples**:
- "Go to market in Japan" (reversing = exit Japan, expensive)
- "Rewrite core architecture" (reversing = revert codebase, months of work)
- "Change pricing model" (reversing = confuse customers, churn)
- "Hire/fire executive" (reversing = replace person, disruption)
- "Acquire company" (reversing = divest, complex)
- "Enter new business line" (reversing = shutdown, difficult)

**Decision process for Type 1**:
- ⏱️ **Timeline**: 2–4 weeks (careful deliberation)
- 👥 **Who decides**: Executive sponsor (CEO, board if needed)
- 📋 **Process**: Full due diligence, stakeholder input, written recommendation
- 📊 **Documentation**: Decision memo explaining rationale
- 🗳️ **Approval**: Written sign-off from decision-maker

**Decision Authority Matrix (Type 1)**:

| Decision | Authority | Must Consult | Input |
|----------|-----------|---|---|
| Major product pivot | CEO | Executive team | Product strategy memo |
| Acquisition | CEO + Board | Exec team, legal, finance | Investment analysis |
| Major GTM change | VP Sales or CEO | All leaders | Market research, competitive analysis |
| Rewrite core system | VP Eng | Product, architecture leads | Technical RFCs, impact assessment |
| Major pricing change | CFO + CEO | Sales, product, finance | Pricing analysis, customer impact |

---

### Type 2 Decisions: Reversible, Lower-Impact

**Characteristics**:
- Reversing is easy/cheap (revert, pivot, try something else)
- Lower-impact if wrong (affects one feature, team, small dollars)
- Can be made quickly by individuals

**Examples**:
- "Test A/B variant" (reversing = turn off test, takes hours)
- "Try new marketing channel" (reversing = stop spending, takes days)
- "Adjust feature priority" (reversing = replan, takes 1–2 days)
- "Change design direction" (reversing = redesign, takes days/weeks)
- "Use new tool" (reversing = switch back, takes hours)
- "Change onboarding flow" (reversing = rollback, takes hours)

**Decision process for Type 2**:
- ⏱️ **Timeline**: Same day or next day (move fast)
- 👥 **Who decides**: Individual contributor or team lead
- 📋 **Process**: Light review, fast feedback, minimal process
- 📊 **Documentation**: Slack message or quick memo (not formal)
- 🗳️ **Approval**: Verbal or asynchronous feedback

**Decision Authority Matrix (Type 2)**:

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

**Who**: Person making the decision + key stakeholders with domain expertise

**Responsibility**:
- Gather information
- Propose recommendation
- Make final call
- Own the consequences

**Size**: 3–5 people typically

**Example**: Decision to "enter enterprise market"
- **DRI (Directly Responsible Individual)**: VP Product
- **Circle members**: VP Product + VP Sales + VP Finance + VP Eng
- **Process**: Weekly meetings over 2 weeks; VP Product owns final decision

---

### Circle 2: Advisory Circle

**Who**: People who should be consulted but not voting

**Responsibility**:
- Provide perspective and expertise
- Challenge assumptions
- Input (but PM/DRI makes final call)

**Size**: 2–4 people typically

**Example**: Enter enterprise market
- **Advisory**: Head of Customer Success (customer impact perspective)
- **Advisory**: Head of Finance (margin analysis)
- **Process**: Present recommendation; gather concerns; incorporate feedback

---

### Circle 3: Informed Circle

**Who**: People who should be notified after decision is made

**Responsibility**:
- Get informed (don't learn via rumor mill)
- Understand context so they can execute effectively
- Ask clarifying questions

**Size**: Everyone else; optional all-hands

**Example**: Enter enterprise market
- **Informed**: All team members (planning changes ahead)
- **Process**: All-hands presentation explaining decision, rationale, next steps

---

## Building Decision Architecture: Step-by-Step

### Step 1: Categorize Your Decisions

**List 10–15 decisions** your team makes regularly:

| Decision Type | Examples |
|---|---|
| Product | Feature prioritization, scope cuts, roadmap changes |
| Technical | Architecture choices, tech stack, infrastructure |
| Business | Pricing, GTM, partnerships, M&A |
| Organization | Hiring, team structure, budget allocation |
| Process | How we do standups, reviews, retros |

---

### Step 2: Classify as Type 1 or Type 2

For each decision, ask:
- **Reversibility**: Can we undo this easily (in <1 month)?
  - If yes → Type 2
  - If no → Type 1

- **Impact**: What's the cost if wrong?
  - High impact + irreversible → Type 1
  - Low impact or reversible → Type 2

**Example classification**:

| Decision | Reversible? | Impact | Type |
|----------|---|---|---|
| Feature prioritization | Yes (replan) | Medium | Type 2a |
| Pricing change | No (confuse customers) | High | Type 1 |
| A/B test variant | Yes (turn off) | Low | Type 2b |
| Go to market in Japan | No (exit = expensive) | High | Type 1 |
| Design iteration | Yes (redesign) | Medium | Type 2a |

---

### Step 3: Define Authority for Each Type

**Type 1 (Irreversible, High-Impact)**:
- Authority: Executive sponsor (CEO, board if needed)
- Timeline: 2–4 weeks
- Process: Full deliberation, written recommendation, sign-off
- Documentation: Decision memo

**Type 2a (Reversible, Medium-Impact)**:
- Authority: Team lead + manager
- Timeline: 1 week
- Process: Async discussion, documented decision
- Documentation: Slack message or quick memo

**Type 2b (Reversible, Low-Impact)**:
- Authority: Individual contributor
- Timeline: Same day or next day
- Process: Quick Slack discussion, self-decided
- Documentation: Informal (or none)

---

### Step 4: Document Decision Authority Matrix

Use RACI framework to clarify roles:

| Decision | R (Responsible) | A (Accountable) | C (Consulted) | I (Informed) |
|----------|---|---|---|---|
| Pricing strategy | Finance | CFO + CEO | Product, sales | All team |
| Product roadmap | PM | VP Product | Eng, design, sales | All |
| Design direction | Designer | Head of Design | PM, eng lead | Team |
| Marketing campaign | Growth | Growth lead | Creative, brand | Sales, exec |

**Definitions**:
- **R (Responsible)**: Does the work
- **A (Accountable)**: Final decision-maker; owns consequences
- **C (Consulted)**: Provides input (before decision)
- **I (Informed)**: Notified (after decision)

---

### Step 5: Define Escalation Criteria

**When do you escalate a Type 2 decision to Type 1?**

Escalate only if:
- ✅ Reversibility is very low (can't undo in <1 month)
- ✅ Impact is $1M+ or >10% metric impact
- ✅ Functional conflict (multiple VPs disagree)
- ✅ Strategic (affects 2+ years of roadmap)

**Examples**:
- ✅ "Should we change our pricing tier?" → Escalate (high impact)
- ✅ "Should we enter new market?" → Escalate (strategic)
- ❌ "Should we change copy in email?" → Own authority (reversible, low impact)
- ❌ "Should we test new ad channel?" → Own authority (reversible)

---

## Decision Architecture by Company Size

### Size 0–10 (Startup)

**Pattern**: Founder decides everything (unless delegated)

**Decision process**:
- Type 1: Founder decides (with informal advisor input)
- Type 2: Individuals decide; inform founder

**Anti-pattern**: Everything goes through founder (bottleneck)

**How to improve**:
- Delegate Type 2 decisions early
- Create decision memo template so decisions are documented
- Weekly sync where team shares decisions and gets feedback

---

### Size 10–50 (Early Growth)

**Pattern**: Clear functional leads (PM, Eng, Design) make decisions in their domain

**Decision process**:
- Type 1 (cross-functional): Exec team decides (1–2 week process)
- Type 2 (within domain): Functional lead decides (daily)
- Type 2 (cross-functional): Async discussion + manager sign-off

**Decision authority**:
- **Product decisions**: VP Product
- **Engineering decisions**: VP Eng
- **Design decisions**: Head of Design
- **Marketing decisions**: VP Marketing
- **Sales decisions**: VP Sales
- **Cross-functional**: Requires exec sign-off

**Anti-pattern**: Every decision goes to CEO

**How to improve**:
- Write decision authorities down (one-pager)
- Create decision log (document rationale)
- Monthly exec reviews to spot conflicts
- Clear RACI for cross-functional decisions

---

### Size 50–200 (Scale-Up)

**Pattern**: Distributed decision-making; clear escalation path

**Decision architecture**:
- **Type 1 (irreversible, high-impact)**: CEO + exec sponsor
- **Type 2a (reversible, high-impact)**: VP + stakeholder sign-off
- **Type 2b (reversible, low-impact)**: Team lead autonomous

**Governance structure**:
- **Weekly**: Each functional VP owns their domain decisions
- **Bi-weekly**: Cross-functional decisions (product, eng, design alignment)
- **Monthly**: Major initiatives (roadmap, strategy updates)
- **Quarterly**: Strategic decisions (go to market, M&A, etc.)

**Decision escalation**:
- Escalate only if: Reversibility is low + impact is high + functional overlap
- Don't escalate: Single-functional decisions (design lead owns design decisions)

**Anti-pattern**: Centralizing decisions as you grow (creates bottlenecks)

**How to improve**:
- Document decision authorities for each function
- Create decision committee for cross-functional decisions
- Implement decision log (track ~20 major decisions/quarter)
- Quarterly decision audit (spot conflicts, over-centralization)

---

### Size 200+ (Enterprise)

**Pattern**: Distributed autonomous teams; clear guardrails; escalation only for major strategy

**Decision framework**:
- **Autonomous**: Teams own all Type 2 decisions
- **Collaborative**: Cross-functional teams share Type 1 decisions
- **Strategic**: CEO + board owns company-level Type 1 decisions

**Escalation criteria** (only escalate if):
- Reversibility is very low (can't undo in <1 month)
- Impact is $1M+ or >20% metric impact
- Functional conflict (multiple VPs disagree)
- Strategic (affects 2+ years of roadmap)

**Anti-pattern**: Too many escalations; slow decision-making

**How to improve**:
- Publish decision framework for all employees
- Train managers on decision authority
- Decision log visible to company (transparency)
- Quarterly reviews of escalated decisions

---

## Output Template

Use this exact structure for your generated decision architecture:

```markdown
# Decision Architecture: [Company/Product]

---

## Decision Budget Framework

### Type 1 Decisions (Irreversible, High-Impact)
**Definition**: [Examples]
**Timeline**: [2-4 weeks]
**Authority**: [Who decides]
**Process**:
- Advisory circle: [Who's consulted]
- Documentation: [Decision memo]
- Approval: [Who signs off]

**Examples**:
- [Type 1 example 1]
- [Type 1 example 2]
- [Type 1 example 3]

### Type 2 Decisions (Reversible)
**Type 2a:** Medium-impact, 1-week timeline, [Authority]
- **Examples**: [Example 1], [Example 2]

**Type 2b:** Low-impact, same-day timeline, [Authority]
- **Examples**: [Example 1], [Example 2]

---

## Decision Authority Matrix

| Decision | Type | Authority | Consulted | Process | Timeline |
|----------|------|-----------|-----------|---------|----------|
| [Decision 1] | [Type] | [Who] | [Consulted] | [How] | [When] |
| [Decision 2] | [Type] | [Who] | [Consulted] | [How] | [When] |

---

## Decision-Making Circles (for Type 1)

**Format for major decision**:

### Decision: [What are we deciding?]
**DRI**: [Person accountable]

**DECISION-MAKING CIRCLE**:
- [Person 1]: [Their expertise]
- [Person 2]: [Their expertise]

**ADVISORY CIRCLE**:
- [Person 1]: [What they add]
- [Person 2]: [What they add]

**INFORMED CIRCLE**:
- [Team 1]
- [Team 2]

**Process**: [How we'll decide]
**Timeline**: [Days/weeks]

---

## Escalation Criteria

Escalate a Type 2 decision to Type 1 if:
- [ ] Reversibility is very low (can't undo in <1 month)
- [ ] Impact is >$1M or >10% metric change
- [ ] Functional conflict (2+ departments affected)
- [ ] Strategic (affects 2+ years of roadmap)

---

## Governance Cadence

- **Daily**: Team-level Type 2 decisions (no escalation)
- **Weekly**: Function leads log major decisions
- **Monthly**: Decision review + conflict resolution
- **Quarterly**: Governance audit

---

## Decision Documentation

**Decision Log Template** (for Type 1 + important Type 2):

```
## Decision: [Title]
- **Date**: [When decided]
- **DRI**: [Who decided]
- **Context**: [Why this mattered]
- **Options considered**: [Option A, B, C]
- **Decision**: [What we chose]
- **Rationale**: [Why we chose it]
- **Trade-offs**: [What we gave up]
- **Timeline to re-evaluate**: [When we'd revisit]
```

---

## Anti-Patterns to Avoid

- ❌ Decision by committee (slow, no accountability)
- ❌ Reversing decisions frequently (team frustrated)
- ❌ No documentation (future context lost)
- ❌ Escalating Type 2 decisions (creates bottleneck)
- ❌ Deciding without stakeholder input (resentment)
- ❌ No timeline for decision (delays execution)

---

## Tools & Process

**Decision tracking**: [Google Sheets / Notion / Jira]
**Decision log access**: [Who can view?]
**Conflict escalation**: [How are conflicts resolved?]

---

## Next Steps & Actions

1. [Action 1]: [Description] (Timeline)
2. [Action 2]: [Description] (Timeline)
```

---

## Visual Output

This skill produces:
1. **Decision Architecture document** (authority matrix, circles, escalation criteria)
2. **Authority RACI matrix** (visual breakdown)
3. **Decision Log template** (for tracking decisions)
4. **Governance cadence** (meeting schedule, who owns what)

---

## Output Conventions

- **Assumptions**: Mark with ▲ (e.g., ▲ Assumes VP Product has decision authority for all feature prioritization)
- **Risks**: Mark with ⚠ (e.g., ⚠ If authority is unclear, decisions will keep escalating)
- **End with**:
  - **Open Questions**: Are there decisions that are ambiguous? What's the default?
  - **Next 2 Actions**:
    1. [Action 1]: Document decision authorities (1 week)
    2. [Action 2]: Share framework with team; gather feedback (2 weeks)
  - **Confidence level**: High / Medium / Low (on clarity and feasibility)

---

## Common Decision Architecture Mistakes

### Mistake 1: Unclear Authority
**Problem**: "Who decides feature priority?" → No one knows
**Fix**: Explicitly state: "PM decides, with eng lead input"

### Mistake 2: Centralizing Everything
**Problem**: All decisions escalate to CEO → slow, demoralizes team
**Fix**: Delegate Type 2 decisions to teams

### Mistake 3: No Documentation
**Problem**: "Why did we choose this?" → No one remembers
**Fix**: Decision log for all Type 1 + important Type 2

### Mistake 4: Ambiguous Escalation Criteria
**Problem**: Teams don't know when to escalate
**Fix**: Clear criteria (reversibility + impact + conflict)

### Mistake 5: No Consistency
**Problem**: Different teams use different decision processes
**Fix**: One framework documented and communicated

---

## When to Centralize vs. Decentralize

### Centralize (Make at Company Level)
✅ **When**:
- Decision is irreversible (Type 1)
- Decision affects multiple teams
- Decision is strategic (2+ year impact)
- Decision requires company-wide alignment

**Examples**: Go-to-market strategy, major pivot, pricing, M&A

### Decentralize (Make at Team Level)
✅ **When**:
- Decision is reversible (Type 2)
- Decision affects only one team
- Decision is tactical (1-quarter impact)
- Clear functional owner

**Examples**: Feature prioritization, design iteration, marketing tactics, hiring (within budget)

---

## Cross-References

- [[4d-roadmaps]] — Roadmap decisions follow architecture
- [[okr-loops]] — OKR decisions follow architecture
- [[lever-dashboards]] — Metrics decision authority

---

## Key Takeaways

1. **Clarity beats perfection.** A clear framework (even if not perfect) beats ambiguity.
2. **Type 1 vs. Type 2 changes everything.** Reversible decisions → move fast; irreversible → careful deliberation.
3. **DRI owns the call.** Clear accountability prevents bike-shedding.
4. **Document major decisions.** Decision log is institutional memory.
5. **Decentralize Type 2 decisions.** Push authority as low as possible.
6. **Use decision circles.** Clear advisory and informed circles prevent blindsiding.
7. **Avoid common anti-patterns.** Death by committee, no documentation, reversing too fast.
8. **Scale your framework.** Architecture for 10 people won't work for 100; be intentional.

---
