---
title: Business Models & Unit Economics
tags: [growth, business-models, unit-economics, cac, ltv, pricing, uxcel]
sources: [UXCEL Product Management Course - Business & Technical Fundamentals]
last_updated: 2026-03-31
aliases: ["sustainable growth requires LTV to CAC ratio of at least 3 to 1"]
---

# Business Models & Unit Economics

A product without a viable business model is a hobby. Unit economics determine whether growth creates value or accelerates losses.

## Business Model Canvas

The Business Model Canvas (Osterwalder) maps nine building blocks of a business:

| Block | Question It Answers |
|-------|-------------------|
| **Value Proposition** | What unique value do we deliver? |
| **Customer Segments** | Who are our most important customers? |
| **Channels** | How do we reach our customers? |
| **Customer Relationships** | What relationship does each segment expect? |
| **Revenue Streams** | How does each segment pay? |
| **Key Resources** | What assets are essential? |
| **Key Activities** | What must we do well? |
| **Key Partners** | Who are our critical partners/suppliers? |
| **Cost Structure** | What are the biggest cost drivers? |

### How to Use the Canvas

1. Fill out current state (as-is)
2. Identify weakest blocks (where assumptions are untested)
3. Design experiments to validate weak blocks
4. Map competitors on the same canvas to find differentiation gaps

---

## Business Model Patterns

| Pattern | Revenue Mechanism | Example | Key Risk |
|---------|------------------|---------|----------|
| **Subscription** | Recurring fee for access | Netflix, Spotify | Churn kills compounding |
| **Marketplace** | Take rate on transactions | Uber, Airbnb | Chicken-and-egg supply/demand |
| **Freemium** | Free tier + paid upgrades | Slack, Dropbox | Low conversion rate |
| **SaaS** | Per-seat or usage-based | Salesforce, AWS | High CAC, long payback |
| **E-commerce** | Product sales | Amazon, Shopify stores | Margin pressure, logistics |
| **Advertising** | Attention monetization | Google, Meta | User experience vs ad load |
| **Hybrid** | Multiple revenue streams | Apple (hardware + services) | Complexity |
| **Tournament/Rake** | Fee per transaction/entry | Papaya Gaming, PokerStars | Regulatory, player liquidity |

### Network Effects

Network effects occur when each additional user makes the product more valuable for all users.

**Types:**
- **Direct**: More users = more value (WhatsApp, phone network)
- **Indirect**: More users on one side = more value on another (marketplace)
- **Data**: More usage = better product via data/ML (Google, Netflix recommendations)
- **Platform**: More developers = more apps = more users (iOS, Android)

**Assessment questions:**
- Does adding a user make the product better for existing users?
- Is there a critical mass threshold?
- Can competitors replicate the network effect?

---

## Unit Economics

### Core Metrics

#### Customer Acquisition Cost (CAC)
```
CAC = Total Acquisition Spend / New Customers Acquired

Include: Marketing spend, sales salaries, tools, creative costs
Exclude: Product development, infrastructure
```

Calculate CAC **by channel** — blended CAC hides channel-specific problems.

#### Customer Lifetime Value (LTV)
```
LTV = ARPU × Gross Margin × Average Customer Lifespan

Where:
- ARPU = Average Revenue Per User (monthly)
- Gross Margin = (Revenue - COGS) / Revenue
- Lifespan = 1 / Monthly Churn Rate
```

**Alternative formula for subscription:**
```
LTV = (Monthly ARPU × Gross Margin) / Monthly Churn Rate
```

#### LTV:CAC Ratio

| Ratio | Interpretation |
|-------|---------------|
| < 1:1 | Losing money on every customer — unsustainable |
| 1:1 – 2:1 | Marginal — growth depletes capital |
| **3:1** | **Healthy benchmark** — sustainable growth |
| > 5:1 | May be under-investing in growth |

#### Payback Period
```
Payback Period = CAC / (Monthly ARPU × Gross Margin)
```

| Payback | Interpretation |
|---------|---------------|
| < 6 months | Excellent — fast capital recycling |
| 6–12 months | Good — typical for SaaS |
| 12–18 months | Acceptable — needs strong retention |
| > 18 months | Risky — requires deep pockets |

### Revenue Metrics

| Metric | Formula | Use |
|--------|---------|-----|
| **ARPU** | Revenue / All Users | Overall monetization efficiency |
| **ARPPU** | Revenue / Paying Users | Paying user value |
| **MRR** | Monthly Recurring Revenue | SaaS health |
| **ARR** | MRR × 12 | Annual run rate |
| **GRR** | (Start MRR - Churn) / Start MRR | Revenue retention (excl. expansion) |
| **NRR** | (Start MRR - Churn + Expansion) / Start MRR | Revenue retention (incl. expansion) |

### Burn Rate & Runway

```
Monthly Burn Rate = Monthly Expenses - Monthly Revenue
Runway (months) = Cash on Hand / Monthly Burn Rate
```

---

## Sensitivity Analysis

Identify which variable has the most leverage on LTV:CAC:

| Variable | Base Case | +10% Change | LTV:CAC Impact |
|----------|-----------|-------------|----------------|
| ARPU | $X | $X × 1.1 | [Calculate] |
| Churn Rate | Y% | Y% × 0.9 | [Calculate] |
| CAC | $Z | $Z × 0.9 | [Calculate] |
| Gross Margin | W% | W% × 1.1 | [Calculate] |

The variable with the largest impact on LTV:CAC is your highest-leverage optimization target.

---

## Unit Economics by Business Model

### Subscription/SaaS
- Focus: Churn reduction → increases lifespan → increases LTV
- Key lever: NRR > 100% (expansion revenue exceeds churn)

### Marketplace
- Focus: Take rate × GMV
- Key lever: Liquidity (enough supply and demand to match efficiently)

### Freemium
- Focus: Free-to-paid conversion rate
- Key lever: Value gap between free and paid tiers

### Tournament/Rake (Papaya context)
- Focus: Rake per tournament × tournaments per user × user lifespan
- Key lever: Player liquidity (enough players for matchmaking at every skill/stake level)

---

## Key Takeaways

1. Business Model Canvas forces you to examine all nine blocks, not just revenue
2. Network effects are the strongest moat — assess which type applies
3. LTV:CAC ≥ 3:1 is the benchmark; below 1:1 is unsustainable
4. Always calculate CAC by channel, not blended
5. Payback period matters as much as LTV:CAC (cash flow vs profitability)
6. Sensitivity analysis reveals your highest-leverage optimization target

---

## Cross-References

- [[growth-models]] — How unit economics feed into growth model projections
- [[monetization-strategy]] — Pricing and monetization strategy (Four Fits framework)
- [[acquisition-loops]] — How different loops affect CAC
- [[plg-playbook]] — Unit economics in product-led growth context

## Related

→ [[knowledge/graph/product-craft/_moc-product-craft|Product Craft]]
