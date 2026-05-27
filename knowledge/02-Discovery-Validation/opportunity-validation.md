---
tags: [discovery, validation, strategy, frameworks]
sources: [PM Foundations - Validation Module]
created: 2026-03-28
aliases: ["opportunity validation tests strategic fit and user value and business viability"]
---

# Opportunity Validation

The foundation of product success is validating that an opportunity is worth pursuing. This three-component model ensures strategic alignment, user value, and business viability before proceeding.

## The 3-Component Validation Model

### 1. Strategic Fit
Validates that the opportunity aligns with organizational direction and team capacity.

**Components to assess:**
- **Mission & Vision alignment**: Does this opportunity advance what the company fundamentally stands for?
- **Strategy alignment**: Does this support current strategic pillars and goals?
- **Team goals**: Does this ladder up to departmental or team OKRs?
- **Resource capacity**: Does the team have bandwidth to pursue this alongside committed work?

**Key questions:**
- Would the CEO/leadership prioritize this?
- Does this support existing product strategy?
- Can we commit engineering and PM resources for 4-6 weeks?

### 2. User Value
Validates that users actually experience the problem and would value the solution.

**Components to assess:**
- **Problem severity**: How much does this problem hurt users when they encounter it?
- **Problem frequency**: How often do users encounter this problem?
- **Existing alternatives**: What are users currently doing to solve this? Are they satisfied?
- **User willingness**: Would users adopt a new solution if available?

**Measurement approaches:**
- Interview 8-12 target users about their current workaround
- Ask: "How are you solving this today?" "How painful is it?" "How often does it happen?"
- Assess satisfaction with current alternatives on scale of 1-10

### 3. Business Value
Validates that the opportunity creates meaningful business impact.

**Components to assess:**
- **Funnel impact**: Where in the user funnel does this create value? (Acquisition, Activation, Retention, Revenue, Referral)
- **Proxy metrics**: What leading indicators can we measure?
- **Impact estimation**: What's the potential improvement in key metrics?
- **Timeline to value**: When would we see impact? (Immediate vs long-term)

**Estimation framework:**
- Define the funnel stage affected
- Estimate current conversion/engagement at that stage
- Project potential improvement percentage
- Calculate revenue or engagement impact
- Example: "2% conversion improvement at activation = $500K annual impact"

## The 4-Step Validation Process

### Step 1: Manager Briefing (~16 minutes)
**Purpose**: Present the opportunity and get strategic feedback before investing in deep validation.

**What to prepare:**
- 1-2 slide opportunity summary
- Strategic fit assessment (preliminary)
- Hypothesized user value + business value
- Proposed 3-week validation timeline

**What to cover in meeting:**
- "Here's the opportunity we're considering"
- "Here's why we think it's strategically relevant"
- "Here's our hypothesis on user and business value"
- "Here's how we'd validate it"

**Outcome**: Manager alignment on pursuing validation or pivot to different opportunity

---

### Step 2: Refine User Value (Days 1-8)
**Purpose**: Conduct customer conversations to validate problem severity and frequency.

**Activities:**
- Conduct 8-12 customer interviews
- Use [[customer-conversations]] guide to structure interviews
- Focus on understanding their current workaround and satisfaction
- Synthesize findings using [[interview-synthesis]] framework

**Deliverables:**
- Interview notes from all conversations
- User value map: problem severity × frequency × alternatives satisfaction
- Key quotes validating the problem
- Patterns across different user segments

**Success criteria:**
- 60%+ of users cite this as a significant problem
- Users spend meaningful time/effort on current workaround
- Users express interest in alternative solution

---

### Step 3: Refine Business Value (Days 9-16)
**Purpose**: Conduct funnel analysis to estimate business impact.

**Activities:**
- Map which funnel stage(s) the opportunity impacts
- Analyze current metrics at those stages
- Interview product/analytics for historical baseline data
- Estimate potential improvement with solution

**Deliverables:**
- Funnel analysis diagram with opportunity positioned
- Conversion metrics baseline by user segment
- Impact model with conservative/realistic/optimistic scenarios
- Business value summary (quantified in revenue or engagement)

**Success criteria:**
- Impact model shows potential value > cost of building
- Business stakeholders see meaningful opportunity
- Clear line of sight from solution to metric improvement

---

### Step 4: Validate & Communicate (Days 17-20)
**Purpose**: Present findings and get go/no-go decision.

**Activities:**
- Synthesize all findings into validation memo
- Create executive summary with final assessment
- Present to manager/leadership
- Gather decision

**Deliverables:**
- Validation memo (1-2 pages):
  - Strategic fit summary (alignment score)
  - User value summary (severity/frequency assessment)
  - Business value summary (impact estimation)
  - Recommendation: Go/No-Go/Pivot
  - Next steps if approved

**Decision framework:**
- **GO**: All three components strong (scores 8+/10 each)
- **NO-GO**: Any component weak (scores <6/10)
- **PIVOT**: Two components strong, one weak (revisit positioning or target segment)

## Project Timeline

| Phase | Days | Owner | Deliverable |
|-------|------|-------|-------------|
| Manager Briefing | 1 | PM | Briefing, alignment |
| User Value Validation | 2-8 | PM + Research | Interview synthesis, user value map |
| Business Value Analysis | 9-16 | PM + Analytics | Funnel analysis, impact model |
| Validation Review | 17-20 | PM | Memo, decision |

## Decision Criteria

### GO Decision Checklist
- [ ] Strategic fit score 8+/10 (leadership alignment confirmed)
- [ ] User value score 8+/10 (60%+ users cite as significant problem)
- [ ] Business value score 8+/10 (quantifiable impact > build cost)
- [ ] Manager and stakeholder agreement
- [ ] Clear next step: Move to Feature Design phase

### NO-GO Decision Checklist
- [ ] Any component scores below 6/10
- [ ] Insufficient user validation
- [ ] Strategic misalignment with current priorities
- [ ] Next step: Archive and document learning

### PIVOT Decision Checklist
- [ ] Strong user/business value but weak strategic fit
- [ ] OR strong strategic/business value but weak user validation
- [ ] Next step: Reframe for different user segment or use case

## Key Success Factors

1. **Don't rush validation**: 3-4 weeks is appropriate for meaningful learning
2. **Get real user data**: Avoid relying purely on internal opinions
3. **Quantify business impact**: Use specific metrics, not vague "growth opportunity"
4. **Involve stakeholders early**: Prevent surprises during final review
5. **Document everything**: Validation artifacts inform later design decisions

## Related Frameworks

- [[customer-conversations]] - How to structure validation interviews
- [[interview-synthesis]] - How to extract insights from customer data
- [[competitive-analysis]] - Understand alternative solutions users currently employ
- [[opportunity-solution-tree]] - Next phase: Structure identified opportunities

---

**Last updated**: 2026-03-28
**Related courses**: PM Foundations (Discovery & Validation module)

## Related

→ [[knowledge/graph/product-craft/_moc-product-craft|Product Craft]]
