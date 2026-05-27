---
name: channel-model-fit
description: |
  Assess alignment between acquisition channel, product, and monetization model. Evaluates fit across CAC, payback period, LTV, and channel saturation. Use when deciding which channels to invest in, validating that channel economics are sustainable, or understanding why a channel underperforms.
  TRIGGERS: "Should we invest in this channel?", "Channel-model fit assessment", "Why is payback so long?", "Which channel should scale first?"
topic: growth
subtopic: acquisition
output: Channel-model fit scorecard with viability verdict, unit economics analysis, and investment recommendations
kb-source: PM-Knowledge-Base/06-Growth/acquisition-loops.md, PM-Knowledge-Base/06-Growth/monetization-strategy.md
---

# Channel-Model Fit Assessment

> **One-liner**: Validate that a channel's CAC, payback, and LTV economics align with your monetization model; identify sustainability risks.

---

## When to Use
- **Channel investment decision:** Considering new acquisition channel; need to know if math works
- **Payback period analysis:** Channel CAC is high; validate if it's sustainable given monetization
- **Model-channel mismatch:** Suspecting channel economics don't support growth rate; want evidence
- **Scaling validation:** Channel working at $X spend; can we scale to $Y spend profitably?

---

## Required Inputs
- Current monetization model & pricing
- Customer LTV & revenue metrics (ARPU, payback baseline, churn)
- Channel details: CAC estimate, customer volume, quality signals
- Comparable channel data (if available)
- Growth targets & constraints

---

## The Framework

### Three Fit Dimensions

#### Dimension 1: CAC ↔ Payback Period Fit
**Question:** Can we recover CAC fast enough to reinvest?

**Calculation:**
```
Payback Period (months) = CAC / (Monthly ARPU × Gross Margin %)

Example:
CAC: $300
Monthly ARPU: $50
Gross margin: 75%
Payback = $300 / ($50 × 0.75) = 8 months
```

**Healthy ranges:**
- **Viral/Organic:** Payback < 3 months (minimal CAC, fast loops)
- **Content/SEO:** Payback 6-12 months (medium CAC, long tail)
- **Paid:** Payback 6-12 months (high CAC, faster than sales)
- **Sales:** Payback 12-24 months (very high CAC, long cycle)

**Red flags:**
- Payback > 24 months (ties up cash, slow reinvestment)
- Payback < 1 month (indicates artificially low CAC or high ARPU)

**Optimization levers:**
- Reduce CAC (cheaper channel or better targeting)
- Increase ARPU (higher pricing or upsell)
- Increase gross margin (reduce COGS)

---

#### Dimension 2: LTV ↔ CAC Ratio Fit
**Question:** Does LTV justify the CAC?

**Calculation:**
```
LTV:CAC Ratio = LTV / CAC

Healthy target: 3:1 or higher

Example:
LTV = $1,500 (annual ARPU × avg customer lifetime)
CAC = $300
Ratio = $1,500 / $300 = 5:1 ✓ (excellent)

vs.
CAC = $600
Ratio = $1,500 / $600 = 2.5:1 ✗ (concerning)
```

**Interpretation:**
- 5:1+ = Exceptional (high reinvestment capacity)
- 3:1 to 5:1 = Healthy (sustainable growth)
- 2:1 to 3:1 = Acceptable (tight; monitor churn)
- <2:1 = Concerning (unsustainable)

**By channel benchmark:**
| Channel | Typical LTV:CAC |
|---------|-----------------|
| Viral/Organic | 10:1+ |
| Content | 4:1 to 8:1 |
| Paid | 3:1 to 6:1 |
| Sales | 5:1+ (must be, given high CAC) |

---

#### Dimension 3: Channel Saturation & Scaling Limits
**Question:** How close is this channel to saturation? Can we scale?

**Saturation dynamics:**
- **Early stage (Month 0-6):** Channel efficiency improves; CAC drops, ROAS rises
- **Scaling (Month 6-18):** Increase spend linearly; CAC stays stable
- **Saturation (Month 18+):** CPM/CPC inflation; CAC rises 20-50%; ROAS declines

**Diagnostic signals:**
- ▲ **CPM/CPC increasing:** Audience shrinking (saturation)
- ▲ **CAC increasing month-over-month:** Likely hitting ceiling
- ▲ **ROAS declining while spend constant:** Diminishing returns

**Scaling capacity estimate:**
```
Sustainable monthly spend = (Monthly revenue × % to reinvest) / CAC

Example:
Monthly revenue: $500k
Reinvestment %: 30%
CAC: $300
Sustainable spend = ($500k × 0.30) / $300 = $500/month (for this channel)

This channel can absorb ~$500 monthly spend before saturation signals appear
```

---

### Channel-Model Fit Matrix

|  | **Viral (K > 0.5)** | **Content** | **Paid (ROAS > 2)** | **Sales (ACV > $50k)** |
|---|---|---|---|---|
| **Best for model:** | Freemium, low-price sub | SMB SaaS, enterprise thought leadership | Mid-market SaaS, high ROAS products | Enterprise, complex products |
| **Typical CAC** | $0-50 | $50-200 | $100-500 | $1-5k |
| **Typical payback** | 1-3 months | 6-12 months | 6-12 months | 12-24 months |
| **Typical LTV:CAC** | 10:1+ | 5:1+ | 3:1+ | 5:1+ |
| **Scaling risk** | Low (network effects) | Medium (content quality) | High (CPM inflation) | Low (rep productivity) |
| **Defensibility** | High (viral lock-in) | High (brand, content moat) | Low (competitive) | Medium (sales team) |

**Fit assessment:**
- **Green (Fit):** CAC sustainable, LTV:CAC ≥ 3, can scale 12+ months
- **Yellow (Conditional):** CAC borderline, LTV:CAC 2-3, scaling runway 6-12 months
- **Red (Poor fit):** CAC unsustainable, LTV:CAC < 2, scaling runway < 6 months

---

## Channel Selection Framework

**For each candidate channel, answer:**

1. **Does payback align with reinvestment capacity?**
   - If payback > 12 months: Only viable if company has external funding or very high LTV

2. **Does LTV:CAC ratio meet threshold?**
   - If ratio < 2.5: High risk; focus on improving ARPU or churn first

3. **Can we scale this channel for 12+ months?**
   - If saturation appears in 6 months: Need to build second channel in parallel

4. **Does channel quality match brand?**
   - High-CAC channel should deliver high-quality customers (lower churn)

5. **What's the competitive pressure?**
   - If 5+ competitors bidding on same audience: Expect CPM inflation → CAC increase

---

## Output Template

```markdown
# Channel-Model Fit Assessment: [Product Name]

## Executive Summary
[Which channels are viable? Recommended investment strategy? Timeline?]

## Current Monetization Model
- **Pricing:** [Model type + price points]
- **Monthly ARPU:** $[amount]
- **Gross Margin:** [%]
- **Annual LTV:** $[amount] (assumes [churn rate])

## Channel 1: [Channel Name]

### Unit Economics
| Metric | Value | Target | Status |
|--------|-------|--------|--------|
| CAC | $[amount] | <$[limit] | ✓/⚠/✗ |
| Payback Period | [X months] | <12 months | ✓/⚠/✗ |
| LTV:CAC Ratio | [X:1] | ≥3:1 | ✓/⚠/✗ |
| ROAS (if paid) | [X:1] | ≥2:1 | ✓/⚠/✗ |

### Fit Assessment
**CAC ↔ Payback:** [Sustainable / Borderline / Unsustainable]
- Payback [X months] allows reinvestment of $[Y/month]

**LTV ↔ CAC:** [Healthy / Acceptable / Concerning]
- Ratio of [X:1] indicates [reinvestment capacity]

**Saturation Risk:** [Low / Medium / High]
- Current CPM/spend trend: [Stable / Increasing / Declining]
- Scaling runway: [12+ months / 6-12 months / <6 months]

### Viability Verdict
- [ ] Green (Recommended investment)
- [ ] Yellow (Conditional; monitor or improve metrics)
- [ ] Red (High risk; needs model improvement)

### Optimization Levers (if Yellow/Red)
1. [Reduce CAC by X%] → Payback improves to [Y months]
2. [Increase ARPU by X%] → LTV:CAC improves to [Y:1]
3. [Reduce COGS by X%] → Gross margin improves, payback shortens

## Channel 2-4: [Additional Channels]
[Same structure as Channel 1]

## Portfolio Recommendation
**Primary (70%):** [Channel with best fit + highest scale potential]
**Secondary (20%):** [Emerging channel to reduce saturation risk]
**Exploratory (10%):** [Unproven channel]

**Timeline:**
- Months 1-6: [Channel strategy]
- Months 7-12: [Scaling + secondary channel validation]

## Risks & Mitigations
▲ [Risk]: [Assumption], Mitigation: [Action]

## Open Questions
- Can we improve ARPU to strengthen payback?
- What's the market CAC ceiling for our target segment?
- How will competitive CPM inflation affect payback?

## Next 2 Actions
1. [Validate CAC estimate with real data] (Owner: ?, Timeline: ?)
2. [Run pilot with scaling spend plan] (Owner: ?, Timeline: ?)

**Confidence Level:** [High / Medium / Low]
```

---

## Visual Output
- **Fit scorecard:** Green/Yellow/Red status per channel across all three dimensions
- **Unit economics table:** CAC, payback, LTV:CAC, ROAS side-by-side
- **Scaling runway chart:** Months to saturation per channel
- **Portfolio allocation:** Pie chart showing 70/20/10 split

---

## Output Conventions
- Mark assumptions with ▲
- Use actual numbers where available; ranges/estimates otherwise
- Always include payback period and LTV:CAC
- End with: Viability verdict, Optimization levers, Risks & Open Questions, Next 2 Actions

---

## Vault Integration
**Read before generating:**
- `PM-Knowledge-Base/06-Growth/acquisition-loops.md` (Channel dynamics)
- `PM-Knowledge-Base/06-Growth/monetization-strategy.md` (LTV, ARPU)

**Save output to:** `papaya/projects/[project]/strategy/` or `knowledge/graph/product-craft/growth/`

**Required frontmatter:**
```yaml
type: output
skill: channel-model-fit
tags: [growth, acquisition, unit-economics, channels]
project: [papaya-project-if-applicable]
```

**Link back to:** `[[papaya/_moc-papaya]]`, `[[PM-Knowledge-Base/06-Growth/acquisition-loops]]`
