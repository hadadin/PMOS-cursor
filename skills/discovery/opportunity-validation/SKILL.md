---
name: discovery-opportunity-validation
description: |
  Complete 3-component validation framework assessing Strategic Fit + User Value + Business Value. Produces go/no-go/pivot decisions with scoring and 4-step validation timeline.

  TRIGGERS: Use when evaluating a new feature opportunity, need manager alignment on opportunity viability, preparing for opportunity review, or deciding whether to pursue a feature idea.
topic: discovery
subtopic: validation
output: Opportunity validation memo, validation plan, scoring rubric, decision framework
kb-source: PM-Knowledge-Base/02-Discovery-Validation/opportunity-validation.md
---

# Opportunity Validation (3-Component Model)

> **One-liner**: Validate opportunities across three components (Strategic Fit + User Value + Business Value) over 3–4 weeks with scoring rubrics, funnel analysis, and explicit go/no-go/pivot decisions.

---

## When to Use

- Starting investigation on a potential new feature
- Need to determine if opportunity is worth pursuing
- Getting manager alignment before investing in deep validation
- Evaluating multiple feature ideas and need a consistent framework
- Moving from customer research to build decision
- Communicating opportunity viability to stakeholders

---

## Required Inputs

- **Company strategy & goals**: OKRs, strategic direction, mission
- **Product strategy & roadmap**: Current direction, committed work
- **Feature/problem area**: What problem are we considering solving?
- **Target users & segments**: Who would benefit?
- **Known constraints**: Budget, timeline, team capacity
- **Available data & research**: Any prior learnings, customer conversations, metrics

---

## The 3-Component Model

### Component 1: Strategic Fit

**Purpose**: Validates that the opportunity aligns with organizational direction and team capacity.

**Key dimensions to assess**:

1. **Mission & Vision alignment**
   - Does this advance what the company fundamentally stands for?
   - Scoring: 1 (Misaligned) to 10 (Core to mission)

2. **Strategy alignment**
   - Does this support current strategic pillars and goals?
   - Does it ladder up to OKRs or annual goals?
   - Scoring: 1 (Contradicts strategy) to 10 (Central to strategy)

3. **Team goals**
   - Does this support departmental or team OKRs?
   - Will it help achieve current goals?
   - Scoring: 1 (Unrelated to goals) to 10 (Directly supports goals)

4. **Resource capacity**
   - Does the team have bandwidth to pursue this alongside committed work?
   - Are there engineering/design/QA capacity gaps?
   - Scoring: 1 (No capacity) to 10 (Capacity available)

**Scoring Rubric**:

| Score | Strategic Fit Level |
|-------|-------------------|
| 9–10 | **GO**: Directly supports strategy, mission, and available capacity |
| 7–8 | **LIKELY GO**: Aligns with strategy, some resource constraints |
| 5–6 | **PIVOT**: Misaligned with current strategy or resource limited |
| 3–4 | **NO-GO**: Contradicts strategy or capacity severely limited |
| 1–2 | **NO-GO**: Fundamental misalignment |

**Guiding Questions**:
- Would the CEO/leadership prioritize this?
- Does this support existing product strategy?
- Can we commit engineering and PM resources for 4–6 weeks?
- Does this align with team goals for this quarter?

---

### Component 2: User Value

**Purpose**: Validates that users actually experience the problem and would value the solution.

**Key dimensions to assess**:

1. **Problem severity**
   - How much does this problem hurt users when they encounter it?
   - 1–10 scale: 1 (Minor annoyance) to 10 (Blocks their work)

2. **Problem frequency**
   - How often do users encounter this problem?
   - Daily? Weekly? Monthly? Quarterly?

3. **Existing alternatives**
   - What are users currently doing to solve this?
   - Are they satisfied with current solutions?
   - 1–10 scale: How satisfied with workaround?

4. **User willingness**
   - Would users adopt a new solution if available?
   - Would they switch from current approach?
   - Evidence from customer research?

**Measurement Approach**:
- Interview 8–12 target users about their current workaround
- Ask: "How are you solving this today?" "How painful is it?" "How often does it happen?"
- Assess satisfaction with current alternatives on 1–10 scale
- Document willingness to adopt new solution

**Scoring Rubric**:

| Score | User Value Level |
|-------|-----------------|
| 9–10 | **GO**: 60%+ users cite as significant problem, high frequency, satisfied with workarounds |
| 7–8 | **LIKELY GO**: Clear problem, moderate-to-high frequency, willing to try solution |
| 5–6 | **PIVOT**: Problem exists but frequency/severity lower than expected; may address different segment |
| 3–4 | **NO-GO**: Limited user validation; problem less severe than anticipated |
| 1–2 | **NO-GO**: No user validation; users content with status quo |

**Evidence to Collect**:
- Interview notes validating the problem
- Quotes from users about pain
- Current workaround descriptions and effort levels
- Customer satisfaction with alternatives
- Frequency of occurrence in user workflows

---

### Component 3: Business Value

**Purpose**: Validates that the opportunity creates meaningful business impact.

**Key dimensions to assess**:

1. **Funnel impact**
   - Where in the user funnel does this create value?
   - Acquisition? Activation? Retention? Revenue? Referral?

2. **Proxy metrics**
   - What leading indicators can we measure?
   - Before/after metrics to track progress?

3. **Impact estimation**
   - What's the potential improvement in key metrics?
   - Is it material? ($500K revenue or 5% engagement lift?)

4. **Timeline to value**
   - When would we see impact? (Immediate vs. long-term)
   - Could we measure impact in 4–8 weeks?

**Estimation Framework**:
- Define the funnel stage affected
- Estimate current baseline at that stage
- Project potential improvement percentage
- Calculate revenue or engagement impact

**Example calculation**:
```
Baseline: 2% activation rate
Problem: Users give up during setup
Solution: Simplified setup flow
Hypothesis: If we reduce setup friction, we can improve activation to 2.4%

Impact: 2.4% - 2.0% = 0.4% improvement
DAU baseline: 100,000
Affected users: 40,000 (0.4% of 100K)
Engagement lift: Let's assume 20% improvement for retained cohort
Revenue impact: 40K × $1 ARPU × 20% lift = $8K/month or $96K/year

▲ Assumes: 0.4% improvement achievable, $1 ARPU, 20% lift on engaged users
```

**Scoring Rubric**:

| Score | Business Value Level |
|-------|-------------------|
| 9–10 | **GO**: Clear impact model, quantifiable value >$500K or >5% metric lift |
| 7–8 | **LIKELY GO**: Meaningful but smaller impact, $100–500K or 1–5% lift |
| 5–6 | **PIVOT**: Impact possible but depends on execution; needs sensitivity analysis |
| 3–4 | **NO-GO**: Limited business value; impact <$50K or <1% metric improvement |
| 1–2 | **NO-GO**: No clear business value; vanity feature |

**Evidence to Collect**:
- Current funnel baseline metrics
- Competitive impact data (What did competitors see when they built this?)
- Customer feedback on willingness to pay/adopt
- Sensitivity analysis on key assumptions
- Comparable features and their impact

---

## The 4-Step Validation Process

### Step 1: Manager Briefing (~16 minutes)
**Timeline: Day 1**
**Purpose**: Present the opportunity and get strategic feedback before investing in deep validation.

**What to prepare**:
- 1–2 slide opportunity summary
- Strategic fit assessment (preliminary)
- Hypothesized user value + business value
- Proposed 3-week validation timeline

**What to cover in meeting**:
1. "Here's the opportunity we're considering"
2. "Here's why we think it's strategically relevant"
3. "Here's our hypothesis on user and business value"
4. "Here's how we'd validate it in 3 weeks"

**Outcome**: Manager alignment on pursuing validation or pivot to different opportunity

---

### Step 2: Refine User Value (Days 2–8)
**Timeline: 7 days**
**Purpose**: Conduct customer conversations to validate problem severity and frequency.

**Activities**:
- Conduct 8–12 customer interviews (Use [[customer-conversation]] framework)
- Focus on understanding their current workaround and satisfaction
- Synthesize findings using [[interview-synthesis]] framework
- Build User Value Map with severity × frequency matrix

**Deliverables**:
- Interview notes from all conversations
- User Value Map: problem severity × frequency × alternatives satisfaction
- Key quotes validating the problem
- Patterns across different user segments
- Revised confidence in problem severity

**Success criteria**:
- 60%+ of users cite this as a significant problem
- Users spend meaningful time/effort on current workaround
- Users express interest in alternative solution
- Clear segment identified (Don't try to serve everyone)

---

### Step 3: Refine Business Value (Days 9–16)
**Timeline: 8 days**
**Purpose**: Conduct funnel analysis to estimate business impact.

**Activities**:
- Map which funnel stage(s) the opportunity impacts
- Analyze current metrics at those stages
- Interview product/analytics for historical baseline data
- Estimate potential improvement with solution
- Build sensitivity analysis (Low/base/high scenarios)

**Deliverables**:
- Funnel analysis diagram with opportunity positioned
- Conversion metrics baseline by user segment
- Impact model with conservative/realistic/optimistic scenarios
- Business value summary (quantified in revenue or engagement)
- Key assumptions flagged with ▲

**Success criteria**:
- Impact model shows potential value > cost of building
- Business stakeholders see meaningful opportunity
- Clear line of sight from solution to metric improvement
- Assumptions are documented and testable

---

### Step 4: Validate & Communicate (Days 17–20)
**Timeline: 4 days**
**Purpose**: Present findings and get go/no-go/pivot decision.

**Activities**:
- Synthesize all findings into validation memo
- Score opportunity across 3 components
- Create executive summary with final assessment
- Present to manager/leadership
- Gather decision

**Deliverables**:
- Validation memo (2–3 pages):
  - Strategic fit summary (score 1–10)
  - User value summary (severity/frequency assessment)
  - Business value summary (impact estimation)
  - Recommendation: Go/No-Go/Pivot with rationale
  - Next steps if approved

**Decision framework**:

| Decision | Criteria |
|----------|----------|
| **GO** | All three components score 8+/10. Clear alignment on strategy, strong user validation, meaningful business value. |
| **NO-GO** | Any component scores <6/10. Insufficient user validation, strategic misalignment, or weak business case. |
| **PIVOT** | Two components strong (8+), one weak (5–6). Either reposition for different segment or refine the solution. |

---

## Validation Timeline

| Phase | Days | Owner | Deliverable |
|-------|------|-------|-------------|
| **Manager Briefing** | 1 | PM | Briefing, alignment |
| **User Value Refine** | 2–8 | PM + Research | Interview synthesis, user value map |
| **Business Value Refine** | 9–16 | PM + Analytics | Funnel analysis, impact model |
| **Validation Review** | 17–20 | PM | Memo, decision |

---

## Output Template

### Opportunity Validation Memo (Markdown)

```markdown
# Opportunity Validation Memo

## Executive Summary
**Opportunity**: [What problem are we considering?]
**Target users**: [Who would benefit?]
**Strategic alignment**: [Why now?]
**Recommendation**: GO / NO-GO / PIVOT

---

## Component 1: Strategic Fit
**Score: X/10**

- **Mission alignment**: [How does this support mission?] Score: X/10
- **Strategy alignment**: [Supports which OKRs?] Score: X/10
- **Team goals**: [Supports which team goals?] Score: X/10
- **Resource capacity**: [Do we have capacity?] Score: X/10

▲ Assumptions:
- [What are we assuming about strategy?]
- [What are we assuming about capacity?]

**Evidence**:
- [Strategy doc references]
- [Leadership priorities]
- [Team capacity assessment]

---

## Component 2: User Value
**Score: X/10**

**Problem severity**: 8/10 average (Users report 2+ hours/week on workaround)
**Problem frequency**: Weekly/Monthly (5+ users mentioned)
**Current alternatives**: 4/10 satisfaction (Workarounds are manual, error-prone)
**User willingness**: High (8/10 would switch to better solution)

▲ Assumptions:
- [What are we assuming about user demand?]
- [What are we assuming about segment homogeneity?]

**Evidence**:
- Interview quotes: [X of Y users cited this problem]
- Current workaround effort: [Time/cost]
- Satisfaction with alternatives: [1–10 scale]

**User Value Map**:
| Segment | Problem Severity | Frequency | Willingness | Confidence |
|---------|-----------------|-----------|-------------|------------|
| Mid-market ops | 8/10 | Weekly | 9/10 | High |
| Enterprise | 7/10 | Monthly | 7/10 | High |
| Startup | 5/10 | Monthly | 6/10 | Medium |

---

## Component 3: Business Value
**Score: X/10**

**Funnel impact**: Activation stage (Affects X% of users)
**Baseline metric**: X% conversion at activation
**Projected improvement**: Y% improvement
**Revenue impact**: $[X]K/month or [Z]% metric lift

**Impact scenarios**:
- **Conservative**: 0.2% improvement = $50K/year
- **Base case**: 0.4% improvement = $100K/year
- **Optimistic**: 0.6% improvement = $150K/year

▲ Assumptions:
- [What's driving the estimate?]
- [What could change the estimate?]

**Evidence**:
- [Comparable features and their impact]
- [Historical data on similar improvements]
- [Sensitivity analysis on key drivers]

---

## Recommendation: [GO / NO-GO / PIVOT]

### GO Rationale
- Strategic alignment (X/10) — Supports [strategic pillar]
- User value (X/10) — [Problem severity and frequency]
- Business value (X/10) — [Estimated impact]
- All three components 8+/10
- Clear next step: Move to Feature Design phase

### NO-GO Rationale
- [Component X scores below 6/10]
- [Insufficient validation for this reason]
- Next step: Archive and document learning

### PIVOT Rationale
- [Two components strong, one weak]
- Consider repositioning for [different segment]
- Or refining solution to address [key objection]

---

## Validation Plan (Next Phase)

If GO decision:
1. **Design**: Create wireframes and spec [proposed solution]
2. **Research**: Prototype testing with target segment
3. **Build**: Commit engineering resources [timeline]
4. **Measure**: Set up metrics dashboard [what to track]
5. **Launch**: Go-to-market plan [how to reach users]

---

## Risks & Dependencies

**Risks**:
- ⚠ [Risk 1]: [Impact if happens] — Mitigation: [What we'll do]
- ⚠ [Risk 2]: [Impact if happens] — Mitigation: [What we'll do]

**Dependencies**:
- Requires [other team/initiative] ready by [date]
- Needs [data source/capability] from [team]

---

## Decision Checkpoints & Timeline

| Checkpoint | Owner | Date | Decision |
|-----------|-------|------|----------|
| Research complete | PM | [Date] | Validate user value |
| Business case reviewed | Analytics | [Date] | Confirm impact estimate |
| Executive alignment | Manager | [Date] | Go/No-Go decision |

---

## Next 2 Actions

1. [Follow-up action 1]
2. [Follow-up action 2]

## Open Questions

- [What we still need to learn before committing]
- [Ambiguities to resolve before launch]

---

## Appendices

- Interview synthesis [Link to customer conversation outputs]
- Funnel analysis [Detailed metric breakdown]
- Competitive analysis [How competitors solve this]
- Prior research [Any existing learnings]
```

---

## Scoring Rubric Summary

### Quick Decision Matrix

```
Strategic Fit    User Value       Business Value   Recommendation
─────────────────────────────────────────────────────────────────
9-10             9-10             9-10             GO
9-10             9-10             7-8              GO
9-10             7-8              9-10             GO
7-8              9-10             9-10             GO
7-8              7-8              9-10             LIKELY GO

7-8              7-8              7-8              LIKELY GO
7-8              9-10             5-6              PIVOT (business unclear)
9-10             5-6              9-10             PIVOT (segment/positioning)

5-6              5-6              5-6              PIVOT
<5               Any              Any              NO-GO
Any              <5               Any              NO-GO
Any              Any              <5               NO-GO
```

---

## Output Conventions

- Score each component 1–10 explicitly
- Mark all assumptions with ▲
- Include only the most relevant quotes (don't dump all interview data)
- Bold the final recommendation (GO/NO-GO/PIVOT)
- End with: **Next 2 Actions** + **Open Questions** + **Risks & Dependencies**
- Quantify business value when possible; if not, explain why

---

## Common Mistakes

### 1. Weak Strategic Fit Assessment
Assuming strategic alignment without checking against actual strategy/OKRs.

**How to avoid**: Read strategy docs, ask leadership directly, map to OKRs.

### 2. Insufficient User Validation
Interviewing only power users or stakeholders, missing broader user perspective.

**How to avoid**: Interview 8–12 diverse users, include churned users, test hypothesis actively.

### 3. Inflated Business Impact
Estimating impact without sensitivity analysis or comparable data.

**How to avoid**: Build low/base/high scenarios, compare to similar features, document assumptions.

### 4. Ignoring Hidden Costs
Focusing on benefit without accounting for maintenance, integration, or opportunity costs.

**How to avoid**: Ask engineering about ongoing cost, complexity, and tech debt implications.

### 5. No Clear Decision Criteria
Being vague about what would make you say "no."

**How to avoid**: Decide decision criteria upfront (E.g., "GO if all 3 components 8+, NO-GO if any <6").

---

## Related Frameworks

- [[customer-conversation]] — How to gather user validation data
- [[interview-synthesis]] — How to extract insights from interviews
- [[business-value-model]] — Deep-dive on business value estimation
- [[rice-scoring]] — Prioritizing multiple validated opportunities

---

**Last Updated**: 2026-03-29
**Status**: Active
