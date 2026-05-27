---
name: retention-funnel
description: |
  Analyze cohort retention curves, segment by user characteristics, identify at-risk groups, and calculate impact of optimization opportunities. Combines retention analysis with CDF curves and segmentation.
  TRIGGERS: "Analyze retention", "Why are users churning", "Do cohort analysis", "Segment retention by [dimension]", "Calculate retention impact"
topic: data
subtopic: analysis
output: Markdown retention analysis with cohort curves, segmentation, and prioritized opportunities
kb-source: PM-Knowledge-Base/08-Data-Analytics/retention-funnel-analysis.md
---

# Retention Funnel Analysis (Cohort + Segmentation + CDF)

> **One-liner**: Track cohorts of users from signup, identify which segments drop off first, and quantify the business impact of closing each retention gap.

---

## When to Use

- Retention is declining and you need to diagnose why
- Launching a retention feature and need to measure impact
- Segments perform wildly differently and you want to prioritize
- Want to identify early warning signals of churn
- Need to calculate ROI of retention improvement initiatives

---

## Required Inputs

- **Retention definition**: What counts as "retained"? (e.g., "logged in", "played a game", "made a purchase")
- **Cohort basis**: When did users join? (e.g., "signup date", "first purchase date")
- **Time windows**: Which retention points matter? (e.g., "Day 1, 7, 14, 30, 90")
- **Segmentation dimensions**: How do you want to slice data? (e.g., "by platform", "by acquisition channel", "by feature adoption")
- **Current baselines**: What are your retention numbers today?

---

## The Framework

### Step 1: Define Retention Precisely

Be explicit. Retention is not "login". It's an action.

**Poor definitions:**
- "Logged in" (accidental, doesn't prove value)
- "Active" (too vague)
- "Visited the app" (can be driven by notifications)

**Good definitions:**
- "Completed at least 1 tournament" (action-based, proves engagement)
- "Created 1+ document" (action-based, core value)
- "Made a purchase" (action-based, revenue-relevant)
- "Played 1+ game for any stake" (action-based, specific)

**Papaya Gaming example:**
- **Retention = user who played at least 1 tournament (any stake: free or cash) within the [time window]**

### Step 2: Identify Cohorts

Group users by when they entered the product. Standard: weekly or monthly cohorts.

| Cohort | Signup Date | Size | D1 | D7 | D14 | D30 | D90 |
|--------|------------|------|-----|-----|------|------|------|
| Week of Jan 1 | Jan 1-7 | 5,000 | 78% | 42% | 31% | 22% | 14% |
| Week of Jan 8 | Jan 8-14 | 5,200 | 81% | 45% | 34% | 25% | 16% |
| Week of Jan 15 | Jan 15-21 | 4,800 | 76% | 40% | 28% | 20% | 12% |

**What to measure at each interval:**
- **D1**: "Did they try the product?" (activation)
- **D7**: "Did they come back early?" (habit formation)
- **D14**: "Do they use more than once?" (establishing habit)
- **D30**: "Are they becoming regular?" (long-term retention)
- **D90**: "Are they loyal?" (really stuck)

### Step 3: Calculate Retention Curves

For each cohort, calculate % retained at each time point.

**Calculation:**
- Cohort size: 5,000 users (signup week of Jan 1)
- Day 7 retention: 2,100 users active within days 1-7
- Retention % = (2,100 ÷ 5,000) × 100 = 42%

**Visualization:**
```
Cohort: Jan 1-7 (5,000 users)

100% ████████████████████ (D1: All 5,000)
 78% ██████████████ (D1 active: 3,900)
 42% ████████ (D7 active: 2,100)
 31% █████ (D14 active: 1,550)
 22% ████ (D30 active: 1,100)
 14% ██ (D90 active: 700)
```

### Step 4: Segment Retention

Compare retention curves across different user groups to find at-risk segments.

**Key segmentation dimensions:**

| Dimension | Rationale | Example |
|-----------|-----------|---------|
| **Acquisition source** | Different user types have different quality | Organic vs Paid vs Referral |
| **Platform** | Mobile vs web have different UX | iOS vs Android vs web |
| **Feature adoption** | Does using Feature X predict retention? | Adopted vs not adopted |
| **Geography** | Localization/cultural factors | US vs Europe vs Asia |
| **Cohort age** | Onboarding changes affect later cohorts | 2026 Q1 vs Q2 vs Q3 |
| **Engagement level (D1)** | Early actions predict long-term | High D1 engagement vs low |

**Example segmentation table:**

| Segment | D1 | D7 | D30 | Gap from Baseline | Opportunity (Size × Gap) |
|---------|-----|-----|------|-------------------|--------------------------|
| Organic acquisition | 80% | 48% | 32% | -5% from 37% baseline | 15K users × 5% = 750 users |
| Paid (UA campaign) | 75% | 35% | 18% | -19% from baseline | 8K users × 19% = **1,520 users** |
| Referral | 85% | 62% | 45% | +8% from baseline | Thriving! |
| Feature X adopted | 82% | 55% | 40% | +3% from baseline | Slight advantage |
| Feature X not adopted | 76% | 35% | 18% | -14% from baseline | **9K users × 14% = 1,260 users** |
| Mobile app | 79% | 44% | 28% | -9% from baseline | 20K × 9% = 1,800 users |
| Web | 72% | 31% | 18% | -18% from baseline | **5K × 18% = 900 users** |

### Step 5: CDF Analysis (Engagement Distribution)

Understand how engagement is *distributed* across your user base using Cumulative Distribution Functions.

**Example: Sessions in first 30 days**

| Percentile | # Sessions | % of Users |
|-----------|-----------|-----------|
| p10 | 0 sessions | 10% of users |
| p25 | 1 session | 25% of users |
| p50 (median) | 3 sessions | 50% of users |
| p75 | 8 sessions | 75% of users |
| p90 | 15 sessions | 90% of users |
| p99 | 40+ sessions | 99% of users |

**What this tells you:**
- 10% are completely inactive (churn risk)
- 25% do just 1 session (didn't form habit)
- 50% hit 3 sessions (medium engagement)
- 10% (p90+) are power users (15+ sessions)

**Action**: "If we move 10% of users from 0→3 sessions, we increase D30 retention by X%."

### Step 6: Prioritize At-Risk Segments

Use this formula to rank which segment to fix first:

**Impact = Segment Size × Retention Gap × Success Probability**

| Segment | Size | Current D30 | Baseline D30 | Gap | Success Prob | Impact | Priority |
|---------|------|-----------|------------|-----|---------|--------|----------|
| Feature X not adopted | 9,000 | 18% | 32% | 14% | 70% | 882 users | **HIGH** |
| Paid UA users | 8,000 | 18% | 32% | 14% | 60% | 672 users | **HIGH** |
| Mobile web | 5,000 | 18% | 32% | 14% | 50% | 350 users | MEDIUM |
| New cohorts (post-fix) | 3,000 | 28% | 32% | 4% | 80% | 96 users | LOW |

**Decision rule**: Tackle segments where (Impact ÷ Effort) > 10.

---

## Output Template

```markdown
# Retention Funnel Analysis: [Product/Feature]

## Retention Definition
- **Retained = ** [specific action or behavior]
- **Time windows measured:** D1, D7, D30, D90

## Overall Cohort Retention Curves

### Cohort Analysis Table

| Cohort | Signup Window | Size | D1 | D7 | D14 | D30 | D90 | Trend |
|--------|--------------|------|-----|-----|------|------|------|-------|
| [Cohort 1] | [dates] | [N] | [%] | [%] | [%] | [%] | [%] | [trend] |

### Interpretation
- D1 baseline: [X%] (initial product-market fit)
- D7 baseline: [X%] (early habit formation)
- D30 baseline: [X%] (sustained engagement)
- Trend: [improving/flat/declining]

## Segmented Retention Analysis

### By Acquisition Source

| Source | D1 | D7 | D30 | Gap | Priority |
|--------|-----|-----|------|------|----------|
| [source 1] | [%] | [%] | [%] | [gap] | [priority] |

**Key insight**: [Which source is at-risk? Why?]

### By Feature Adoption

| Feature Status | D1 | D7 | D30 | Gap | Impact |
|----------------|-----|-----|------|------|--------|
| Adopted | [%] | [%] | [%] | [gap] | [impact] |
| Not adopted | [%] | [%] | [%] | [gap] | [impact] |

**Key insight**: [Feature X adoption predicts X% higher retention]

### By Platform

| Platform | D1 | D7 | D30 | Gap |
|----------|-----|-----|------|------|
| [platform 1] | [%] | [%] | [%] | [gap] |

**Key insight**: [Platform with lowest retention and why]

## CDF Analysis (Engagement Distribution)

| Percentile | Sessions (D30) | % of Users | Insight |
|-----------|----------------|-----------|---------|
| p10 | 0 | 10% | Completely inactive; churn risk |
| p25 | 1 | 25% | Tried once; didn't form habit |
| p50 | 3 | 50% | Moderate engagement |
| p75 | 8 | 75% | Good engagement |
| p90 | 15 | 90% | Power users |

**Action**: "If we move bottom 25% from 1→3 sessions, we improve D30 retention by ~X%."

## At-Risk Segments (Prioritized)

| Segment | Size | Current D30 | Baseline | Gap | Success Prob | Impact | Effort | Priority |
|---------|------|-----------|----------|-----|---------|--------|--------|----------|
| [Segment 1] | [size] | [%] | [%] | [gap] | [%] | [users] | [effort] | **HIGH** |

## Optimization Opportunities

### Opportunity 1: [Name]
- **Problem**: [What's broken]
- **Root cause**: [Why it happens]
- **Target segment**: [Who it affects]
- **Proposed solution**: [What to change]
- **Expected impact**: [If solution works, move from X% to Y%]
- **Effort**: [Small/Medium/Large]
- **Priority**: [Rank]

### Opportunity 2: [Name]
[Same structure]

## Success Metrics for Interventions

If we implement [solution], we expect:
- Primary: [Segment's D7 retention moves from X% to Y%]
- Secondary: [Other metric we'll watch]
- Guardrail: [Metric that should not degrade]

## Validation Plan

- [ ] Baseline retention measured for each segment
- [ ] Root cause interviews with churned users
- [ ] Hypothesis tested via A/B test or rollout
- [ ] Impact tracked weekly post-launch

## Risks & Watch-outs
▲ [Assumption 1]
⚠ [Risk 1]

## Open Questions
- Does [feature] adoption cause higher retention or just correlate?
- Why is [segment] outperforming?

## Next 2 Actions
1. [Action—often: Qualitative research with at-risk segment]
2. [Action—often: Design A/B test for top opportunity]
```

---

## Quality Checklist

Before shipping:
- [ ] Retention definition is action-based (not just "login")
- [ ] Cohorts are weekly or monthly (not too granular)
- [ ] All major segments analyzed (platform, source, feature)
- [ ] CDF shows engagement distribution, not just D30 %
- [ ] At-risk segments ranked by (Impact ÷ Effort)
- [ ] Root causes identified via research or analysis
- [ ] Assumptions marked with ▲
- [ ] Success metrics defined for each intervention

---

## Visual Output

Describe cohort curves:
```
Cohort curves showing decline over time:
Jan 1: 100% → 42% (D7) → 22% (D30)
Jan 8: 100% → 45% (D7) → 25% (D30)  [Better!]
Jan 15: 100% → 40% (D7) → 20% (D30) [Worse]
```

CDF visualization:
```
% of Users (cumulative)
100% ●─────────────────●
 90% ●         [p90]
 75% ●     [p75]
 50% ●   [p50 = median]
 25% ● [p25]
  0% ────────────────────
     0  3  6  9 12 15 20 sessions (D30)
```

---

## Output Conventions

- Mark assumptions with ▲
- Mark risks with ⚠
- Segment table rows ranked by opportunity (Impact ÷ Effort)
- End with: Validation Plan + Open Questions + Next 2 Actions
- Confidence Level (High / Medium / Low) for each intervention
