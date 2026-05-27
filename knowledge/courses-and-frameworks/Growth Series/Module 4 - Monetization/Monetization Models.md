# Monetization Models

Module: [[Growth Series/Module 4 - Monetization]]
Course: [[Growth Series]]

---

How to select and optimize a monetization model that captures value in proportion to what users receive.

---

## Pricing Model Selection

The right monetization model depends on three factors: how users experience value, how value scales with usage, and how competitive the market is.

**Subscription (flat rate)**
- User pays a fixed amount per period regardless of usage
- Works when: value is consistent and ongoing, switching costs are high, usage is hard to meter
- Risk: low-usage users feel they overpay; high-usage users feel they underpay
- Examples: Netflix, Spotify, most horizontal SaaS

**Usage-based (consumption)**
- User pays in proportion to what they use
- Works when: value is highly variable across users, usage is easily measurable, the product has strong retention (so variable revenue is predictable in aggregate)
- Risk: unpredictable revenue, churn spikes during low-usage periods
- Examples: AWS, Twilio, Snowflake

**Freemium**
- Core product is free; premium features or capacity are paid
- Works when: free tier drives network effects or content loops that make the paid tier more valuable, or free tier is a genuine acquisition channel (word of mouth, viral spread)
- Risk: most freemium products have conversion rates below 5%; free tier can cannibalize paid
- The free/paid line is the critical design decision — see below

**Transactional**
- User pays per transaction or outcome
- Works when: the product is used for discrete, high-value actions
- Examples: Stripe, Shopify payments, real estate platforms
- Risk: revenue is lumpy; users optimize to minimize transactions

**Tiered / seat-based**
- Multiple tiers differentiated by features or number of seats
- Works for B2B where buying unit is a team
- Risk: tier boundaries must align with real usage patterns; arbitrary boundaries create friction

---

## The Freemium Conversion Problem

Freemium has the best top-of-funnel economics (zero CAC from organic) and the worst conversion economics. Industry median conversion from free to paid is 2-5%. Most freemium products are not actually sustainable without a paid acquisition channel subsidizing growth.

A freemium model works when one of these is true:
- The free tier creates network effects that make the paid tier more valuable (e.g., Slack — the more colleagues who join, the more valuable the paid upgrade)
- The free tier creates content or distribution that drives new user acquisition at scale
- The free tier is genuinely limited in a way that power users hit consistently

A freemium model fails when:
- Free is good enough for the majority of use cases
- The upgrade trigger is a feature the user can live without
- The free tier is a leaky bucket that converts to paid only under artificial scarcity

---

## Designing the Free/Paid Line

The free/paid line determines what users get for free and what requires payment. This is the highest-leverage design decision in a freemium model.

Principles for drawing the line:

1. **Free must be genuinely valuable.** Free that is not valuable is not an acquisition channel — it is a demo. Users who do not get value from free will not pay for more.
2. **The upgrade trigger must be on the path to more value, not behind an artificial wall.** Users should hit the limit when they are doing something useful, not when the product decides to monetize them.
3. **The paid tier must solve a real problem the free tier creates.** "More storage" is a weak upgrade trigger. "Unlock collaboration for your team" is a stronger one because it ties payment to value expansion.

Common upgrade triggers:
- Capacity limits (storage, seats, API calls) — users hit a hard wall
- Collaboration features — the product becomes more valuable with teammates, teammates require paid seats
- Advanced analytics / reporting — power users want deeper insight
- Security / compliance — enterprise buyers require it
- Priority support — users in critical workflows pay for reliability

---

## Monetization Levers

Once the model is chosen, three levers drive revenue:

**Conversion rate** — the percentage of free users (or trial users) who upgrade. Optimized by: upgrade trigger design, in-product prompts at value moments, friction reduction in the purchase flow, pricing page clarity.

**ARPU (Average Revenue Per User)** — the average amount paid. Optimized by: tier design (are users in the right tier?), upsell and expansion motions, usage-based pricing that scales with value.

**Churn rate** — the percentage of paying users who cancel. Optimized by: retention (users who get value do not churn), save flows at cancellation, annual vs. monthly pricing (annual locks in LTV).

Revenue = Active paying users × ARPU × (1 / churn rate, as an approximation of tenure)

Improving any of the three levers improves revenue. The highest-leverage lever depends on your current constraint: if conversion is the problem, ARPU optimization is a distraction.

---

## Pricing Psychology

A few well-validated pricing psychology principles:

**Anchoring**: placing a high-price tier before the target tier makes the target tier feel like a deal. Decoy pricing (a third option priced to make the second option look optimal) consistently increases selection of the target tier.

**Annual vs. monthly**: annual plans improve LTV and reduce churn significantly. Offer a discount (typically 15-20%) to incentivize annual. Most SaaS businesses report 30-50% higher LTV from annual subscribers.

**Framing**: per-user per-month pricing is perceived differently than per-year. "$10/user/month" converts better than "$120/user/year" even though they are identical.

---

## Sub-topics

- Freemium conversion rate benchmarks
- Designing upgrade triggers by product type
- Pricing page A/B testing
- Expansion revenue strategies (upsell, cross-sell, seat expansion)
