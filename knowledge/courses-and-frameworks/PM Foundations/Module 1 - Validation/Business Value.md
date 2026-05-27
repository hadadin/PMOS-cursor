# Business Value

Module: [[PM Foundations/Module 1 - Validation]]
Course: [[PM Foundations]]

---

Estimating and refining the business value of a feature opportunity — from rough hypothesis to defensible number.

---

## Why Business Value Matters

A validated user problem is not enough to justify building. The feature must also move a metric the business cares about, at a scale that justifies the investment.

Business value estimation answers: if we build this well, what changes in the business, and is it worth the cost?

---

## Estimation Approaches

**Top-down (market sizing)**
Start from the total opportunity and work down.

Example: 100,000 active users × 20% who have this problem × 30% who would adopt the feature × $5 average revenue impact per user per month = $30,000/month potential.

Use this to establish an upper bound. The real number is always lower.

**Bottom-up (behavior change)**
Start from the specific behavior change and work up.

Example: Current deposit frequency is 1.2 deposits/user/month. If we improve the flow, and 15% of users increase frequency by 0.3 deposits/month, that's 0.15 × 0.3 × 50,000 active cash users × $15 avg deposit = $33,750/month.

Use this when you have data. It is more defensible.

---

## Refining After User Research

User interviews update the business case:

- **Frequency adjustment**: if users say the problem occurs less often than assumed, reduce the estimate
- **Severity adjustment**: if the problem is more acute than assumed, adoption rate goes up
- **Segment clarification**: if only a subset of users have the problem, apply the estimate only to that subset
- **Alternative solution discovery**: if users already have a workaround, the incremental value of your feature is lower

The business case after research should be more specific than the business case before. If it is vaguer, the research was not synthesized properly.

---

## Communicating Business Value

A defensible business value estimate has three components:
1. The metric that moves (specific, measurable)
2. The assumed behavior change (what users will do differently)
3. The math (explicit, auditable)

Avoid: "this will significantly improve retention." 
Use: "we expect 7-day activation rate to increase from 34% to 42% based on interview findings, representing an additional 800 activated users/month at current acquisition volume."

---

## Sub-topics

- Top-down vs bottom-up estimation — when to use each
- Sensitivity analysis — what assumptions matter most
- Building the business case document
- Getting alignment on the estimate before the decision meeting
