# Growth Modeling

Module: [[Growth Series/Module 6 - Growth Models]]
Course: [[Growth Series]]

---

How to build a quantitative growth model, use it to find your highest-leverage lever, and avoid the most common modeling mistakes.

---

## What a Growth Model Is

A growth model is a spreadsheet (or equivalent) that represents how your product grows. It connects:
- **Inputs** (levers you control or influence): acquisition volume, activation rate, retention rate, monetization rate
- **System dynamics** (how inputs interact): compounding through loops, cohort accumulation
- **Outputs** (what you measure): active users, revenue, LTV, CAC payback

A model is not a forecast. A forecast predicts what will happen. A model shows what would happen under different assumptions. The purpose is to identify which inputs have the most leverage over outputs, and to surface the assumptions embedded in your strategy.

---

## Building a Bottom-Up Growth Model

**Step 1: Define the user lifecycle**

Map the states a user can be in:
- Acquired (saw the product)
- Activated (experienced core value)
- Retained (returned in period N)
- Churned (inactive for X periods)
- Resurrected (returned after churning)
- Monetized (paying)

Each transition has a rate. These rates are your model's inputs.

**Step 2: Populate with current actuals**

Pull real numbers for each rate from your analytics. Do not estimate what you can measure. Estimates are for rates you cannot yet measure (new channels, untested features).

**Step 3: Build cohort accumulation**

A growth model is not a single-period calculation — it is a cohort accumulator. Each month, a new cohort enters. Previous cohorts retain at their respective rates. The sum across all cohorts is your active user base.

The formula: Active users (month N) = Σ(cohort C × retention rate^(N - C)) for all cohorts C ≤ N

In a spreadsheet: create one row per cohort, one column per period. Fill each cell with (cohort size × retention rate ^ periods elapsed). Sum the column for total active users.

**Step 4: Layer in monetization**

Apply monetization rate to the active user base. If using freemium: conversion rate × active users = paying users. ARPU × paying users = MRR. MRR × 12 × (1 / annual churn rate) ≈ LTV.

---

## Lever Analysis

Once the model is built, perform lever analysis: holding all other inputs constant, change one input by +10% and observe the output change.

Typical findings:
- Retention improvements have outsized impact on LTV relative to acquisition improvements. This is because retained users continue to generate value; acquired users who churn do not.
- Activation rate improvements are multipliers on acquisition. Every percentage point improvement in activation rate is equivalent to increasing acquisition volume by the same proportion.
- Acquisition volume improvements are linear. Retention improvements are compounding.

The lever with the highest output impact per unit of input effort is where to focus. This is almost never where teams instinctively focus.

---

## Sensitivity Analysis

A growth model is only as good as its assumptions. Sensitivity analysis reveals which assumptions matter most.

For each key input:
- Define a pessimistic, base, and optimistic scenario
- Run the model with each
- Calculate the range of outputs

If the range between pessimistic and optimistic is small: the model is robust to that assumption, and you do not need high confidence before acting on it.

If the range is large: that assumption is a risk. Either gather data to narrow the range, or de-risk the strategy before depending on the optimistic case.

---

## Common Modeling Mistakes

**Assuming linear growth**: most growth models in spreadsheets project forward by applying a constant growth rate. This is almost always wrong. Growth rates decay as markets saturate, channels degrade, or retention issues compound. Build in decay functions.

**Ignoring churn in long-horizon models**: projecting 24 months forward without modeling cohort churn will overstate active users by a factor of 2-5x. Cohort accumulation is the correct method.

**Over-optimizing for a single metric**: a model that optimizes acquisition at the expense of activation and retention looks great for 3 months and terrible at month 12. Model the full system.

**Confusing the model for reality**: the model tells you where to look and what to test. It does not tell you what will happen. Run experiments to validate the model's assumptions before relying on it for major resource decisions.

---

## Using the Model for Planning

A growth model turns strategic planning conversations from subjective ("I think we should focus on retention") to quantitative ("if we improve retention by 15%, our active user base at month 12 grows by 40%; if we double acquisition spend, it grows by 20%").

Uses in planning:
- OKR setting: what retention rate do we need to hit 1M active users by Q4?
- Budget allocation: what is the expected return on $100K of acquisition spend vs. $100K on activation improvement?
- Risk identification: what assumptions must hold for us to hit plan?

---

## Sub-topics

- Growth model spreadsheet template
- Cohort retention calculation in Excel/Google Sheets
- Sensitivity analysis framework
- Connecting the growth model to OKRs
