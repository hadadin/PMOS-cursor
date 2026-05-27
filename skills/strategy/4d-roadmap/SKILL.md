---
name: 4d-roadmap
description: |
  Create a 4D roadmap using four lenses (Strategy, Vision, Customer, Business) with RICE prioritization and effort-impact matrix. Prevents single-lens planning blindspots.

  TRIGGERS: Use when building/reviewing roadmaps, prioritizing initiatives, balancing multiple strategic perspectives, or resolving roadmap conflicts.
topic: strategy
subtopic: roadmap
output: 4D Roadmap document with prioritized initiatives (Now/Next/Later or quarterly)
kb-source: PM-Knowledge-Base/01-Strategy/4d-roadmaps.md
---

# 4D Roadmap Skill

> **One-liner**: Generate strategic roadmap objectives from four distinct lenses (Strategy, Vision, Customer, Business), then prioritize using RICE + effort-impact matrix to create a balanced roadmap.

---

## When to Use

- **Building a strategic roadmap** when you need to balance multiple perspectives
- **Avoiding blind spots** from single-lens roadmaps (strategy-only, vision-only, customer-only, business-only)
- **Prioritizing initiatives** when you have 12+ objectives and limited capacity
- **Resolving conflicts** between different strategic priorities (e.g., "Should we focus on enterprise or SMB?")
- **Communicating roadmap** to multiple audiences (exec, eng, cross-functional)

---

## Required Inputs

Before generating a 4D roadmap, provide:
- **Product strategy map** (target audience, problem, value prop, differentiation, channels, monetization)
- **Product vision statement** (2-3 year future state)
- **Customer research & feedback** (top 10 problems, NPS comments, support tickets)
- **Business drivers** (revenue targets, growth goals, retention metrics, CAC/LTV)
- **Team capacity** (how many people, how much can you realistically execute?)
- **Stakeholder expectations** (what does exec team expect? what about sales? customers?)

---

## The Framework: 4 Lenses

### Lens 1: Strategy
**Question**: What positions us to win competitively?

**Generates objectives like**:
- "Enter new market segment"
- "Build defensible moat"
- "Establish market leadership in X category"

**Method**: Reference your [[product-strategy-map]]. For each dimension, ask:
- How do we strengthen our moat?
- How do we enter new segments?
- How do we differentiate from Competitor X?
- How do we control the ecosystem?
- How do we build network effects?

**Example**: Figma's strategy objective: "Build the OS for design (defensible platform + ecosystem)"

---

### Lens 2: Vision
**Question**: Where do we want to be in 2–3 years?

**Generates objectives like**:
- "Enable real-time team collaboration"
- "Eliminate manual work"
- "Unlock new customer capabilities"

**Method**: Reference your [[vision-narratives]]. Decompose: "What needs to be true for this future to exist?"

**Example**: Slack's vision: "Work happens in one place"
- Objective 1: "Integrate all communication channels (email, chat, calls)"
- Objective 2: "Build app ecosystem to replace fragmented tools"

---

### Lens 3: Customer
**Question**: What problems do our customers face today?

**Generates objectives like**:
- "Reduce time spent on X task"
- "Solve critical use case gap"
- "Improve workflow integration"
- "Increase retention by addressing churn reason"

**Method**: Collect customer data:
- Support tickets: top 10 requests
- User research: pain points
- Churn analysis: why customers left
- Feature requests: what do they want?
- Usage data: what do power users love?

**Example**:
- Customer problem: "Exporting takes too long"
- Objective: "Reduce export time from 30s to <5s"

---

### Lens 4: Business
**Question**: What drives revenue and growth?

**Generates objectives like**:
- "Increase average revenue per user (ARPU)"
- "Improve customer acquisition efficiency"
- "Reduce churn in high-value segments"
- "Enter new revenue stream"

**Method**: Look at your business model and growth drivers:
- CAC/LTV: How do we improve unit economics?
- ARPU: How do we increase revenue per customer?
- Churn: What segments are churning? How do we fix it?
- NPS: What drives satisfaction and referrals?
- Expansion: What new revenue streams can we open?

**Example**:
- Business challenge: "Enterprise CAC is too high"
- Objective: "Reduce enterprise sales cycle from 6mo to 3mo"

---

## Building a 4D Roadmap: Step-by-Step

### Phase 1: Preparation (Week 1)

#### 1a. Ensure Strategy Clarity
- Have your [[product-strategy-map]] documented
- Have agreement on target audience, value prop, differentiation
- Align team on competitive positioning

#### 1b. Document Vision
- Have your [[vision-narratives]] written and socialized
- Team understands 2–3 year future state
- Clear on what "success" looks like

#### 1c. Gather Customer Data
- Synthesize support tickets (top 10 requests)
- Summarize user research findings
- Analyze churn reasons and feedback
- Review power user behavior
- Identify critical use case gaps

#### 1d. Review Business Drivers
- Model unit economics (CAC, LTV, payback period)
- Identify top 3 business challenges
- Map growth drivers (retention, expansion, new segments)
- Set 12-month business targets

---

### Phase 2: Objective Generation (Week 2)

#### 2a. Strategy Objectives (1 hour workshop)
1. Review strategy map (5 min)
2. Brainstorm: "What objectives advance our positioning?" (15 min)
3. Draft objectives (15 min)
4. Evaluate: "Do these move us toward our strategic position?" (15 min)
5. Refine and list (10 min)

**Output**: 3–5 strategy objectives
- "Establish design ecosystem leadership through 100+ plugin partners"
- "Enable true real-time collaboration across all design surface"

#### 2b. Vision Objectives (1 hour workshop)
1. Review vision narrative (5 min)
2. Decompose vision: "What capabilities need to exist for this future?" (20 min)
3. Map to objectives: "What do we need to build?" (20 min)
4. Refine for 12-month horizon: "Which of these are Year 1 work?" (15 min)

**Output**: 3–5 vision objectives
- "Implement real-time sync architecture for all design tools"
- "Build inline commenting and @mentions system"

#### 2c. Customer Objectives (1.5 hour workshop)
1. Present top 10 customer problems (10 min)
2. Categorize: Group similar requests (10 min)
3. Prioritize: Which affect most customers? Most painful? (15 min)
4. Translate to objectives: "What would solve this?" (30 min)
5. Refine for business impact: "Which also move business metrics?" (15 min)

**Output**: 3–5 customer objectives
- "Reduce export time from 30s to <5s"
- "Build better search and file organization"

#### 2d. Business Objectives (1 hour workshop)
1. Review business targets (5 min)
2. Identify blockers: "What's preventing us from hitting targets?" (10 min)
3. Map to objectives: "What product changes unlock business value?" (30 min)
4. Evaluate impact: "How much will this improve CAC/LTV/retention?" (15 min)

**Output**: 3–5 business objectives
- "Improve onboarding flow to reduce time-to-value from 4 hours to 30 min"
- "Build team collaboration to justify $150/user tier"

---

### Phase 3: Consolidation & Deduplication (Week 2)

1. **List all objectives** from all four lenses (12–20 total)
2. **Identify duplicates**: "Strategy objective X and Vision objective Y are the same thing"
3. **Tag by lens**: Mark which lens(es) each objective addresses

**Output**: 8–12 consolidated objectives

---

### Phase 4: Prioritization (RICE + Impact Grid)

#### Step 1: Score Each Objective on RICE

For each objective, estimate:

| Factor | Definition | Scale |
|---|---|---|
| **Reach** | How many customers/users affected? | 1–10 |
| **Impact** | How much does it move the needle? | 1–10 |
| **Confidence** | How confident are we? | 0.5, 0.75, 1.0 |
| **Effort** | How much work (team-months)? | 1–10 |

**RICE Score = (Reach × Impact × Confidence) / Effort**

#### Step 2: Map to Impact-Effort Grid

```
                HIGH IMPACT
                    ↑
                    |
LOW EFFORT      |  Q1 (Do first)  |  Q2 (Strategic)
                |                 |
         -------+-------────────+---------
                |                 |
HIGH EFFORT     |  Q3 (Partner)  |  Q4 (Avoid)
                |                 |
                ↓
              LOW IMPACT
```

#### Example Prioritization Matrix

| Objective | Reach | Impact | Confidence | Effort | RICE | Quadrant |
|-----------|-------|--------|------------|--------|------|----------|
| Real-time sync | 9 | 10 | 0.75 | 8 | 9.4 | Q2 |
| Plugin ecosystem | 8 | 8 | 1.0 | 6 | 9.3 | Q1 |
| Reduce export time | 7 | 5 | 1.0 | 2 | 17.5 | Q1 |
| Improve onboarding | 10 | 6 | 0.75 | 4 | 11.3 | Q1 |

#### Step 3: Resolve Tradeoffs

Ask these questions:
1. **Vision alignment**: Does this move us toward our 2–3 year vision?
2. **Competitive necessity**: Do we need this to stay competitive?
3. **Financial impact**: What's the business impact?
4. **Risk**: What happens if we don't do this?

**Decision framework**:
- **Vision-critical objectives**: Non-negotiable. Do them.
- **Business-critical objectives**: Non-negotiable. Do them.
- **Nice-to-have objectives**: Deprioritize if constrained.

---

## Output Template

Use this exact structure for your generated roadmap:

```markdown
# 4D Roadmap: [Product Name]
**Period:** [Quarter/Year]
**Time Horizon:** 12 months

## Strategy Lens Objectives
**Focus:** Competitive positioning and defensibility
- Objective 1: [What]
- Objective 2: [What]

## Vision Lens Objectives
**Focus:** Moving toward 2–3 year vision
- Objective 1: [What]
- Objective 2: [What]

## Customer Lens Objectives
**Focus:** Solving customer problems and gaps
- Objective 1: [What]
  - Top customer request: [Context]
  - Expected impact: [Metric]

## Business Lens Objectives
**Focus:** Revenue, growth, unit economics
- Objective 1: [What]
  - Business driver: [Why]
  - Expected impact: [Metric]

## Consolidated & Prioritized Roadmap

### TIER 1: Must Do (Q1-Q2)
| Objective | Lenses | Effort | Impact | Owner |
|-----------|--------|--------|--------|-------|
| [Obj 1] | Strategy, Customer | [Mo] | [%] | [Name] |
| [Obj 2] | Vision, Business | [Mo] | [%] | [Name] |

### TIER 2: Should Do (Q2-Q3)
[Similar format]

### TIER 3: Nice to Have (Q3-Q4)
[Similar format]

## Key Initiatives (How We'll Achieve Each Objective)
For each Tier 1 objective:
- Objective: [Name]
  - Initiative A: [What we'll build]
  - Initiative B: [What we'll build]
  - Owner: [Person]
  - Expected completion: [Date]

## Trade-offs & What We're Not Doing
- [Deprioritized objective]: [Why we're not doing this now]
- [Reason]: [Business rationale]

## Risks & Mitigations
- ⚠ [Risk 1]: [Mitigation]
- ⚠ [Risk 2]: [Mitigation]

## Open Questions
- [Question 1]: [What we need to learn]
- [Question 2]: [What we need to validate]
```

---

## Visual Output

This skill produces:
1. **4D Roadmap document** (Now/Next/Later or quarterly breakdown)
2. **RICE Prioritization matrix** (showing scores, quadrants, and decision logic)
3. **Tradeoff summary** (what we're not doing and why)

---

## Output Conventions

- **Assumptions**: Mark with ▲ (e.g., ▲ Assumes enterprise segment will have 3+ paying customers by Q2)
- **Risks**: Mark with ⚠ (e.g., ⚠ Real-time sync may require more engineering effort than estimated)
- **End with**:
  - **Open Questions**: Which lenses are we least confident about? What do we need to test?
  - **Next 2 Actions**:
    1. [Action 1]: Get engineering estimation on effort (1 week)
    2. [Action 2]: Validate customer problems via research (2 weeks)
  - **Confidence level**: High / Medium / Low (on overall roadmap feasibility)

---

## Common 4D Roadmap Mistakes

### Mistake 1: Single-Lens Bias
**Problem**: You're naturally biased toward one lens (vision dominates; business ignored)
**Fix**: Explicitly generate from all four lenses. Ensure 25–40% balance from each.

### Mistake 2: Too Many Objectives
**Problem**: "We have 20 objectives for 8-person team" = everything is priority = nothing is
**Fix**: Force hard choices. 4–6 primary objectives per year max.

### Mistake 3: Mixing Objectives & Initiatives
**Problem**: "Objective = build real-time sync" (that's an initiative, not outcome)
**Fix**: Objectives are outcomes ("increase collaboration adoption from 20% to 80%")

### Mistake 4: No Tradeoff Discussion
**Problem**: You have 10 objectives but never discuss which one NOT to do
**Fix**: Make tradeoffs explicit. Document rationale.

### Mistake 5: Roadmap Without OKRs
**Problem**: Roadmap is clear, but how will we measure success?
**Fix**: Pair roadmap with [[okr-loops]]. Objectives become OKRs.

---

## Cross-References

- [[product-strategy-map]] — Strategy lens foundations
- [[vision-narratives]] — Vision lens foundations
- [[okr-loops]] — How roadmap objectives become OKRs
- [[lever-dashboards]] — How to track progress toward roadmap objectives

---

## Key Takeaways

1. **Single-lens roadmaps fail.** Use all four lenses to create balanced roadmaps.
2. **Each lens generates different objectives.** Strategy = positioning, Vision = future, Customer = problems, Business = value.
3. **Consolidate and deduplicate.** Objectives often address multiple lenses.
4. **Prioritize ruthlessly.** 4–6 objectives per year max. Use RICE + impact grid to choose.
5. **Make tradeoffs explicit.** What are you NOT doing and why?
6. **Pair with OKRs.** Roadmap objectives become your OKRs.
7. **Review quarterly.** Update as you learn, gather feedback, and adapt.

---
