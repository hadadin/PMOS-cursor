---
tags: [data-analytics, retention, segmentation, funnel-analysis, user-engagement]
sources: [Reforge Data for PMs]
aliases: ["retention funnels reveal where users drop off and segmentation identifies who is at risk"]
---

# Retention Funnel Analysis: Finding and Fixing the Leaks

## Overview
Retention funnels reveal where and why users drop off. Segmentation analysis identifies which user groups are at risk vs thriving. Together, they transform raw retention data into actionable optimization opportunities.

**Core Purpose**: Move from a single "retention" metric to a diagnostic toolkit that pinpoints exactly which users are vulnerable and why, enabling targeted interventions.

---

## Two Key Analytical Tools

### 1. Retention Funnels
Track cohorts of users through time, measuring what percentage remain active at each interval.

**Example:**
- Day 1: 100% (definition: all users who signed up today)
- Day 7: 42% (definition: cohort active within 7 days of signup)
- Day 30: 28% (definition: cohort active within 30 days of signup)
- Day 90: 18% (definition: cohort active within 90 days of signup)

**Visual:**
```
100% ████████████████████ (Day 1: All users)
 42% ████████ (Day 7: 42% return)
 28% █████ (Day 30: 28% return)
 18% ███ (Day 90: 18% return)
```

### 2. Segmentation Analysis
Slice retention funnels by user attributes to identify at-risk vs thriving segments.

**Example:** Retention curves by acquisition source:
- Organic: 48% D7, 35% D30, 24% D90
- Paid (Google Ads): 35% D7, 18% D30, 8% D90
- Referral: 62% D7, 51% D30, 41% D90

**Insight**: Referral users are 1.8x more retained than paid; paid users drop 65% more by day 30.

---

## Step 1: Determining the Retention Funnel

### Define "Retained"
Be precise about what counts as "active" or "retained."

**Common definitions:**
- **Login-based**: User logged in during the period
- **Action-based**: User completed a meaningful action (e.g., created a document, sent a message)
- **Feature-based**: User used a specific feature (e.g., Feature X)
- **Product-dependent**: What makes sense for your product?

> [!tip] Best Practice
> Use action-based definitions (not just login) because they indicate true engagement, not accidental traffic. "Active" should mean the user got value from your product.

**Example definitions:**
- **E-commerce**: Completed a purchase
- **Productivity tool**: Created/edited at least one document
- **Social app**: Liked or commented on content
- **SaaS platform**: Completed a key workflow

### Identify Cohorts
Group users into cohorts based on when they entered your product.

**Cohort dimensions:**
- **Temporal**: Week 1, Week 2, Month 1, etc.
- **Acquisition**: Signup date (e.g., "Users who signed up Jan 2-8")
- **Seasonal**: Q1, Q2, etc. (account for seasonality)

> [!warning] Cohort Pitfall
> Don't use too granular cohorts (e.g., daily). They become noisy and unreliable. Weekly or monthly cohorts are ideal.

### Measure at Meaningful Intervals
Choose retention measurement points that match your product's usage pattern.

**Mapping usage pattern to intervals:**
- **Daily engagement product** (e.g., social, mobile game): Day 1, 3, 7, 14, 30
- **Weekly engagement** (e.g., project management): Week 1, 2, 4, 13
- **Monthly engagement** (e.g., enterprise software): Month 1, 2, 3, 6, 12
- **Event-based** (e.g., e-commerce): After first purchase, 30 days, 90 days

**Why it matters:** Measuring retention at Day 2 when your users engage weekly creates noise. Measure at the cadence your users actually use the product.

---

## Step 2: Segmenting Retention Funnels

Segment your retention curves to identify which users are most at-risk.

### Key Segmentation Dimensions

#### 1. **Demographics**
Age, location, company size, industry, role

**Use case:** "Enterprise users have 72% D7 retention vs 38% for SMB. Invest in SMB onboarding."

#### 2. **Behavior**
Actions on Day 1, feature adoption, breadth of usage

**Use case:** "Users who complete all onboarding steps reach 68% D7 retention vs 22% for those who skip. Force completion."

#### 3. **Acquisition Source**
Where the user came from (organic, paid, referral, partnership, enterprise sales)

**Use case:** "Paid users from Competitor Ads have 28% D7 retention vs 58% for Organic. Pause Competitor Ads campaign."

#### 4. **Geography**
Country, region, timezone

**Use case:** "US users: 45% D7. India: 62% D7. Asia-Pacific: 51% D7. Localize for India expansion."

#### 5. **Product Usage**
Breadth (# features used), depth (intensity of use), feature mix

**Use case:** "Users who adopt Feature X within Day 1 have 59% D7 retention vs 31% for others. Promote Feature X in onboarding."

#### 6. **Device/Platform**
Mobile vs web, iOS vs Android, desktop OS

**Use case:** "Mobile users: 51% D7. Web: 38% D7. Invest in mobile experience."

---

## Step 3: Discovering Problematic Segments

### Segment Audit Process

**1. Segment by one dimension at a time**
Create retention curves for each segment. Identify outliers (very high or very low).

**2. Prioritize by impact**
- **Segment size**: How many users?
- **Retention gap**: How far below acceptable baseline?
- **Combined opportunity**: Size × gap = improvement opportunity

**Example:**
| Segment | Size | D7 Ret | D30 Ret | Gap | Opportunity |
|---------|------|--------|---------|-----|-------------|
| Feature X adopted | 15,000 | 65% | 52% | -3% from baseline (68%) | 450 users retained |
| Feature X not adopted | 35,000 | 38% | 22% | -30% from baseline | **10,500 users retained** |
| Onboarding complete | 42,000 | 62% | 48% | -6% | 2,520 users retained |
| Onboarding skipped | 8,000 | 18% | 8% | -50% | **4,000 users retained** |

**Insight**: "Users who skip onboarding have 50% lower D7 retention. Force onboarding completion or make it more compelling."

**3. Investigate root causes**
- Interview users in high-drop-off segments
- Analyze behavioral patterns (where do they drop off first?)
- Compare user journeys: high-retention vs low-retention segments

---

## Step 4: Optimizing Problematic Segments

### Intervention Framework

**For each problematic segment:**

1. **Understand the specific problem**
   - Where do they drop off? (Day 1? Day 7?)
   - What friction point causes the drop? (Doesn't understand value? Too complex? Competing priorities?)
   - Why are other segments thriving?

2. **Design targeted interventions**
   - Simplify onboarding for complexity-driven drop-off
   - Add motivation (social proof, urgency, achievements) for motivation-driven drop-off
   - Communicate value clearly for "don't understand" drop-off

3. **Test hypotheses**
   - Run A/B tests targeting the problematic segment
   - Measure whether intervention moves their retention curve
   - Iterate based on results

4. **Measure impact**
   - Baseline: "This segment had 28% D7 retention"
   - Intervention: "After improving onboarding, it's now 42% D7 retention"
   - Impact: 14 percentage point improvement = thousands of retained users

**Example Optimization:** Referral vs Paid User Retention
- **Finding**: Referral users 62% D7, Paid users 35% D7
- **Root cause**: Referral users are vouched for; paid users are skeptical
- **Intervention**: Add trust signals (user testimonials, security certifications) to onboarding for paid users
- **Result**: Paid user D7 retention moves from 35% → 48% (13pt improvement)
- **Impact**: If 10,000 paid users/month, saves 1,300 users/month in churn

---

## Step 5: Segmentation Analysis Deep Dive

### CDF Curves: Understanding Engagement Distribution

**Cumulative Distribution Function (CDF)** shows what percentage of users reach a certain engagement level.

**Example:** "Session count by day 30"
- 10% of users: 0 sessions
- 30% of users: 1-2 sessions
- 60% of users: 3-5 sessions
- 85% of users: 6-10 sessions
- 95% of users: 11-20 sessions
- 100% of users: 21+ sessions

**Visual (CDF):**
```
% of Users (cumulative)
100% ║────────────────────────●
 80% ║───────────────●
 60% ║──────────●
 40% ║────●
 20% ║●
  0% ║
     └──────────────────────────
     0  5  10  15  20  25  30+ sessions
```

**CDF Analysis:**
- **Steep curve at low values** = many inactive users (retention problem)
- **Gradual curve** = healthy mix of engagement levels
- **Flat at high values** = power users plateau

**Use CDF to:**
- Set targets: "We want 90% of users to reach 5+ sessions by Day 30"
- Identify power users: "Top 10% of users account for 60% of engagement"
- Design interventions: "40% of users are below the 3-session threshold; focus onboarding there"

### At-Risk vs Thriving Segments

**Create a segmentation matrix:**

| Segment | D1 Activity | D7 Retention | D30 Retention | Status | Action |
|---------|------------|--------------|---------------|--------|--------|
| Feature X early adopters | High | 71% | 58% | **Thriving** | Learn from them |
| Feature Y users | High | 48% | 32% | **At-Risk** | Investigate Feature Y value |
| Tutorial completers | High | 64% | 51% | **Thriving** | Improve tutorial reach |
| Tutorial skippers | Low | 22% | 12% | **At-Risk** | Force/improve tutorial |
| Mobile app | High | 55% | 41% | **Healthy** | Maintain |
| Web app | Medium | 38% | 24% | **At-Risk** | Improve web UX |

---

## Step 6: Quantifying Impact and Prioritizing Optimization

### Impact Calculation Formula

```
Impact (users retained) = Segment Size × Retention Gap × Success Probability

Example:
- Segment: "Users who skip onboarding" = 8,000 users/month
- Current D7 retention: 18%
- Baseline D7 retention: 62%
- Gap: 44 percentage points
- Success probability: 70% (confidence the intervention works)

Impact = 8,000 × 0.44 × 0.70 = 2,464 users retained per month
```

### Prioritization Matrix

**Factors to consider:**
1. **Segment size**: How many users are affected?
2. **Retention gap**: How much worse are they doing?
3. **Success probability**: How confident are you the fix works?
4. **Effort required**: How hard is it to implement?
5. **Time to impact**: How quickly will you see results?

**Prioritization Matrix:**

| Opportunity | Segment Size | Gap | Success Prob | Effort | Impact | Priority |
|------------|--------------|-----|---------|--------|--------|----------|
| Force onboarding | 8,000 | 44% | 70% | Medium | 2,464 | **HIGH** |
| Improve web UX | 12,000 | 27% | 60% | High | 1,944 | **HIGH** |
| Feature X promotion | 35,000 | 30% | 50% | Low | 5,250 | **HIGH** |
| Geographic localization | 2,000 | 10% | 40% | Very High | 80 | LOW |

**Decision rule:**
- (Impact ÷ Effort) > 10 = **Quick win**
- (Impact ÷ Effort) 5-10 = **Worth doing**
- (Impact ÷ Effort) < 5 = **Defer**

---

## Retention Funnel Analysis Template

```
# Retention Funnel Analysis: [Product/Feature]

## Overall Retention Curve
[Chart or table showing Day 1, 7, 14, 30, 90, 365 retention percentages]

## Segmentation Analysis

### By Acquisition Source
[Retention curves for organic, paid, referral, etc.]
[Insights and gaps]

### By Demographics
[Retention curves by key demographic]
[Insights and gaps]

### By Behavior
[Retention curves by behavioral segment]
[Insights and gaps]

### By Product Usage
[Retention curves by feature adoption, breadth, depth]
[Insights and gaps]

## At-Risk Segments (Prioritized)
[Table: Segment, Size, D7 Ret, D30 Ret, Gap, Root Cause]

## Optimization Opportunities
[For each opportunity: Problem, Root Cause, Proposed Intervention, Expected Impact, Effort, Priority]

## CDF Analysis
[Distribution of engagement across user base]
[Power user identification]

## Implementation Roadmap
[Quarterly plan for rolling out interventions]
```

---

## Key Metrics & Definitions

| Metric | Definition | Why It Matters |
|--------|-----------|-----------------|
| **Day-7 Retention** | % of cohort active within 7 days of signup | Measures if users get initial value |
| **Day-30 Retention** | % of cohort active within 30 days of signup | Indicates habit formation |
| **Retention Curve** | Visualization of retention decline over time | Shows drop-off pattern and severity |
| **Retention Gap** | Difference between segment and baseline | Quantifies optimization opportunity |
| **Churn Rate** | Percentage of users inactive in period | Inverse of retention; often easier to track |
| **Rolling Retention** | % of active users who remain active next period | Measures current engagement stability |

---

## Common Mistakes to Avoid

> [!warning] Analytical Pitfalls
> - **Login-only definition**: Use action-based retention; logins can be accidental
> - **Ignoring cohorts**: Mixing old and new cohorts masks trends
> - **Too granular measurement**: Daily retention is noisy; use weekly/monthly
> - **Single-dimension analysis**: Always segment; trends hide in aggregates
> - **Ignoring segment size**: A 50% improvement in a 100-user segment isn't worth 6 months of work
> - **Interventions without data**: Always run A/B tests; intuition about retention is often wrong
> - **Not measuring causation**: Feature adoption correlates with retention; prove the intervention causes it

---

## Cross-References
[[altitude-maps]] — Connecting retention metrics to organizational strategy
[[retention-bullseye]] — Framework for improving retention systematically
[[experimentation]] — A/B testing retention interventions
[[psych-framework]] — Understanding friction and motivation in retention

## Related
→ [[knowledge/graph/product-craft/_moc-product-craft|Product Craft]]
→ [[papaya/org/strategy/the papaya user journey has five gates before a player reaches cash play|Papaya user journey]]

