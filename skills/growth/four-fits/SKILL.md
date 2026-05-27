---
name: four-fits
description: |
  Assess monetization model viability using Four Fits framework: Model-Market Fit, Model-Product Fit, Model-Channel Fit, Pricing Fit. Evaluates whether monetization model can sustain growth; identifies gaps in model design or market fit.
  TRIGGERS: "Should we change our pricing model?", "Evaluate monetization fit", "Why isn't this model working?", "Subscription vs usage-based", "Is our pricing sustainable?"
topic: growth
subtopic: monetization
output: Four Fits assessment with scoring matrix, viability verdict (go/conditional/pivot), and model optimization plan
kb-source: PM-Knowledge-Base/06-Growth/monetization-strategy.md
---

# Four Fits Monetization Assessment

> **One-liner**: Systematically evaluate monetization model across Market, Product, Channel, and Pricing dimensions; identify gaps blocking sustainable revenue growth.

---

## When to Use
- **Model evaluation:** Considering new monetization model; need to validate it works
- **Model pivot:** Current model underperforming; considering subscription → usage-based or freemium → premium
- **Scaling validation:** Model works at $X ARR; need to verify it scales to $10M ARR
- **Segment-specific:** Different segments might need different models (freemium for SMB, sales for enterprise)

---

## Required Inputs
- Current monetization model & pricing (if any)
- Customer willingness to pay research (surveys, interviews, or estimates)
- Market/competitive pricing benchmarks
- Product feature set & ability to meter usage
- Acquisition channels & their CAC/ROAS
- Current metrics (ARPU, churn, LTV, payback, NRR)

---

## The Framework

### Fit 1: Model-Market Fit
**Question:** Is the market willing to pay for this model at this price?

**Assessment criteria:**

**Willingness to Pay (WTP):**
- Survey: "If this feature set cost $X/month, would you pay?" (>40% yes = green)
- Competitive pricing: What do alternatives cost?
- Economic value: How much value does customer derive? (savings, productivity gains)
- Market segment: Enterprise (high WTP) vs. SMB (medium) vs. consumer (low)

**Budget and Purchase Authority:**
- Who decides to buy? (individual, manager, C-suite, procurement)
- How long is sales cycle? (hours for self-serve, weeks/months for enterprise)
- Is there a budget line item? (yes = already thinking about this category)

**Market perception:**
- Do customers see this as a "nice to have" or "must have"?
- Are they currently paying for alternatives?
- Would they be willing to switch from free?

**Model-Market alignment:**
| Model | Market Fit Signal |
|-------|-------------------|
| **Subscription** | High WTP; recurring value; budget allocated |
| **Freemium** | Low-Medium WTP; willingness to try free; upgrade path clear |
| **Usage-based** | WTP scales with usage; high-variance customer value |
| **Transactional** | High frequency; low decision friction; proven monetization model |
| **Ad-supported** | Large audience; engagement high; WTP for premium exists |

**Diagnostic:**
- ▲ Run freemium test: If free tier adoption >20% and free-to-paid >0.5%, strong WTP signal
- ▲ Conduct pricing survey: 20 target customers, Gabor-Granger methodology
- ▲ Run founder sales: Early customers indicate WTP level

**Scoring:**
- **5/5 (Excellent):** Market proven willing to pay; clear budget; alternatives exist at higher price
- **3-4/5 (Good):** Market somewhat willing; budget exists; pricing competitive
- **2-3/5 (Moderate):** Market skeptical of paying; budget unclear; alternatives cheaper
- **<2/5 (Poor):** "Should be free"; no budget; low WTP; strong free alternative

---

### Fit 2: Model-Product Fit
**Question:** Does the product architecture support this monetization model?

**Assessment criteria:**

**Core retention metric:**
- High-frequency core action needed for subscription (1-2x/week minimum)
- Freemium needs clear free/paid feature separation
- Usage-based needs measurable usage metering

**Feature set:**
- Essential features must be accessible (free or low-cost tier)
- Premium features solve higher-order problems (teams, advanced, integrations)
- Can you gate features without breaking core value?

**Upgrade path clarity:**
- Is there a natural moment when user hits limit?
- Slack: "Message history limit" → upgrade
- Figma: "3-file limit" → upgrade
- Dropbox: "2GB storage limit" → upgrade

**Scaling cost:**
- Subscription: Low marginal cost; scales well
- Usage-based: Cost must scale linearly with usage
- Ad-supported: Requires large audience + engagement

**Data infrastructure:**
- Can you track usage per customer? (required for usage-based)
- Can you meter and bill reliably?
- Can you prevent gaming of usage metric?

**Diagnostic:**
- ▲ Check if core action frequency supports subscription (histogram data)
- ▲ Test feature gating: Can you limit premium features without breaking free experience?
- ▲ Assess metering capability: Is usage easy to track and bill?

**Scoring:**
- **5/5 (Excellent):** Clear upgrade moment; premium features valuable; core retention strong
- **3-4/5 (Good):** Upgrade path exists; most premium features valuable; retention adequate
- **2-3/5 (Moderate):** Upgrade moment unclear; some premium features; retention mediocre
- **<2/5 (Poor):** No upgrade trigger; hard to separate free/paid; low retention

---

### Fit 3: Model-Channel Fit
**Question:** Do your acquisition channels support this model's CAC/payback requirements?

**Assessment criteria:**

**CAC ↔ Payback alignment:**
| Channel | Typical CAC | Payback Requirement |
|---------|-----------|-------------------|
| **Viral/Organic** | $0-50 | Any (minimal CAC) |
| **Content/SEO** | $50-200 | 6-12 months |
| **Paid ads** | $100-500 | 6-12 months |
| **Sales** | $1-5k | 12-24 months |

**Payback calculation:**
```
Payback (months) = CAC / (Monthly ARPU × Gross Margin %)

If CAC=$300, ARPU=$50, GM=75%:
Payback = $300 / ($50 × 0.75) = 8 months ✓
```

**Customer quality:**
- Does channel attract high-quality customers (low churn)?
- Do customers stick (high retention)? Or high churn requiring constant acquisition?

**Channel saturation:**
- Can you scale this channel 12+ months? Or does it saturate in 6?
- Viral: Low saturation (network effects)
- Paid: High saturation (CPM inflation)
- Sales: Medium saturation (rep productivity)

**Distribution fit:**
- Self-serve products need low-CAC channels (viral, organic, paid)
- Enterprise products need sales (CAC justifiable with high ACV)
- Freemium needs multi-channel (viral + paid + content)

**Diagnostic:**
- ▲ Calculate payback for each current channel
- ▲ Estimate customer lifetime retention by channel
- ▲ Project channel saturation timeline

**Scoring:**
- **5/5 (Excellent):** Payback <6 months; channel scales 12+ months; high retention
- **3-4/5 (Good):** Payback 6-12 months; channel sustainable 12+ months
- **2-3/5 (Moderate):** Payback 12-18 months; channel scales slower
- **<2/5 (Poor):** Payback >18 months; channel saturates <6 months

---

### Fit 4: Pricing Fit
**Question:** Can you price this model based on customer value perception?

**Assessment criteria:**

**Value metric selection:**
- Does metric correlate with customer value? (Slack: seats; Figma: editors; AWS: compute)
- Is metric easy to understand and explain?
- Does customer perceive fairness in pricing?
- Can pricing be gamed? (e.g., creating dummy accounts to avoid overage)

**Pricing structure:**
- Flat: Simple but leaves money on table
- Tiered: Segment by value; most flexible
- Usage-based: Perfect value alignment; unpredictable for customer
- Value-based: Rare; requires deep value quantification

**Price anchoring:**
- Research WTP: What would customer pay?
- Benchmark: What do competitors charge?
- Value: How much value does customer get? (price = 20-30% of value)

**Price tolerance by segment:**
- Enterprise: Higher WTP; complex needs
- Mid-market: Medium WTP; standard features
- SMB: Low WTP; price-sensitive

**Diagnostic:**
- ▲ Conduct willingness-to-pay survey
- ▲ Benchmark 3-5 competitors
- ▲ Calculate economic value per use case
- ▲ Test price elasticity (A/B test different prices)

**Scoring:**
- **5/5 (Excellent):** WTP research done; pricing benchmarked; value-justified; customer perceive fairness
- **3-4/5 (Good):** WTP estimated; pricing competitive; reasonable value alignment
- **2-3/5 (Moderate):** Limited WTP data; pricing vs. alternatives unclear
- **<2/5 (Poor):** No WTP validation; pricing feels arbitrary; customers perceive overpricing

---

## Overall Four Fits Scoring Matrix

```
| Dimension | Score | Weight | Weighted |
|-----------|-------|--------|----------|
| Model-Market Fit | X/5 | 25% | |
| Model-Product Fit | X/5 | 25% | |
| Model-Channel Fit | X/5 | 25% | |
| Pricing Fit | X/5 | 25% | |
| **Average** | | | **X/5** |
```

**Viability threshold:**
- **3.5+ (Green):** Go with model; minor optimizations
- **2.5-3.5 (Yellow):** Conditional; need to address gaps before scaling
- **<2.5 (Red):** Model needs significant revision or pivot

---

## Output Template

```markdown
# Four Fits Monetization Assessment: [Product Name]

## Executive Summary
[Viability verdict: Go / Conditional / Pivot. One-paragraph rationale.]

## Current Monetization Model
- **Model type:** [Subscription / Freemium / Usage-based / Transactional / Ad-supported]
- **Price points:** [Tier 1: $X, Tier 2: $Y, etc.]
- **Monthly ARPU:** $[amount]
- **Annual LTV:** $[amount] (assumes [churn])
- **Payback period:** [X months]

---

## Fit 1: Model-Market Fit (Score: X/5)

### Assessment
- **Willingness to Pay:** [High / Medium / Low - with evidence]
- **Budget existence:** [Yes / No / Unclear]
- **Market perception:** ["Must have" / "Nice to have" / "Should be free"]
- **Competitive pricing:** [Alternatives cost $X/month]

### Evidence
▲ [Assumption 1 - validation method]
▲ [Assumption 2 - validation method]

### Fit Verdict
[Green / Yellow / Red] - [Explanation]

### Optimization (if Yellow/Red)
- [Action 1: Increase WTP through value communication]
- [Action 2: Target higher-WTP segment]

---

## Fit 2: Model-Product Fit (Score: X/5)

### Assessment
- **Core retention metric:** [Core action frequency - X/week or X/month]
- **Free/Paid separation:** [Clear / Somewhat clear / Unclear]
- **Upgrade trigger:** [Natural moment when user hits limit? Yes / No]
- **Scaling cost:** [Low / Medium / High]

### Feature Gate Analysis
| Feature | Free | Paid | Rationale |
|---------|------|------|-----------|
| [Core feature] | ✓ | ✓ | [Why in free] |
| [Premium feature] | — | ✓ | [Justifies upgrade] |

### Fit Verdict
[Green / Yellow / Red] - [Explanation]

### Optimization (if Yellow/Red)
- [Action 1: Add natural upgrade trigger]
- [Action 2: Improve feature separation]

---

## Fit 3: Model-Channel Fit (Score: X/5)

### Assessment
**Primary channel: [Channel name]**
- **CAC:** $[amount]
- **Payback period:** [X months]
- **LTV:CAC ratio:** [X:1]
- **Scaling runway:** [12+ months / 6-12 months / <6 months]

**Channel comparison:**
| Channel | CAC | Payback | Scaling | Status |
|---------|-----|---------|---------|--------|
| [Channel 1] | | | | |
| [Channel 2] | | | | |

### Fit Verdict
[Green / Yellow / Red] - [Explanation]

### Optimization (if Yellow/Red)
- [Action 1: Reduce CAC through better targeting]
- [Action 2: Diversify channels to reduce saturation risk]

---

## Fit 4: Pricing Fit (Score: X/5)

### Value Metric
**Selected:** [Metric - e.g., "seats", "compute hours", "storage"]
**Rationale:** [Why this metric captures customer value]
**Gaming risk:** [Low / Medium / High - and mitigation if medium/high]

### Price Anchoring
**Willingness to Pay:** [From research: $X/month typical range]
**Competitive:**
- Competitor A: $[price]
- Competitor B: $[price]

**Economic Value:**
- Customer saves [X hours/week] = $[value/month]
- Our price captures [X%] of value ✓

### Pricing Structure
| Tier | Price | Target Customer | Value Prop |
|------|-------|-----------------|-----------|
| [Tier 1] | $[X]/month | [Segment] | [What's included] |
| [Tier 2] | $[Y]/month | [Segment] | [What's included] |

### Fit Verdict
[Green / Yellow / Red] - [Explanation]

### Optimization (if Yellow/Red)
- [Action 1: Conduct pricing survey with 50+ customers]
- [Action 2: A/B test price increase]

---

## Overall Four Fits Score

| Fit | Score | Verdict |
|-----|-------|---------|
| Model-Market | X/5 | [G/Y/R] |
| Model-Product | X/5 | [G/Y/R] |
| Model-Channel | X/5 | [G/Y/R] |
| Pricing | X/5 | [G/Y/R] |
| **Average** | **X/5** | **[Go/Conditional/Pivot]** |

---

## Viability Recommendation

[Go / Conditional / Pivot] because [1-2 sentence rationale]

---

## Model-Specific Optimization Plan

### If Go:
- [ ] Scale primary channel per plan
- [ ] Monitor payback period (target: maintain <12 months)
- [ ] Track NRR (target: >100%)

### If Conditional:
- [ ] Address 1-2 biggest fit gaps (e.g., improve product-channel fit via LTV increase)
- [ ] Run experiments to validate improvements
- [ ] Re-assess in [X months]

### If Pivot:
- [ ] Evaluate alternative models:
  - [Model 2] (rationale, fit assessment)
  - [Model 3] (rationale, fit assessment)
- [ ] Recommend: [Model X] as more viable

---

## Risks & Mitigations
▲ [Risk]: [Assumption], Mitigation: [Action]

## Open Questions
- [Can we improve ARPU to strengthen Model-Market fit?]
- [What's the actual willingness to pay by segment?]

## Next 2 Actions
1. [Validate biggest gap with research/experiment] (Owner: ?, Timeline: ?)
2. [If go: implement pricing monitoring dashboard] (Owner: ?, Timeline: ?)

**Confidence Level:** [High / Medium / Low]
```

---

## Visual Output
- **Four Fits scorecard:** 1-5 score per dimension with green/yellow/red status
- **Feature gate matrix:** Which features free vs paid; justification for each
- **Unit economics table:** CAC, payback, LTV:CAC by channel and segment
- **Pricing framework:** Value metric, structure, and price points by segment

---

## Output Conventions
- Mark assumptions with ▲
- Use 1-5 scoring with clear go/no-go thresholds
- Include actual metrics where available; estimates otherwise
- End with: Overall viability verdict, Gaps to address, Risks & Mitigations, Next 2 Actions

---

## Vault Integration
**Read before generating:**
- `PM-Knowledge-Base/06-Growth/monetization-strategy.md`

**Save output to:** `papaya/projects/[project]/strategy/` or `knowledge/graph/product-craft/monetization/`

**Required frontmatter:**
```yaml
type: output
skill: four-fits
tags: [monetization, pricing, model-fit, unit-economics]
project: [papaya-project-if-applicable]
```

**Link back to:** `[[papaya/_moc-papaya]]`, `[[PM-Knowledge-Base/06-Growth/monetization-strategy]]`
