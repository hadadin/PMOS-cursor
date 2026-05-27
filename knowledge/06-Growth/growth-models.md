---
title: Growth Models Framework
tags: [growth, models, quantitative, planning, reforge]
sources: [Reforge Growth Series]
last_updated: 2026-03-28
aliases: ["growth models range from qualitative strategy to end-to-end quantitative projections"]
---

# Growth Models Framework

Growth models provide a systematic way to understand and project how your product grows. They range from strategic thinking to comprehensive quantitative systems.

> [!tip]
> "All models are wrong, but some are useful" — choose the model depth based on your current needs and available data.

## Three Model Types

### 1. Qualitative Model (Strategic Communication)
**Purpose:** Align teams on growth philosophy and high-level dynamics

**When to use:**
- Early-stage products with limited data
- Building organizational alignment on growth strategy
- Communicating to stakeholders about growth direction
- Exploring strategic options before building metrics

**Components:**
- Key drivers of growth (acquisition, retention, monetization)
- Strategic levers (product changes, go-to-market, pricing)
- Feedback loops and compounding effects
- Narrative about how the business scales

**Output:** Presentation, document, or memo explaining growth thesis

**Limitations:**
- No predictive power
- Vulnerable to biases and assumptions
- Doesn't capture complexity of interactions

---

### 2. Single Loop Quant Model (Deep Dive One Driver)
**Purpose:** Deep quantitative understanding of one key growth driver

**When to use:**
- Validating assumptions about a single high-impact driver
- Building predictive models for acquisition or retention
- Understanding dynamics of one loop in detail
- Creating baseline and projections for reporting

**Components:**
- Inputs: One or two key metrics that drive the loop
- Loop steps: Sequential actions or stages in the process
- Outputs at each step: Conversion rates, volumes, key metrics
- Formula: Linear calculation from inputs → outputs
- Baseline: Historical data snapshot
- Projections: Forward-looking scenarios

**Example:** Paid acquisition loop
- Input: Monthly ad budget
- Loop: Spend → Impressions → Clicks → Signups → Customers
- Output metrics: Conversion rates at each step, ROAS, payback period
- Formula: Budget × (Click-through rate) × (Signup rate) × (Conversion rate) = Revenue

**Output:** Spreadsheet with calculations, sensitivity analysis, scenarios

**Strengths:**
- Actionable insights on one specific lever
- Predictive for near-term planning
- Identifies optimization opportunities

**Limitations:**
- Doesn't capture full product dynamics
- Ignores interactions between loops
- Can miss emergent effects

---

### 3. End-to-End Quant Model (Comprehensive System)
**Purpose:** Complete quantitative model of the entire growth system

**When to use:**
- Mature products with multiple growth loops
- Long-term strategic planning (1-3 years)
- Scenario planning and stress testing
- Board/investor presentations requiring credibility

**Components:**
- All key inputs: Product metrics, market size, pricing, competitive factors
- All loops: Acquisition (viral, paid, sales, organic), retention, monetization
- Full system dynamics: How loops interact and reinforce each other
- Baseline: Current state with historical validation
- Projections: 12-36 month forecast with multiple scenarios

**Output:** Comprehensive model in spreadsheet with dashboards, sensitivity tables, scenario analysis

**Strengths:**
- Holistic view of growth system
- Identifies system-wide bottlenecks
- Stress-tests strategy against multiple scenarios
- Basis for credible long-term planning

**Limitations:**
- More data required to build and validate
- Complexity can obscure actionable insights
- Requires regular maintenance and updates
- High leverage on assumptions (GIGO — garbage in, garbage out)

---

## Model Evolution Process

### Start with Qualitative
1. Write growth narrative: How does this business scale?
2. Identify 3-5 key drivers (retention, viral coefficient, CAC, etc.)
3. Map feedback loops (how does growth create conditions for more growth?)
4. Align team on story

### Develop Single Loop Models
1. Pick highest-impact driver (usually acquisition or retention)
2. Break into steps (e.g., Ad Spend → Impressions → Clicks → Signups)
3. Add baseline data and conversion rates
4. Build sensitivity tables: What if conversion rate changes 10%?
5. Project forward 6-12 months with confidence bounds
6. Identify optimization opportunities

### Evolve to End-to-End
1. Add second loop (e.g., retention metrics if you modeled acquisition)
2. Connect loops with feedback mechanisms
3. Add seasonality, competitive factors, market constraints
4. Build dashboard showing all key metrics
5. Create scenario scenarios (base, upside, downside)
6. Validate model against recent historical performance

> [!warning]
> Don't jump straight to E2E models. Start simple, validate assumptions, then add complexity.

---

## Building a Single Loop Model: Step-by-Step

### Step 1: Define Loop Structure
Identify the sequence of events from initial trigger to outcome.

**Template:**
| Step | Input | Conversion Rate | Output Volume |
|------|-------|-----------------|----------------|
| 1. Ad Spend | $X | — | Impressions |
| 2. View | Impressions | Click-through | Clicks |
| 3. Click | Clicks | Signup rate | Signups |
| 4. Signup | Signups | Purchase rate | Customers |

**Key Inputs:** These are the controllable variables (spending, message, targeting, etc.)
**Loop Steps:** Each stage of the user journey
**Outputs at Each Step:** Volume and rate metrics (don't just use percentages; show raw numbers)

---

### Step 2: Establish Baseline
Gather historical data for the last 3-6 months.

**What to measure:**
- Total input volume (e.g., total ad spend)
- Conversion rate at each step
- Time to conversion (how long does it take?)
- Variation by segment (device, geography, user type)

**Document:**
```
Baseline Period: Jan-Mar 2026
Total Ad Spend: $50,000
Total Impressions: 2.5M (50 impressions per $1)
CTR: 3.2% → 80,000 clicks
Signup Rate: 8.5% → 6,800 signups
Purchase Rate: 18% → 1,224 customers
Total Revenue: $147,000 (assumes $120 ARPU)
```

---

### Step 3: Calculate Key Output Metrics
These are the metrics that matter to your business.

**Essential metrics:**
- **Payback Period:** How long to recoup customer acquisition cost?
  - Formula: CAC / (Monthly Revenue per Customer) = Months
  - Example: $41/customer ÷ $120/month = 0.34 months (fast payback)

- **Return on Ad Spend (ROAS):** Revenue generated per dollar spent
  - Formula: Total Revenue / Total Spend
  - Example: $147,000 / $50,000 = 2.94x ROAS

- **Cost Per Acquisition (CPA):** Total spend to acquire one customer
  - Formula: Total Spend / Total Customers
  - Example: $50,000 / 1,224 = $41/customer

- **Customer Lifetime Value (CLV):** Total expected revenue from a customer
  - Formula: Monthly ARPU × Average Lifetime (months)
  - Example: $120 × 12 = $1,440 (assuming 1-year average lifetime)

- **Unit Economics:** Is CLV > 3x CAC? (healthy target)
  - Example: $1,440 / $41 = 35x (exceptional)

---

### Step 4: Build Sensitivity Analysis
Test what changes with each variable.

**Create a sensitivity table:** Pick one key conversion rate and vary it ±10%, ±25%, ±50%

**Example: Sensitivity to Signup Rate**
| Signup Rate | Volume | CAC | ROAS | Payback Period |
|-------------|--------|-----|------|-----------------|
| 6.4% (-25%) | 5,120 | $9.77 | 2.21x | 0.25 months |
| 7.65% (-10%) | 6,120 | $8.17 | 2.58x | 0.27 months |
| 8.5% (base) | 6,800 | $7.35 | 2.94x | 0.30 months |
| 9.35% (+10%) | 7,480 | $6.68 | 3.23x | 0.33 months |
| 10.6% (+25%) | 8,480 | $5.90 | 3.64x | 0.37 months |

**Insight:** A 10% improvement in signup rate improves ROAS by 10% and reduces CAC by 10%

---

### Step 5: Project Forward
Create scenarios for the next 6-12 months.

**Three scenarios:**

**Base Case:** Assume all metrics stay constant
- Month 1: Same as baseline
- Month 2-12: Continue current trajectory

**Upside Case:** Implement optimizations
- CTR improves 20% (better targeting)
- Signup rate improves 15% (better messaging)
- CAC drops 30%, ROAS improves to 3.8x

**Downside Case:** Market deteriorates or competition increases
- Impression volume drops 20% (higher CPM)
- CTR drops 10% (creative fatigue)
- Signup rate drops 5%
- CAC increases 25%, ROAS drops to 2.2x

**Document in monthly projection table:**
| Month | Scenario | Spend | Signups | CAC | Revenue | Net |
|-------|----------|-------|---------|-----|---------|-----|
| Apr | Base | $50k | 6,800 | $7.35 | $147k | +$97k |
| Apr | Upside | $50k | 8,700 | $5.75 | $188k | +$138k |
| Apr | Downside | $50k | 5,780 | $8.65 | $125k | +$75k |

---

## Conversion Formula & How to Use It

The core formula for any loop is:

```
Output = Input × (Conversion Rate 1) × (Conversion Rate 2) × ... × (Conversion Rate N)
```

**Example — Paid Acquisition Loop:**
```
Monthly Customers = Ad Budget × (Impressions per $1) × (CTR) × (Signup Rate) × (Purchase Rate)

150 = $50k × 50 × 0.032 × 0.085 × 0.18
```

### Using the Conversion Formula for Planning

**What-If Analysis:** "If we increase CTR by 15%, how many more customers?"
```
New Customers = $50k × 50 × (0.032 × 1.15) × 0.085 × 0.18 = 173 customers
Incremental Revenue = 23 × $120 = $2,760
Is the optimization worth the effort?
```

**Decomposition:** "Why did we miss our acquisition target this month?"
- Planned: 8,000 customers
- Actual: 6,800 customers
- What changed?
  - Impression volume: -10% (market CPM inflation)
  - CTR: -5% (creative fatigue)
  - Signup rate: Same
  - Purchase rate: Same

**Bottleneck Analysis:** "Where should we focus optimization?"
- Calculate elasticity of each conversion rate
- Focus on highest-impact bottleneck
- Example: If CTR has biggest variance, focus on creative testing

---

## Double Loops & Split Models

### Why Build Double Loops?

Single loops often miss critical interactions:
- Acquisition efficiency depends on retention (retention affects payback period)
- Retention depends on user quality (acquisition strategy affects who you acquire)
- Monetization loops back to acquisition (revenue funds growth spending)

### Structure: Acquisition + Retention Model

**Baseline data needed:**
- Acquisition: Users acquired each month, acquisition cost
- Retention: Monthly churn rate, cohort survival curves
- Monetization: Revenue per user, revenue retention

**Calculate key metric: Sustainable Growth Rate**

```
SGR = (Acquisition Rate × Retention Rate) - Churn Rate

If you acquire 10,000 users/month but lose 15% monthly:
Month 1: 10,000
Month 2: 10,000 + (10,000 × 0.85) = 18,500
Month 3: 10,000 + (18,500 × 0.85) = 25,675
```

---

### Why Build Split Models?

Different segments often have different dynamics:
- Free vs. paid users have different retention
- Self-service vs. sales-assisted have different CAC and payback
- Different geographies have different unit economics

**Example: Freemium Model**
| Segment | Free Users | Upgrade Rate | Paid Users | ARPU | Revenue |
|---------|-----------|--------------|-----------|------|---------|
| Self-Service | 50,000 | 2.1% | 1,050 | $40 | $42,000 |
| Sales-Assisted | 2,000 | 35% | 700 | $120 | $84,000 |
| **Total** | **52,000** | — | **1,750** | **$75** | **$126,000** |

**Benefits of split models:**
- Identify which segments are most valuable
- Optimize different levers for different segments
- More accurate revenue projections

---

## Variations on Model Structures

### Viral Loop Model (Single Loop)
```
Input: New Users
Step 1: Invitations sent per user = 3
Step 2: Invitation acceptance rate = 15%
Step 3: Signup conversion = 60%

Output: Each user generates 3 × 0.15 × 0.60 = 0.27 new users
Viral Coefficient = 0.27 (growth compounds at 27% per cohort)
```

### Content-Driven Acquisition Model (Single Loop)
```
Input: Content published per month = 20 articles
Step 1: SEO traffic per article (mature) = 500 monthly
Step 2: Signup rate from blog traffic = 8%
Step 3: Conversion to customer = 25%

Output: 20 × 500 × 0.08 × 0.25 = 20 new customers/month
Revenue Impact: 20 × $100 = $2,000/month
```

### Marketplace Model (Double Loop)
```
Supply Loop:
- New sellers/month = 100
- Activation rate = 40%
- Active sellers = 40

Demand Loop:
- New buyers/month = 500
- Repeat purchase rate = 30%
- Active buyers = 650

GMV Loop:
- Transactions per active buyer = 2.5/month
- Average transaction size = $80
- Platform fee = 15%
- Monthly GMV = 650 × 2.5 × $80 = $130,000
- Monthly Revenue = $19,500
```

---

## When to Use Which Model

| Decision | Use This Model |
|----------|----------------|
| **I'm in early-stage exploration** | Start with Qualitative |
| **I need to validate one big assumption** | Build a Single Loop |
| **I'm reporting to investors/board** | Build End-to-End |
| **I'm optimizing one growth channel** | Build Single Loop |
| **I'm planning 12-month strategy** | Build End-to-End |
| **I'm communicating to my team** | Use Qualitative + Single Loop |
| **I need to explain revenue projection** | Use Single Loop or E2E |
| **I need to identify growth bottleneck** | Use Single Loop with sensitivity analysis |

---

## Model Maintenance & Assumptions Log

**Critical:** Keep an assumptions log as your source of truth

```markdown
### Baseline Assumptions (Updated: Mar 28, 2026)

1. Ad impression volume: 50 per $1 spend
   - Source: Google Ads account, Q1 2026 average
   - Confidence: HIGH
   - Risk: CPM inflation if competition increases

2. Email signup rate: 8.5%
   - Source: GA4 events, 3-month sample
   - Confidence: MEDIUM (seasonal variation observed)
   - Risk: Could drop 2-3% in summer (vacations)

3. Purchase conversion: 18%
   - Source: Stripe transactions, paying customers only
   - Confidence: HIGH
   - Risk: Could vary by traffic source (15-22% range)

4. Customer lifetime: 12 months
   - Source: Cohort analysis, Q4 2024 cohort survival
   - Confidence: MEDIUM (limited data)
   - Risk: May be longer (18+ months) based on engagement signals
```

---

## Key Takeaways

1. **Start simple:** Qualitative → Single Loop → End-to-End
2. **Model one thing deeply before modeling everything:** Validate assumptions
3. **Use the conversion formula:** Decompose your growth into multiplicative steps
4. **Sensitivity matters:** Identify which variables have the biggest impact
5. **Project multiple scenarios:** Base, upside, downside planning
6. **Keep an assumptions log:** Document what you believe and why
7. **Update quarterly:** Models get stale; refresh baseline data regularly

---

## Cross-References
- [[acquisition-loops]] — Deep dive into growth acquisition channels
- [[monetization-strategy]] — Revenue-related growth considerations
- [[retention-bullseye]] — How retention affects sustainable growth
- [[plg-playbook]] — Growth models specific to Product-Led Growth

## Related
→ [[knowledge/graph/product-craft/_moc-product-craft|Product Craft]]
