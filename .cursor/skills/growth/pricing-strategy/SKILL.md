---
name: pricing-strategy
description: |
  Design complete pricing strategy from value metric selection through price points and tier structure. Covers value metrics, pricing structures (flat/tiered/usage-based/hybrid), tier definitions, price justification, and financial projections. Use when building new pricing, optimizing existing tiers, testing price changes, or expanding to new market segments.
  TRIGGERS: "How should we price?", "Design pricing strategy", "Should we go usage-based?", "Price optimization", "What should the Enterprise tier cost?"
topic: growth
subtopic: monetization
output: Pricing strategy document with value metrics, tier architecture, price-setting methodology, and financial projections
kb-source: PM-Knowledge-Base/06-Growth/monetization-strategy.md, claude-skills/monetization/references/prompts.md
---

# Pricing Strategy Design

> **One-liner**: Select value metrics, design tier structure, and justify price points based on customer value perception and competitive positioning.

---

## When to Use
- **Building pricing from scratch:** New product; need to establish first pricing model
- **Optimization:** Current pricing underperforming; want to improve ARPU or conversion
- **Model change:** Moving from flat → tiered, or subscription → usage-based
- **Segment expansion:** Pricing for new segment (SMB vs. Enterprise) with different WTP

---

## Required Inputs
- Product description & core value proposition
- Customer segments & willingness-to-pay research
- Current pricing (if any) & benchmarks
- Feature set & ability to differentiate tiers
- Business goals (ARPU target, LTV, payback period)
- Cost structure (COGS, gross margin targets)

---

## The Framework

### Component 1: Value Metric Selection

**What is a value metric?**
The dimension of product usage that correlates directly to customer value. Customers are willing to pay more when this metric is higher.

**Selection criteria:**
- ✓ Directly correlates to customer value (more of it = more value)
- ✓ Easy to understand and explain to customers
- ✓ Aligned with how customers think about the product
- ✓ Difficult to game or circumvent
- ✓ Scales with customer maturity (grows with them)

**Value metric examples:**

| Product | Value Metric | Why This Metric |
|---------|--------------|-----------------|
| **Slack** | Seats (active members) | More people = more communication value |
| **Figma** | Editors or Design Files | More editors = more collaboration; more files = more work |
| **AWS** | Compute hours + Storage | Usage directly correlates with customer workload |
| **GitHub** | Private repos or CI/CD minutes | More repos = more value; more automation = more value |
| **Notion** | Seats or Database blocks | More users = team adoption; more blocks = more content |
| **Stripe** | Transaction volume | Revenue-based; only pay when making money |
| **Dropbox** | Storage | More storage = more value |

**Metric selection process:**
1. **Brainstorm candidates:** What dimensions of usage create value?
   - Slate 3-5 candidates (seats, storage, API calls, reports generated, etc.)

2. **Test correlation:** Does metric correlate with willingness to pay?
   - Survey customers: "If you have X [metric], would you pay $Y?"
   - Analyze data: Do customers with higher [metric] have higher LTV?

3. **Assess defensibility:** Can customers game the metric?
   - Slack: Seats are tied to identity (hard to fake)
   - Storage: Can be measured and enforced per account
   - API calls: Tracked server-side (easy to meter)

4. **Choose primary (and secondary if needed):**
   - Primary: Main metric for 80% of pricing
   - Secondary: For complex/enterprise customers with different usage patterns

---

### Component 2: Pricing Structure

**Four common structures:**

#### Structure A: Flat Pricing
**How:** Single price for all customers
**Price:** Basecamp $99/month for all accounts
**Pros:** Simplicity; easy to sell; predictable revenue
**Cons:** Underprices big customers; overprices small ones; limits scale

**When to use:**
- Homogeneous customer value (all customers same size/usage)
- Low CAC model (viral, organic) where simplicity wins
- Early stage (not enough data to differentiate)

---

#### Structure B: Per-Unit Pricing
**How:** Price per unit of value metric
**Price:** Stripe 2.9% + $0.30 per transaction
**Pros:** Scales with customer value; perfect fairness perception
**Cons:** Unpredictable for customer; can be expensive for high-volume users

**When to use:**
- Usage highly variable (some customers 10x others)
- Transactional products (pay per transaction, API call, etc.)
- Enterprise (customers expecting variable pricing)

---

#### Structure C: Tiered Pricing
**How:** Discrete price tiers with feature bundles
**Price:** Slack Pro $12.50/user/month, Business+ $25/user/month
**Pros:** Segment customers by value; clear purchasing decision; good for multi-tier markets
**Cons:** Customers may pick wrong tier; churn on tier limits; more complex

**When to use:**
- Heterogeneous customer sizes (SMB, mid-market, enterprise)
- Clear feature differentiation between tiers
- Want to focus sales on moving customers up

**Tier design:**
- **Good tier:** 3 tiers (Good/Better/Best or Free/Pro/Enterprise)
- **Avoid:** 4+ tiers (choice paralysis)
- **Structure:**
  - Tier 1: Core value, basic features
  - Tier 2: 60-80% of customers; feature upgrade path
  - Tier 3: Enterprise; custom features; highest price

---

#### Structure D: Usage-Based Pricing
**How:** Price per unit of consumption; often with minimum + overage
**Price:** AWS per compute hour + storage; Datadog per host
**Pros:** Aligns perfectly with value; no wasted seats
**Cons:** Unpredictable for customer; requires monitoring/billing infrastructure

**When to use:**
- Cost scales with customer usage (hosting, compute, APIs)
- Usage highly variable (10-100x variance)
- Customers sophisticated enough to accept variable pricing

**Hybrid approaches:**
- Base + overage (Slack: $12.50/user + unlimited usage)
- Tiered with overage (Figma: Free (3 files), then $5 per additional editor)
- Free tier + premium (Notion: Free (basic), Plus $10/month for more)

---

### Component 3: Price Amount

**Price-setting methodology:**

#### Approach 1: Value-Based (Recommended)
**Question:** What's the value to the customer?

**Calculation:**
```
Price = (Customer Value) × (% of value we capture)

Example:
- Customer saves 5 hours/week using our tool
- Cost of time: $50/hour = $250/week saved
- Annual value: $250 × 52 = $13,000/year
- We capture 20% of value: $13,000 × 0.20 = $2,600/year = $217/month
- Price: $199/month (market-friendly number)
```

**How to estimate customer value:**
- Time savings: (hours saved/week) × (hourly rate) × 52
- Revenue increase: (incremental revenue created) × (% we can claim)
- Cost reduction: (cost eliminated) × (years of value)

---

#### Approach 2: Competitive (Anchoring)
**Question:** What do competitors charge?

**Benchmark:** 3-5 comparable products
| Competitor | Price | Target Customer | Features |
|------------|-------|-----------------|----------|
| A | $99/month | SMB | [Features] |
| B | $199/month | Mid-market | [Features] |
| C | Custom | Enterprise | [Features] |

**Positioning:**
- Premium: 25-50% higher than competitors (with better features/support)
- Middle: Inline with competitors (best value/price balance)
- Budget: 25-50% lower (focused on specific segment)

---

#### Approach 3: Cost-Plus (Not Recommended, but useful for floors)
**Question:** What's the minimum price to be profitable?

**Calculation:**
```
Price = (Unit Cost) / (1 - Desired Gross Margin %)

Example:
- Unit cost: $10
- Desired margin: 80%
- Price = $10 / (1 - 0.80) = $10 / 0.20 = $50
```

**Use case:** Set price floor (can't go below this)

---

### Component 4: Tier Architecture Design

**Tier definition template:**

```
## Tier 1: [Starter]
- **Price:** $[X]/month
- **Target customer:** [Persona - who is this for?]
- **Use case:** [What problem does this solve for them?]

**Features included:**
- Core feature A (value metric unit limit: X)
- Feature B
- Feature C
- Email support

**Feature gaps (what's not included):**
- Advanced reporting (upgrade to [Tier 2])
- Custom integrations (upgrade to [Tier 3])
- Dedicated support (Enterprise only)

**Positioning:** "Start here if you're [persona with X constraint]"

---

## Tier 2: [Professional]
- **Price:** $[Y]/month
- **Target customer:** [Persona - who upgrades here?]
- **Use case:** [Why would they upgrade?]

**Additional features vs. Tier 1:**
- Core feature A limit increased to Y
- Advanced reporting ✓
- Integrations (up to Z)
- Priority support

**Feature gaps (what's not included):**
- Custom integrations (Enterprise)
- SLA/guaranteed uptime (Enterprise)
- Dedicated account manager (Enterprise)

**Positioning:** "Most customers choose this. You get [value prop]."

---

## Tier 3: [Enterprise]
- **Price:** Custom (usually $[Z]+/month or annual contract)
- **Target customer:** [Enterprise, specific segment]
- **Use case:** [Why would they commit to custom pricing?]

**Features included:**
- Everything in Professional, plus:
- Custom integrations ✓
- Guaranteed uptime SLA (99.9%)
- Dedicated account manager
- Custom contract terms

**Positioning:** "Built for large teams and complex requirements."
```

---

### Component 5: Price Justification

**Why these prices? Document your reasoning:**

**For each tier:**
- WTP research: Survey data showing customers willing to pay $X
- Competitive benchmark: [Competitor A] charges $Y for similar features
- Value delivered: Customer saves $Z/year; we capture [%] of it
- Segment fit: [Persona segment] typical ARPU is $X

**Annual discount structure:**
- Monthly: $X/month (customer pays for predictability comfort)
- Annual: $X/month × 10 months (20% discount encourages commitment)
  - Typical: 15-30% annual discount

**Example:**
```
Pro Tier: $99/month or $990/year (9-month equivalent; 25% annual discount)

Rationale:
- WTP survey: 60% of target segment willing to pay $80-120/month
- Competitors charging $85-125/month for similar features
- Customer value: Saves 3 hours/week = $6,240/year; we capture 1.6%
- Annual discount encourages cash flow commitment (better for company)
```

---

## Output Template

```markdown
# Pricing Strategy: [Product Name]

## Executive Summary
[Recommended pricing model, value metric, expected ARPU impact, rationale]

---

## Value Metrics Analysis

### Candidates Considered
**Option 1: [Metric Name] (e.g., Seats)**
- Definition: [How counted/measured]
- Correlation to value: [Why customers care; how it scales]
- Competitive precedent: [Who else uses this?]
- Implementation: [How metered/tracked]
- Pros: [Advantages]
- Cons: [Disadvantages]
- Customer segment fit: [Which segments prefer this]

**Option 2: [Metric Name]**
[Same structure]

**Option 3: [Metric Name]**
[Same structure]

### Recommended Value Metric
**Primary:** [Metric] - [Reasoning]
**Secondary (if complex customers exist):** [Metric] - [Reasoning]

---

## Pricing Structure

### Model Type: [Subscription / Usage-Based / Tiered / Hybrid]

**Chosen Model:** [Selected structure]
**Rationale:** [Why this model over alternatives; fit to market, product, channel]

### Tier Architecture

**Tier 1: [Name]**
- **Target segment:** [Who is this for]
- **Price:** $[X]/month or $[Y]/year
- **Key features:**
  - [Feature A]
  - [Feature B]
  - [Support: Email]
- **Limits:**
  - [Value metric]: [X] units
  - [Feature gaps]: [Upgrade for X]
- **Positioning:** [How is this tier different]

**Tier 2: [Name]**
[Same structure]

**Tier 3/Enterprise**
[Same structure]

### Pricing Table

| Feature | [Tier 1] | [Tier 2] | [Tier 3] | Enterprise |
|---------|----------|----------|----------|-----------|
| Price | $X | $Y | $Z | Custom |
| [Feature A] | ✓ | ✓ | ✓ | ✓ |
| [Feature B] | — | ✓ | ✓ | ✓ |
| [Value metric] limit | X | Y | Z | Unlimited |
| Support | Email | Priority | Phone | Dedicated |

---

## Price Point Justification

### Value-Based Approach
- **Customer value:** [What do they save/earn? $X/year]
- **Willingness to pay:** [From research: $X/month typical]
- **Value capture:** [We claim Y% of value delivered]
- **Derived price:** $[Z]/month

**Research supporting this:**
▲ [Assumption 1: WTP survey results]
▲ [Assumption 2: Customer interview insights]

### Competitive Approach
| Competitor | Price | Features | Our positioning |
|-----------|-------|----------|-----------------|
| A | $[X] | [Features] | [Better / Same / Cheaper] |
| B | $[Y] | [Features] | [Better / Same / Cheaper] |
| **Our price:** | **$[Z]** | [Our features] | [Rationale] |

### Final Price Points
- **Tier 1:** $X/month | $X × 10/year (20% annual discount)
- **Tier 2:** $Y/month | $Y × 10/year
- **Tier 3:** $Z/month or annual contract
- **Rationale:** [Why these specific numbers]

---

## Price Sensitivity Analysis

▲ Assumptions about price sensitivity:
- [Segment A] is price-sensitive (±10-15% acceptable range)
- [Segment B] is value-sensitive (price secondary if value clear)
- [Segment C] will negotiate (expect 10-20% discounts)

---

## Financial Projections

### Unit Economics by Tier

| Metric | Tier 1 | Tier 2 | Tier 3 | Blended |
|--------|--------|--------|--------|---------|
| **Adoption (% of new users)** | 40% | 50% | 10% | 100% |
| **Monthly price** | $X | $Y | $Z | $[Blended] |
| **Monthly ARPU** | | | | $[Amount] |
| **Gross margin** | 75% | 80% | 85% | 80% |
| **CAC payback (months)** | [X] | [Y] | [Z] | [Blended] |
| **12-month ARPU** | | | | $[Amount] |

### Revenue Impact Scenarios

**Scenario A: Conservative (70% free-to-paid conversion)**
- Free users (month 1): 10,000
- Paying users: 7,000
- Tier mix: 40% Tier 1, 50% Tier 2, 10% Tier 3
- Blended ARPU: $[Amount]
- Month 1 revenue: $[Amount]

**Scenario B: Base case (80% conversion)**
[Same structure, more optimistic assumptions]

**Scenario C: Upside (90% conversion + upsells)**
[Same structure, expansion revenue included]

---

## Implementation & Launch

### Rollout Approach
- **Existing customers:** [How will pricing change apply? Grandfather? Transition?]
- **New customers:** [All new cohorts on new pricing? Gradual rollout?]
- **Grandfathering:** [Legacy pricing duration? Conditions?]
- **Communication:** [How will you announce? Timing? Message?]

### Pricing Tests (if new pricing)
- **Test segment:** [Which users/cohort?]
- **Control vs. experiment:** [Percentage to new pricing?]
- **Success metrics:** [Conversion rate, ARPU, churn]
- **Timeline:** [Test duration? Decision point?]

---

## Assumptions & Constraints

▲ Key assumptions:
- [Assumption 1 - how to validate]
- [Assumption 2 - how to validate]
- [Assumption 3 - how to validate]

**Constraints:**
- [Competitive pressure limits pricing to $X ceiling]
- [Cost structure requires minimum $Y margin]
- [Regulatory/legal constraints]

---

## Risks & Open Questions

**Risks:**
- Competitor undercuts pricing; may need rapid response
- Actual willingness to pay is lower than survey indicated
- Churn increases at higher price points
- Low enterprise adoption (enterprise tier underperforms)

**Mitigations:**
- [Mitigation for each risk]

**Open Questions:**
- How price-sensitive are different segments? (Need cohort analysis)
- Will customers upgrade or switch to alternatives?
- What's the actual willingness to pay? (Need data)
- How will pricing affect channel mix? (Paid vs. organic)

---

## Next 2 Actions
1. [Validate pricing with [X customers / survey]] (Owner: ?, Timeline: 1 week)
2. [Run pricing test with [segment] at $X/month]] (Owner: ?, Timeline: 2 weeks)

**Confidence Level:** [High / Medium / Low]
```

---

## Visual Output
- **Value metric comparison table:** Candidates with pros/cons
- **Tier comparison chart:** Features and prices side-by-side
- **Price justification visual:** WTP research, competitive benchmark, value-derived
- **Financial projection chart:** Revenue by tier across scenarios
- **Pricing page design:** How tiers will appear to customers

---

## Output Conventions
- Mark assumptions with ▲
- Use actual numbers where available; estimates with ranges otherwise
- All prices should be market-friendly (99, 199, 999, not 100, 200, 1000)
- End with: Implementation approach, Assumptions, Risks & Open Questions, Next 2 Actions

---

## Vault Integration
**Read before generating:**
- `PM-Knowledge-Base/06-Growth/monetization-strategy.md`
- `claude-skills/monetization/references/prompts.md`

**Save output to:** `papaya/projects/[project]/strategy/` or `knowledge/graph/product-craft/monetization/`

**Required frontmatter:**
```yaml
type: output
skill: pricing-strategy
tags: [monetization, pricing, value-metrics, tiers]
project: [papaya-project-if-applicable]
```

**Link back to:** `[[papaya/_moc-papaya]]`, `[[PM-Knowledge-Base/06-Growth/monetization-strategy]]`
