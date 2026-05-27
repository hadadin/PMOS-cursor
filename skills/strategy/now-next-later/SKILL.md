---
name: now-next-later
description: |
  Create a Now/Next/Later roadmap with time-boxing, capacity planning, and quarterly rollout. Simple alternative to quarterly roadmaps.

  TRIGGERS: Use when building simple roadmaps, time-boxing work across quarters, planning capacity, or communicating prioritization to non-technical audiences.
topic: strategy
subtopic: roadmap
output: Now/Next/Later roadmap with capacity check (Markdown or Google Sheets)
kb-source: PM-Knowledge-Base/01-Strategy/4d-roadmaps.md (roadmap models section)
---

# Now/Next/Later Roadmap Skill

> **One-liner**: Create a simple, time-boxed roadmap organizing work into Now (current quarter), Next (next quarter), and Later (future), with capacity planning to ensure realistic execution.

---

## When to Use

- **Creating simple roadmaps** that stakeholders can understand at a glance
- **Time-boxing work** when you want clarity on what happens when
- **Communicating to non-technical audiences** (sales, customers, board)
- **Managing quarterly planning** without complex prioritization frameworks
- **Balancing current commitments** against future work

---

## Required Inputs

Before generating a Now/Next/Later roadmap, provide:
- **Team capacity** (number of people, average throughput in features/projects per quarter)
- **Current initiatives** (what's already committed or in progress?)
- **Backlog of ideas** (customer requests, strategic initiatives, technical debt)
- **Constraints** (dependencies, resource limits, hard deadlines)
- **Strategic priorities** (what must be done? what's nice-to-have?)
- **Team velocity** (if you have it: how much have you shipped per quarter historically?)

---

## The Framework: Now/Next/Later

### Now (Current Quarter)
**Definition**: Work that's actively underway or committed to finish this quarter.

**Characteristics**:
- Actively in development or design
- Hard deadline (must finish by quarter-end)
- Clear definition of done
- Team allocated and working on it

**Examples**:
- Feature X launch (scheduled for Week 8)
- Bug fixes and stabilization
- Customer request Y (high-impact, low-effort)
- Technical debt reduction (e.g., "refactor auth system")

**Capacity**: Typically 70–80% of team capacity allocated to Now

---

### Next (Following Quarter)
**Definition**: Work planned to start next quarter, but not yet in development.

**Characteristics**:
- High confidence in scope and effort
- Problem-validated but solution not yet spec'd
- Design or requirements in progress
- Will start next quarter; finish in Q+2 or Q+3

**Examples**:
- Feature Y (planned kick-off in Month 4)
- Mobile parity improvements
- Integration with Partner Z
- Performance optimization

**Capacity**: Typically 15–25% of team capacity allocated to Next

---

### Later (Quarters Beyond)
**Definition**: Strategic work that will happen in the future, but timing is flexible.

**Characteristics**:
- Lower confidence in scope or effort
- Problem validated but solution unclear
- May be deprioritized if priorities shift
- Horizon is 3+ months out

**Examples**:
- New market entry
- Major product pivot
- Enterprise features
- Long-term strategic investments

**Capacity**: Typically 5–10% of team capacity allocated to Later (or absorbed in Now if something ships early)

---

## Building a Now/Next/Later Roadmap: Step-by-Step

### Phase 1: Inventory Your Work (Week 1)

**Gather all potential work:**
1. Customer requests (support tickets, NPS feedback, sales asks)
2. Strategic initiatives (from 4D roadmap or vision)
3. Technical debt (refactoring, performance, security)
4. Bug fixes and stability work
5. Partner/integration work
6. Experimental work (MVPs, tests, pilots)

**Result**: Flat list of 30–50 potential initiatives

---

### Phase 2: Estimate Capacity (Week 1)

**Calculate available capacity:**

| Item | Calculation | Result |
|------|---|---|
| Team size | 8 people | 8 FTE |
| Hours/week | 40 hours | 320 hours/week |
| Effective capacity | 60–70% (meetings, admin, context-switching) | 200 hours/week |
| Weeks/quarter | 13 weeks | 2,600 hours/quarter |
| Typical effort/initiative | 400–600 hours | 4–6 initiatives/quarter |

**Rule of thumb**: Small team (5–10 people) can realistically execute 3–5 major initiatives per quarter.

**Capacity reserves**:
- **80% committed** (Now): Must finish this quarter
- **15% planned** (Next): Kick off next quarter
- **5% flexible** (Later or contingency): If something takes longer, shift here

---

### Phase 3: Prioritization (Weeks 1–2)

**Rate each initiative on a simple matrix:**

| Initiative | Strategic? | Customer Value? | Effort | Priority |
|-----------|---|---|---|---|
| Feature X | High | High | Low | P0 |
| Bug Y | Low | High | Low | P1 |
| Tech debt Z | Medium | Low | High | P2 |
| Feature A | High | Medium | High | P2 |
| Feature B | Low | Low | Low | P3 |

**Decision rules**:
- **P0 (Must Do)**: Strategic + customer value + doable (fit in Now)
- **P1 (Should Do)**: Strategic OR customer value + doable (prioritize for Now/Next)
- **P2 (Nice to Have)**: Strategic OR customer value + high effort (fit in Next/Later)
- **P3 (Deprioritize)**: Low on both dimensions (do only if capacity available)

---

### Phase 4: Slot Into Now/Next/Later (Week 2)

**Allocate initiatives to time buckets:**

1. **Now**: Slot P0 + highest-priority P1 initiatives (80% capacity)
   - Total effort: ~3,200–4,000 hours (4–6 initiatives for small team)
   - Examples: 2 major features, 1 stability initiative, bug fixes

2. **Next**: Slot remaining P1 + some P2 (15% capacity)
   - Total effort: ~400–500 hours (1–2 initiatives)
   - Should have some design/scoping already started
   - Examples: 1 medium initiative in planning phase

3. **Later**: Slot strategic P2 + all P3 (5% capacity)
   - Total effort: ~130–150 hours (flexible, can expand if needed)
   - Problem validated but solution not yet clear
   - Examples: 2–3 future bets

**Sanity check**: Does this match your team's historical capacity?

---

## Output Template

Use this exact structure for your generated roadmap:

```markdown
# Now/Next/Later Roadmap: [Product Name]
**Last updated:** [Date]
**Team size:** [Number of people]
**Capacity/Quarter:** [Est. initiatives] initiatives

---

## NOW (Current Quarter: [Dates])

**Capacity allocation:** 80% of team
**Target completion:** End of [Month/Date]

### Initiative 1: [Name]
- **Description:** [What we're building]
- **Why:** [Strategic, customer, or business reason]
- **Status:** [Kickoff, In Progress, Design, Dev, Launch prep]
- **Expected completion:** [Week/Date]
- **Owner:** [PM/Eng lead]

### Initiative 2: [Name]
[Similar format]

### Commitment Summary
- **Total initiatives in Now:** [Number]
- **Est. effort:** [Hours or team-months]
- **Est. completion rate:** [%]
- **At-risk items:** [Any blockers?]

---

## NEXT (Following Quarter: [Dates])

**Capacity allocation:** 15% of team (rest still executing Now)
**Target kick-off:** Start of [Month/Date]

### Initiative 1: [Name]
- **Description:** [What we'll build]
- **Why:** [Strategic, customer, or business reason]
- **Status:** [Validated, Scoping, Design in progress]
- **Est. effort:** [Hours or team-months]
- **Dependencies:** [Any blockers to starting this?]
- **Owner:** [PM]

### Initiative 2: [Name]
[Similar format]

### Preparation in Progress
- Requirements doc for Initiative 1 (due Week 6)
- Design exploration for Initiative 2 (due Week 8)
- Customer interviews to validate Initiative 3 (due Week 4)

---

## LATER (Quarters Beyond: [Horizon])

**Capacity allocation:** 5% (flexible; can expand)
**Target kick-off:** TBD based on priorities

### Strategic Bet 1: [Name]
- **Description:** [Long-term vision or opportunity]
- **Why:** [Strategic reason; customer opportunity]
- **Status:** [Idea stage, Problem validated, Exploring solutions]
- **Est. effort:** [High estimate; uncertain]
- **Dependencies:** [What needs to happen first?]
- **Success criteria:** [What would make this a win?]

### Strategic Bet 2: [Name]
[Similar format]

---

## Capacity Breakdown

| Category | Allocation | Initiatives | Notes |
|----------|---|---|---|
| Now | 80% | [N] initiatives | Must finish this quarter |
| Next | 15% | [N] initiatives | Kick off next quarter |
| Later | 5% | [N] initiatives | Flexible; can expand |
| **Total** | **100%** | **[Total]** | **Realistic for team** |

---

## What We're Not Doing (Trade-offs)

- **Initiative X**: Why not doing (too much effort, lower strategic fit)
- **Initiative Y**: Why not doing (market too small, competitors own this)
- **Initiative Z**: Why not doing (blocked on dependency; revisit Q[X])

---

## How This Changes Each Quarter

**Rolling planning approach:**
- **End of Q[N]**: Evaluate Now progress; promote Next → Now; slot new work into Later
- **Start of Q[N+1]**: Kickoff new Now initiatives; begin scoping Next initiatives

**Example timeline**:
```
Q1:
- NOW: Feature A, Feature B, Bug fixes
- NEXT: Feature C (design in progress)
- LATER: Strategic opportunity X

Q2 (after rolling):
- NOW: Feature C, Bug fixes, Technical debt
- NEXT: Strategic opportunity X (scoping) + new customer request
- LATER: New strategic bets identified
```

---

## Capacity Planning Checklist

- [ ] Calculated realistic team throughput (based on historical velocity)?
- [ ] Allocated 80% to Now, 15% to Next, 5% to Later?
- [ ] Verified total effort matches team capacity?
- [ ] Identified dependencies and blockers?
- [ ] Have owners for each initiative?
- [ ] Have success criteria for each initiative?
- [ ] Communicated trade-offs (what we're NOT doing)?

---

## Visual Output

This skill produces:
1. **Now/Next/Later document** (Markdown or Google Sheets)
2. **Capacity breakdown chart** (pie chart showing allocation)
3. **Timeline visualization** (when each initiative starts/ships)

---

## Output Conventions

- **Assumptions**: Mark with ▲ (e.g., ▲ Assumes Feature X requires 200 hours of design)
- **Risks**: Mark with ⚠ (e.g., ⚠ Feature Y depends on Backend team shipping API in Week 3)
- **End with**:
  - **Open Questions**: What do we need to validate before Next initiatives kick off?
  - **Next 2 Actions**:
    1. [Action 1]: Get engineering estimation on Next initiatives (1 week)
    2. [Action 2]: Schedule kick-off meetings for Now initiatives (immediate)
  - **Confidence level**: High / Medium / Low (on capacity estimates)

---

## Common Now/Next/Later Mistakes

### Mistake 1: Over-committing in Now
**Problem**: "Now is 120% of capacity; we'll never finish"
**Fix**: Be ruthless. Cut to 70–80% of realistic capacity. Better to ship than slip.

### Mistake 2: No Next preparation
**Problem**: "Next quarter arrives; nothing is spec'd; we lose 2 weeks waiting for requirements"
**Fix**: Use 15% of current quarter to design/scope Next initiatives.

### Mistake 3: Later is a graveyard
**Problem**: "We put ideas in Later; they never get revisited"
**Fix**: Monthly review of Later items. Promote highest-priority to Next each quarter.

### Mistake 4: Not rolling the roadmap
**Problem**: "Roadmap is static; doesn't reflect what we learned"
**Fix**: Every quarter-end, update: promote Next → Now, slot new work → Later.

### Mistake 5: Ignoring dependencies
**Problem**: "We start Initiative A; it's blocked waiting on Initiative B"
**Fix**: Map dependencies before slotting initiatives. Don't commit to Now if blocked on others.

---

## Comparing Frameworks

**Now/Next/Later** vs. **Quarterly Roadmaps** vs. **4D Roadmaps**:

| Framework | Best For | Complexity | Update Frequency |
|---|---|---|---|
| **Now/Next/Later** | Simple communication, rolling planning | Low | Quarterly |
| **Quarterly (Q1/Q2/Q3/Q4)** | Executive planning, annual budget | Medium | Quarterly |
| **4D Roadmap** | Strategic clarity, multi-lens alignment | High | Annual + quarterly |

**Use Now/Next/Later if**: You want simplicity and clear time-boxing
**Use Quarterly if**: You need to plan a full year upfront
**Use 4D if**: You need to balance strategy, vision, customer, and business

---

## Cross-References

- [[4d-roadmap]] — For more complex prioritization
- [[okr-loops]] — How to measure success of Now initiatives
- [[lever-dashboards]] — How to track progress toward roadmap goals

---

## Key Takeaways

1. **Now/Next/Later is simple and powerful.** Easy to understand, update, and communicate.
2. **Capacity planning is critical.** Know your team's realistic throughput before committing.
3. **Allocate by thirds**: 70–80% Now, 15% Next, 5% Later.
4. **Use Next for prep work.** Design, scope, and validate before initiatives kick off.
5. **Keep Later alive.** Monthly review; promote best ideas to Next.
6. **Roll the roadmap each quarter.** Update based on learnings and new priorities.
7. **Make trade-offs explicit.** What are you NOT doing? Why?

---
