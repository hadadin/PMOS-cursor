---
name: discovery-business-value-model
description: |
  Build directional business value models for opportunities. Quantifies revenue impact, engagement lift, or key metric improvements using funnel analysis, proxy benchmarks, impact scenarios, and sensitivity analysis.

  TRIGGERS: Use when estimating business case for feature, building revenue/engagement impact model, estimating ROI before build, or quantifying opportunity value.
topic: discovery
subtopic: business-case
output: Business value model spreadsheet, impact scenarios, sensitivity analysis, recommendation memo
kb-source: PM-Knowledge-Base/02-Discovery-Validation/opportunity-validation.md
---

# Business Value Model

> **One-liner**: Quantify opportunity value by mapping where in the user funnel impact occurs, estimating conversion improvements, and modeling scenarios (low/base/high) with explicit assumptions and sensitivity analysis.

---

## When to Use

- Building business case for feature opportunity
- Estimating revenue or engagement impact before committing resources
- Communicating value to leadership/stakeholders
- Deciding between multiple opportunities (Which creates more value?)
- Informing investment decision (Cost of build vs. benefit of outcome)

---

## Required Inputs

- **Current metrics**: Funnel stages, conversion rates by segment
- **Audience size**: How many users could benefit?
- **Target outcome**: What metric are we trying to improve?
- **Comparable features**: Historical data from similar features you've built
- **Customer research**: Evidence that solution would improve metric
- **Constraints**: Time to impact, implementation complexity

---

## The Framework

### Step 1: Define the Funnel

**Purpose**: Map where in the user journey the opportunity creates value.

**Common funnel stages**:
1. **Acquisition** → Users discover and sign up
2. **Activation** → Users complete first meaningful action
3. **Retention** → Users continue using product
4. **Revenue** → Users pay/generate value
5. **Referral** → Users recommend to others

**Example funnel**:
```
100,000 DAU (Daily Active Users)
   ↓ (50% retention)
50,000 Weekly Active
   ↓ (20% monthly active)
10,000 Monthly Active
   ↓ (5% paying)
500 Paying Customers
   ↓ (Average $100/month)
$50,000 MRR
```

**Key questions**:
- Which stage(s) does this opportunity affect?
- Is it a conversion stage (% moving forward) or engagement stage (frequency/depth)?
- How many users pass through that stage?

---

### Step 2: Establish Baseline Metrics

**Purpose**: Understand current state to measure improvement against.

**What to capture**:
- Current conversion/engagement at impact stage
- User volume at each funnel stage
- Current revenue or engagement
- Breakdown by segment (if different segments experience problem differently)

**Example baseline**:
```
ACTIVATION FUNNEL (New users)
─────────────────────────────
Signups per week: 5,000
Completes setup: 2,500 (50%)
Runs first workflow: 1,500 (30% of signups, 60% of setup complete)
Retention week 2: 900 (60% of first workflow)

PROBLEM: Only 30% of signups complete first workflow
OPPORTUNITY: Simplify setup → increase % completing first workflow
```

---

### Step 3: Estimate Impact

**Purpose**: Project how much the opportunity improves the baseline metric.

**Measurement approaches**:

#### Approach 1: Customer Research Evidence
From interviews, what would improve the metric?

**Example**:
```
Interview findings:
- 50% of users abandon during setup (too complex)
- Users who simplify setup 2 steps: 70% complete vs. 30% baseline
- Hypothesis: Simplifying setup could improve completion from 30% to 45%

Conservative estimate: 35% (one-third of gap)
Base case estimate: 40% (two-thirds of gap)
Optimistic estimate: 45% (full gap closed)
```

#### Approach 2: Competitive Benchmarking
What did competitors see with similar features?

**Example**:
```
Asana's onboarding improvements:
- Reported 8% activation lift from simplified setup (public earnings call)
- Their baseline: 25% activation
- They went from 25% → 27%

Our baseline: 30% activation (higher than Asana)
Conservative: 0.5× their lift = 0.4% = 30.4%
Base case: Equivalent to their lift = 2.4% = 32.4%
Optimistic: 2× their lift (we're bigger impact) = 4.8% = 34.8%
```

#### Approach 3: Historical Data
How much did similar features improve metrics?

**Example**:
```
Past feature: "Simplified dashboard"
- Goal: Improve user understanding of features
- Result: 8% engagement lift among adopters
- Adoption rate: 40%
- Net impact: 3.2% engagement lift (8% × 40%)

New feature: "Simplified onboarding" (similar problem space)
- Expected adoption: 100% (required, not optional)
- Expected impact per adopter: 5–10% (more critical stage)
- Estimated net impact: 5–10%
```

**Key principle**: Use multiple approaches and compare. If they align, confidence is higher.

---

### Step 4: Build Impact Scenarios

**Purpose**: Show low/base/high cases to capture uncertainty.

**Structure**:
```
SCENARIO: Simplified Onboarding Feature
─────────────────────────────────────────

CONSERVATIVE (Low Case):
- Assumption: Features takes longer to implement, partial adoption
- Completion rate: 30% → 35% (5% improvement)
- Annual impact: 5,000 new active users/year
- Revenue impact (assuming $100 ARPU): $500K/year

BASE CASE:
- Assumption: Implementation as planned, strong adoption
- Completion rate: 30% → 40% (10% improvement)
- Annual impact: 10,000 new active users/year
- Revenue impact: $1,000K/year ($1M)

OPTIMISTIC (High Case):
- Assumption: Implementation early, exceptional adoption, retention lift
- Completion rate: 30% → 45% (15% improvement)
- Annual impact: 15,000 new active users/year
- Revenue impact: $1,500K/year

Decision rule:
- If LOW case > cost of build ($250K), it's worth doing
- BASE case justifies investment in broader improvements
```

---

### Step 5: Map Metrics (Leading → Lagging)

**Purpose**: Connect what you measure during test to business outcome.

**Leading indicators** (Measure quickly after launch):
- What users do immediately (Click-through, signup, activation)
- What changes in first week
- Proxy for downstream impact

**Lagging indicators** (Measure after time passes):
- Long-term retention (Month 3, Month 6)
- Revenue (Monthly or quarterly)
- Referrals

**Example mapping**:

| Leading Metric | Timeline | Lagging Metric | Timeline | Translation |
|---------------|----------|----------------|----------|------------|
| Onboarding completion rate | Week 1 | 4-week retention | Week 4 | Users who complete onboarding → retention improves |
| Feature adoption rate | Day 1 | Engagement (sessions/week) | Week 2-4 | Users adopt feature → use product more |
| Search usage | Week 1 | Feature discovery (items found) | Month 1 | Users find features → use more features |

**Why this matters**:
- You can't wait 6 months to measure revenue impact
- Leading indicators let you validate hypothesis quickly
- If leading indicators don't improve, lagging indicators won't either

---

### Step 6: Assumption Log & Risks

**Purpose**: Document what could change the estimate.

**Critical assumptions to track**:

```
ASSUMPTION 1: 40% of new users will complete simplified onboarding
  Evidence: Customer interviews (50% mentioned setup complexity)
  Confidence: Medium (70%)
  Risk: Users still abandon due to other factors (slow load, unclear UX)
  Mitigation: Measure actual completion rate in first week after launch

ASSUMPTION 2: Improved activation → 10% improvement in week 4 retention
  Evidence: Asana's data (simplified setup improved retention)
  Confidence: Medium-Low (60%)
  Risk: Users who activate for wrong reasons don't retain
  Mitigation: Track cohort quality; segment by activation path

ASSUMPTION 3: We'll retain $1M in annual value from this feature
  Evidence: (40% adoption) × (10% activation improvement) × ($100 ARPU)
  Confidence: Low (50%)
  Risk: Adoption lower, retention impact smaller, users don't monetize
  Mitigation: Run experiment with control group; measure effect size
```

**Risks**:
- ⚠ Adoption risk: Users don't actually use simplified feature
- ⚠ Retention risk: Activation improvement doesn't translate to retention
- ⚠ Revenue risk: Retained users have lower ARPU than expected
- ⚠ Timing risk: Value takes longer than expected to materialize

---

## Output Template

### Business Value Model (Markdown)

```markdown
# Business Value Model: [Opportunity Name]

**Owner**: [PM name]
**Date**: [YYYY-MM-DD]
**Reviewed by**: [Stakeholder]

---

## Executive Summary

**Opportunity**: [What problem/opportunity are we assessing?]
**Target metric**: [What are we trying to improve?]
**Estimated impact**: [Base case: $X revenue or Y% metric lift]
**Investment required**: [Engineering weeks + GTM]
**Payback period**: [Weeks/months to recoup investment]
**Recommendation**: [GO / WATCH / NO-GO]

---

## Funnel Definition

### Current State

```
100,000 DAU (Daily Active)
    ↓ (50% retention)
50,000 WAU (Weekly Active)
    ↓ (20% monthly active)
10,000 MAU (Monthly Active)
    ↓ (5% paying)
500 Paid Users
    ↓ ($100/month ARPU)
$50,000 MRR
```

### Impact Point

**This opportunity affects**: [Which stage? Why?]
- Current conversion: X%
- Affected users per month: [Count]
- Current contribution to business: [$ or metric]

---

## Impact Estimation

### Evidence Sources

**1. Customer Research**
- [N interviews found X% cite this problem]
- [Y% express willingness to adopt solution]
- [Estimated improvement: Z% based on workaround effort]

**2. Competitive Benchmarking**
- [Competitor A reported A% lift]
- [Competitor B saw B% improvement]
- [Comparable baseline adjustment: C%]

**3. Historical Data**
- [Similar feature past result: D% lift]
- [Adjustment for differences: E%]
- [Net estimate: F%]

### Impact Estimate: Agreed Range

- **Conservative (Low)**: X% improvement
- **Base case**: Y% improvement
- **Optimistic (High)**: Z% improvement

---

## Impact Scenarios

### Scenario 1: Conservative (Low Case)
- **Assumption**: Slower adoption, partial effectiveness
- **Completion rate**: 30% → 35% (+5% improvement)
- **Affected users**: 5,000/year
- **Revenue impact**: $500K/year
- **ROI**: (500K - 250K) / 250K = 100% (1-year payback)

### Scenario 2: Base Case
- **Assumption**: Implementation as planned, strong user adoption
- **Completion rate**: 30% → 40% (+10% improvement)
- **Affected users**: 10,000/year
- **Revenue impact**: $1,000K/year
- **ROI**: (1M - 250K) / 250K = 300% (3-month payback)

### Scenario 3: Optimistic (High Case)
- **Assumption**: Better than expected adoption, retention lift
- **Completion rate**: 30% → 45% (+15% improvement)
- **Affected users**: 15,000/year
- **Revenue impact**: $1,500K/year
- **ROI**: (1.5M - 250K) / 250K = 500% (6-week payback)

---

## Metric Mapping (Leading → Lagging)

| When | Leading Metric | Target | Why This Matters |
|------|----------------|--------|-----------------|
| Week 1 | Setup completion % | 40% | Validates UX improvements |
| Week 2 | First workflow complete % | 60% | Validates activation pathway |
| Week 4 | Retention (W2) | 65% | Indicates early stickiness |
| Month 3 | Monthly active rate | 25% | Long-term engagement |
| Month 6 | Paying % | 5.5% | Revenue realization |

---

## Assumption Log

| Assumption | Evidence | Confidence | Risk | Mitigation |
|-----------|----------|-----------|------|-----------|
| 40% of users complete simplified setup | Customer interviews (50% cite complexity) | Medium (70%) | Users abandon for other reasons | Measure actual completion week 1 |
| Improved activation → 10% retention lift | Competitive data, historical similar feature | Medium (60%) | Activation quality varies | Segment cohorts by path |
| $100 ARPU for retained cohort | Historical ARPU | High (90%) | Retention users have lower LTV | Track cohort economics |

---

## Decision Recommendation

### GO (If Low case ≥ Cost)
- Evidence: Multiple sources align on 5%+ impact
- Rationale: Positive ROI even in conservative scenario
- Confidence: [High/Medium/Low]

### WATCH (If Base case > Cost but Low case < Cost)
- Evidence: Impact likely but not certain
- Recommended: Run experiment first (2-week sprint)
- Success criteria: [Leading metric targets in experiment]

### NO-GO (If High case < Cost)
- Evidence: Impact unlikely to justify investment
- Recommendation: Pursue different opportunity
- Archive: Document learning for future reference

---

## Sensitivity Analysis

### What if Adoption is Lower than Expected?

| Adoption Rate | Completion % | Users Affected | Annual Revenue | Decision |
|--------------|--------------|----------------|-----------------|----------|
| 70% | 38% | 7,000 | $700K | GO |
| 50% | 35% | 5,000 | $500K | WATCH |
| 30% | 32% | 3,000 | $300K | NO-GO |

**Implication**: Impact is sensitive to adoption. Validate adoption hypothesis before full commit.

---

## Investment & Timeline

### Build Cost
- Design: 1 week × $3K/week = $3K
- Engineering: 4 weeks × $5K/week = $20K
- QA & GTM: 1 week × $2K/week = $2K
- **Total: $25K** (Conservative estimate for RICE)

### Timeline to Value
- Build: 2–4 weeks
- Launch: 1 week
- Measurement period: 4 weeks
- **Total: 6–8 weeks to clear data**

### Payback Scenarios
- Conservative: $500K ÷ $25K = 20 months payback
- Base case: $1M ÷ $25K = 3 months payback
- Optimistic: $1.5M ÷ $25K = 2 months payback

---

## Risk & Mitigation

### Build Risks
- ⚠ Scope creep (Originally 4w, grows to 8w)
  - Mitigation: Strict scope definition, phased approach
- ⚠ Technical complexity underestimated
  - Mitigation: Tech spike first week, re-estimate

### Adoption Risks
- ⚠ Users don't discover new feature
  - Mitigation: Onboarding callout, in-app messaging
- ⚠ Adoption lower than expected
  - Mitigation: Measure week 1, pivot if needed

### Impact Risks
- ⚠ Activation improves but retention doesn't
  - Mitigation: Segment by activation path, track quality
- ⚠ Value takes longer to materialize
  - Mitigation: Monitor leading indicators closely

---

## Next 2 Actions

1. [Validate key assumption through experiment or research]
2. [Get engineering estimate on build cost/timeline]

## Open Questions

- [What's the biggest uncertainty in this model?]
- [What would cause us to kill this project?]
- [If we're wrong about impact, by how much can we be wrong and still win?]

---

## Appendix: Detailed Calculations

[Show all math explicitly for transparency]
```

---

## Visual Output

**Impact Scenario Chart**:
```
Annual Revenue Impact

Optimistic    ████████ $1.5M
Base Case     █████░░░ $1.0M
Conservative  ███░░░░░ $0.5M
Cost of Build │░░░░░░░ $0.25M
             │
             └─────────────
```

**Sensitivity Table (Adoption Rate)**:
```
            If Adoption = 30%  50%   70%   90%
Completion%        32%  35%   38%   40%
Annual Revenue     $300K $500K $700K $1M
Payback Time       12mo  6mo   3mo   1.5mo
```

---

## Output Conventions

- Mark all assumptions with ▲ (E.g., "▲ Assumes 40% of users will see feature")
- Show formula for every calculation
- Include low/base/high scenarios always (Never just one number)
- Quantify revenue or metric impact (Not "significant value")
- End with: **Sensitivity Analysis** + **Risk Mitigation** + **Next 2 Actions**
- Include confidence levels for each scenario

---

## Common Mistakes

### 1. Single-Point Estimates
Giving only the "base case" number, hiding uncertainty.

**How to avoid**: Always show low/base/high scenarios. Sensitivity analysis on key drivers.

### 2. Starting with Cost, Not Revenue
"This will cost $250K, so let's make $500K impact." (Backwards)

**How to avoid**: Estimate impact first (independent of cost), then assess ROI.

### 3. Forgetting Time to Value
"Annual revenue" but feature takes 6 months to ramp.

**How to avoid**: Explicitly model ramp-up period. Year 1 ≠ ongoing annual value.

### 4. Confusing Gross Impact with Net Impact
"If we improve activation 10%, we gain 10K users" (Don't account for churn).

**How to avoid**: Model cohort retention + monetization path carefully.

### 5. Using Company Benchmarks for New User Type
"Similar feature lifted revenue 20%, so this will too" (Different segment).

**How to avoid**: Segment your analysis. Different user types = different impact.

---

## Related Frameworks

- [[opportunity-validation]] — Validation framework including business value
- [[rice-scoring]] — Impact estimation feeds into RICE scoring
- [[business-value-model]] — This framework

---

**Last Updated**: 2026-03-29
**Status**: Active
