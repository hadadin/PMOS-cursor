---
name: pmf-assessment
description: |
  Assess product-market fit using multiple methods: Sean Ellis test (disappointment), growth metrics (MoM growth, retention curves), unit economics (LTV:CAC ratio, payback), engagement signals (DAU/MAU, viral coefficient), and qualitative research. Outputs PMF scorecard per segment with composite score and go/no-go recommendation.
  TRIGGERS: "Do we have product-market fit?", "PMF assessment", "Is our retention good enough?", "Measure PMF", "Are we growth-ready?"
topic: growth
subtopic: product-market-fit
output: PMF assessment scorecard with quantitative + qualitative indicators, segment-specific analysis, diagnostic, and recommendations
kb-source: PM-Knowledge-Base/06-Growth/growth-models.md, skills/pm-growth/SKILL.md
---

# Product-Market Fit Assessment

> **One-liner**: Measure PMF across four dimensions (growth, retention, economics, engagement) using Sean Ellis test + quantitative metrics; identify strongest segments and gaps.

---

## When to Use
- **Readiness assessment:** Before investing in growth; need confidence product is ready
- **Segment-specific:** Measure separately for different customer segments (freemium vs. paid, SMB vs. enterprise)
- **Diagnosis:** Metrics plateauing; need to understand if it's PMF or execution
- **Strategy pivot:** Considering new segment or business model; assess PMF impact

---

## Required Inputs
- Current metrics (DAU, retention cohort curves, LTV, CAC, payback, churn)
- Growth rate (MoM or quarter-over-quarter, last 3-6 months)
- Viral coefficient (if applicable)
- Customer survey data (Sean Ellis test or equivalent)
- Qualitative research (interviews, support patterns, user-generated content)
- Customer segments to evaluate separately

---

## The Framework

### Dimension 1: Growth Metrics

**Question:** Is product growing at a healthy rate?

**Indicators:**

**MoM Growth Rate:**
```
Growth = (Current Users - Prior Month Users) / Prior Month Users

Healthy benchmarks:
- Pre-PMF: <10% MoM (or declining)
- Early PMF: 10-20% MoM
- Strong PMF: 20%+ MoM sustained
- Mature: <10% MoM (expected)
```

**Organic vs. Paid Growth:**
- **Organic growth:** Word-of-mouth, viral, SEO (signals true PMF)
- **Paid growth:** Advertising-driven (can be misleading; might be unsustainable)
- **Ratio:** Organic ≥ 30% of total growth = strong PMF signal

**Growth sustainability:**
- ▲ Is growth accelerating, plateauing, or declining?
- ▲ Are newer cohorts growing faster or slower than earlier cohorts?
- ▲ Does growth require increasing marketing spend or decreasing?

**Scoring:**
- **5/5 (Excellent):** 20%+ MoM organic growth; accelerating; self-sustaining
- **3-4/5 (Good):** 10-20% MoM; organic + paid mix; sustainable
- **2-3/5 (Moderate):** <10% MoM; mostly paid; not self-sustaining
- **<2/5 (Poor):** Declining or flat; requires heavy spend; no organic

---

### Dimension 2: Retention Metrics

**Question:** Do users stay? Do they come back?

**Indicators:**

**Cohort Retention Curve:**
```
New user cohort → measure activity at Day 1, 7, 14, 30

Healthy benchmarks:
- Day 1: >50% return (users like initial experience)
- Day 7: >30% active (habit forming)
- Day 30: >15% still active (strong retention)
```

**Cohort Curve Shape:**
- **Healthy ("L-curve"):** Steep drop day 1-7 (expected), then flattens; long tail remains
- **Problematic ("Cliff"):** Drop-off to near-zero by day 7-14; no long tail
- **Concerning ("Stair-step"):** Multiple drops; suggests feature-specific churn triggers

**Churn metrics:**
- **Monthly churn rate:** % of active users lost per month (target: <5% for SaaS)
- **Involuntary churn:** Payment failures, technical issues (fixable)
- **Voluntary churn:** Customer-initiated cancellation (product issue)

**Reactivation signals:**
- % of churned users who return (reactivation rate >10% is strong signal)
- This indicates they still see value; just had friction (education, pricing, etc.)

**Scoring:**
- **5/5 (Excellent):** Day 30 retention >25%; L-shaped curve; <3% monthly churn
- **3-4/5 (Good):** Day 30 retention 15-25%; mostly L-shaped; 3-5% monthly churn
- **2-3/5 (Moderate):** Day 30 retention 5-15%; some cliff risk; 5-10% monthly churn
- **<2/5 (Poor):** Day 30 retention <5%; cliff curve; >10% monthly churn

---

### Dimension 3: Unit Economics

**Question:** Can you acquire and retain customers profitably?

**Indicators:**

**LTV:CAC Ratio:**
```
LTV = Annual ARPU / Annual Churn Rate
CAC = Total S&M spend / New customers

Ratio = LTV / CAC

Healthy benchmarks:
- 5:1+ = Exceptional (can reinvest heavily in growth)
- 3:1+ = Healthy (sustainable growth)
- 2:1 = Concerning (tight margins)
- <2:1 = Unsustainable (losing money)
```

**CAC Payback Period:**
```
Payback (months) = CAC / (Monthly ARPU × Gross Margin %)

Healthy benchmarks:
- <3 months = Excellent (fast reinvestment)
- 3-6 months = Good
- 6-12 months = Acceptable
- >12 months = Concerning (cash flow risk)
```

**Magic Number:**
```
Magic Number = (Current Quarter Revenue - Prior Quarter Revenue) / Prior Quarter S&M Spend

Benchmark: > 0.75 = healthy (for every $1 spent on S&M, generating $0.75+ incremental revenue)
```

**Gross Margin:**
- Target: >70% for software (lower = scaling problems)
- If <50%, unit economics likely broken

**Scoring:**
- **5/5 (Excellent):** LTV:CAC 5:1+; Payback <3 months; Magic Number >1.0
- **3-4/5 (Good):** LTV:CAC 3-5:1; Payback 3-6 months; Magic Number 0.5-1.0
- **2-3/5 (Moderate):** LTV:CAC 2-3:1; Payback 6-12 months; Magic Number 0.3-0.5
- **<2/5 (Poor):** LTV:CAC <2:1; Payback >12 months; Magic Number <0.3

---

### Dimension 4: Engagement Signals

**Question:** Are users deriving value? Do they advocate?

**Indicators:**

**DAU/MAU Ratio (Stickiness):**
```
Stickiness = DAU / MAU

Healthy benchmarks:
- >50% = Exceptional (daily habit)
- 30-50% = Strong (regular usage)
- 10-30% = Moderate (occasional usage)
- <10% = Weak (rare usage)
```

**Viral Coefficient (if product has sharing/referral):**
```
K-factor = (Invites per user) × (Acceptance rate) × (Signup rate)

Benchmarks:
- >1.0 = Self-sustaining viral growth
- 0.5-1.0 = Meaningful viral component
- <0.5 = Viral not primary driver
```

**Feature Adoption:**
- % of users using premium/key features (target: >40% by day 7)
- Breadth of use (do users use multiple features or just one?)

**User-Generated Content:**
- % of users creating content (reviews, posts, portfolios)
- Community engagement (comments, upvotes, shares)
- This signals high engagement + advocacy

**Support Patterns:**
- Churn reason analysis: Is churn due to product or execution (onboarding, pricing)?
- Support tickets per user: High volume = friction; low volume = product works
- NPS or CSAT scores (if available)

**Organic Acquisition:**
- % of new users from word-of-mouth / referral
- % from organic search (SEO)
- These indicate users are advocates

**Scoring:**
- **5/5 (Excellent):** DAU/MAU >40%; K-factor >0.5; >50% use premium features; viral/organic >50% of new users
- **3-4/5 (Good):** DAU/MAU 20-40%; K-factor 0.2-0.5; >30% use premium features; viral/organic 30-50%
- **2-3/5 (Moderate):** DAU/MAU 10-20%; K-factor <0.2; <30% use premium features; mostly paid acquisition
- **<2/5 (Poor):** DAU/MAU <10%; K-factor near 0; <10% feature adoption; 100% paid

---

### Dimension 5: Qualitative Research

**Question:** Do customers love this product? Would they be "very disappointed" if it disappeared?

**Sean Ellis Disappointment Test:**
```
Question: "How would you feel if you could no longer use [product]?"
Options: Very disappointed, Somewhat disappointed, Not disappointed, N/A

Benchmark:
- >40% "Very disappointed" = Strong PMF signal
- 25-40% = PMF emerging
- <25% = Weak PMF; need to improve value prop
```

**User Interviews:**
- Core question: "What would you use instead if [product] didn't exist?"
  - Answers reveal competitive set and how critical product is
  - If answers are "nothing" or "manual process" = strong signal

- Problem severity: Do customers describe problem as "must solve" or "nice to have"?
- Feature requests: Are they suggesting incremental improvements or core changes?
- Perceived value: Can they articulate concrete value (time saved, revenue gained)?

**Red flags from qualitative:**
- Customers describe problem as "nice to have" (weak PMF)
- Churn feedback: "Didn't match expectations" or "Too expensive for value" (misalignment)
- Support requests: Many customers asking for feature X (signal that core value is missing)
- Lack of user-generated content / community (no advocates)

**Scoring:**
- **5/5 (Excellent):** >40% "Very disappointed"; users evangelize; strong word-of-mouth
- **3-4/5 (Good):** 25-40% "Very disappointed"; positive feedback; some word-of-mouth
- **2-3/5 (Moderate):** <25% "Very disappointed"; mixed feedback; low advocacy
- **<2/5 (Poor):** <10% "Very disappointed"; negative feedback; no advocates

---

## Overall PMF Assessment

**Composite Score (average of 5 dimensions):**

| Dimension | Score | Weight | Weighted |
|-----------|-------|--------|----------|
| Growth | X/5 | 20% | |
| Retention | X/5 | 30% | |
| Unit Economics | X/5 | 20% | |
| Engagement | X/5 | 20% | |
| Qualitative | X/5 | 10% | |
| **Total** | | | **X.X/5** |

**PMF Verdict:**
- **4.0-5.0 (Strong PMF):** Go/scale with confidence; invest in growth
- **3.0-4.0 (Emerging PMF):** Growing potential; focus on improving weakest dimensions
- **2.0-3.0 (Weak PMF):** Significant gaps; address before major growth investment
- **<2.0 (No PMF):** Not ready; major product/market changes needed

---

## Segment-Specific Assessment

**Not all customers experience PMF equally.**

Example breakdown:
| Segment | Growth | Retention | Economics | Engagement | Qualitative | Composite | Verdict |
|---------|--------|-----------|-----------|-----------|------------|-----------|---------|
| **SMB** | 4/5 | 4/5 | 3/5 | 4/5 | 4/5 | **3.8/5** | Strong |
| **Mid-market** | 2/5 | 3/5 | 4/5 | 3/5 | 3/5 | **3.2/5** | Emerging |
| **Enterprise** | 1/5 | 2/5 | 4/5 | 2/5 | 2/5 | **2.4/5** | Weak |

**Implication:** Focus go-to-market on SMB (strong PMF); improve product for enterprise before investing

---

## Output Template

```markdown
# Product-Market Fit Assessment: [Product Name]

## Executive Summary
[PMF verdict: Strong / Emerging / Weak / No PMF. Score: X.X/5. Primary recommendation: [Scale / Improve / Pivot]]

---

## Dimension 1: Growth Metrics (Score: X/5)

### MoM Growth Rate
- **Current:** X% month-over-month
- **Trend:** [Accelerating / Plateauing / Declining]
- **Organic vs. Paid:** [X% organic, Y% paid]
- **Assessment:** [Why this score?]

### Growth Sustainability
▲ [Assumption on whether growth is sustainable long-term]

**Verdict:** [Green / Yellow / Red]

---

## Dimension 2: Retention Metrics (Score: X/5)

### Cohort Retention Curve
- **Day 1:** X% return
- **Day 7:** X% active
- **Day 30:** X% active

[Describe shape: L-curve / Cliff / Stair-step]

### Churn Analysis
- **Monthly churn:** X% (target: <5%)
- **Involuntary vs. voluntary:** [X% voluntary (product-driven)]
- **Reactivation rate:** X% (returning churned users)

**Verdict:** [Green / Yellow / Red]

---

## Dimension 3: Unit Economics (Score: X/5)

### LTV:CAC Ratio
- **LTV:** $[Amount] (annual ARPU / annual churn)
- **CAC:** $[Amount]
- **Ratio:** [X:1] (target: ≥3:1)
- **Status:** [Green / Yellow / Red]

### CAC Payback Period
- **Current:** [X months] (target: <12 months)
- **Trend:** [Improving / Flat / Worsening]

### Magic Number
- **Current:** [X.X] (target: >0.75)

### Gross Margin
- **Current:** X% (target: >70%)

**Verdict:** [Green / Yellow / Red]

---

## Dimension 4: Engagement Signals (Score: X/5)

### DAU/MAU Stickiness
- **Current:** X% (target: >30%)
- **Assessment:** [Daily habit / Regular / Occasional / Rare]

### Viral Coefficient (if applicable)
- **Current:** X (baseline target: >0.3)

### Feature Adoption
- **Premium features:** X% of users by day 7 (target: >40%)
- **Feature breadth:** Average X features per user

### Organic Acquisition
- **% from word-of-mouth/referral:** X%
- **% from organic search:** X%
- **% paid:** X%

### UGC & Community
- [% of users creating content, community signals, etc.]

**Verdict:** [Green / Yellow / Red]

---

## Dimension 5: Qualitative Research (Score: X/5)

### Sean Ellis Disappointment Test
```
Question: "How would you feel if you could no longer use [product]?"

Results:
- Very disappointed: X% (target: >40%)
- Somewhat disappointed: X%
- Not disappointed: X%
```

**Assessment:** [What this tells us about PMF]

### Customer Interviews
- **Primary use case:** [What problem does product solve?]
- **Severity:** [Must-solve / Important / Nice-to-have]
- **Perceived value:** [Can customers articulate concrete value?]
- **Competitive set:** [What would they use instead?]

### Support & Feedback Patterns
- [Churn feedback summary]
- [Feature request patterns]
- [Advocacy signals]

**Verdict:** [Green / Yellow / Red]

---

## Composite PMF Score

| Dimension | Score | Assessment |
|-----------|-------|-----------|
| Growth | X/5 | [Green / Yellow / Red] |
| Retention | X/5 | [Green / Yellow / Red] |
| Unit Economics | X/5 | [Green / Yellow / Red] |
| Engagement | X/5 | [Green / Yellow / Red] |
| Qualitative | X/5 | [Green / Yellow / Red] |
| **Weighted Composite** | **X.X/5** | **[Strong / Emerging / Weak / No PMF]** |

---

## Segment-Specific PMF Analysis

### Segment 1: [Segment Name]
| Dimension | Score | Trend |
|-----------|-------|-------|
| Growth | X/5 | [↑ / → / ↓] |
| Retention | X/5 | [↑ / → / ↓] |
| Unit Economics | X/5 | [↑ / → / ↓] |
| Engagement | X/5 | [↑ / → / ↓] |
| **Composite** | **X.X/5** | [Strong PMF / Emerging / Weak / No PMF] |

**Strategic implication:** [This segment is ready for growth / needs improvement / should be deprioritized]

### Segment 2: [Segment Name]
[Same structure]

---

## Strengths
- [Dimension where product excels]
- [Another strength]

## Gaps
- [Biggest PMF gap]
- [Secondary gap]

---

## Recommendations

### If Strong PMF (4.0+):
1. **Scale growth:** Increase marketing spend; build growth loops
2. **Build team:** Hire for growth, sales, customer success
3. **Expand:** Test adjacent segments or features

### If Emerging PMF (3.0-4.0):
1. **Improve weakest dimension:** [Likely retention or unit economics]
2. **Focus on retention:** Before growing, stabilize existing users
3. **Retest after 3 months:** Measure again; see if improvements stick

### If Weak PMF (2.0-3.0):
1. **Pause growth:** Reduce marketing spend; focus product
2. **Diagnose:** Run qualitative research to understand why PMF is weak
3. **Iterate:** Make product changes based on feedback
4. **Retest after 6 months:** See if core PMF improves

### If No PMF (<2.0):
1. **Consider pivot:** Either product direction or target segment
2. **Deep research:** Why aren't customers sticking?
3. **Reset:** May need to go back to MVP or new market

---

## Open Questions
- Can we improve [weakest dimension]?
- Are the segments I'm analyzing actually PMF signals, or noise?
- How does [external factor] affect PMF long-term?

## Next 2 Actions
1. [Improve lowest-scoring dimension] (Owner: ?, Timeline: ?)
2. [Re-assess PMF in 3 months] (Owner: ?, Timeline: ?)

**Confidence Level:** [High / Medium / Low]
```

---

## Visual Output
- **PMF scorecard:** 5 dimensions with 1-5 score and green/yellow/red status
- **Cohort retention chart:** Day 1, 7, 14, 30 curves showing L-shape or cliff
- **Composite score gauge:** Visual showing current position (Strong / Emerging / Weak / No PMF)
- **Segment comparison matrix:** PMF score by segment

---

## Output Conventions
- Mark assumptions with ▲
- Show both % and absolute numbers (e.g., "30% of 50,000 users = 15,000 active")
- Use ranges/confidence bands (e.g., "LTV $1,200 - $1,500" not "$1,250")
- Include trend direction (↑ improving, → flat, ↓ declining)
- End with: PMF verdict, Strengths/Gaps, Recommendations, Next 2 Actions

---

## Vault Integration
**Read before generating:**
- `PM-Knowledge-Base/06-Growth/growth-models.md`
- `skills/pm-growth/SKILL.md`

**Save output to:** `papaya/projects/[project]/` or `knowledge/graph/product-craft/pmf/`

**Required frontmatter:**
```yaml
type: output
skill: pmf-assessment
tags: [pmf, growth, retention, unit-economics]
project: [papaya-project-if-applicable]
```

**Link back to:** `[[papaya/_moc-papaya]]`, `[[PM-Knowledge-Base/06-Growth/growth-models]]`
