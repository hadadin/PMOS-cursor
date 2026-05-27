# Funnel and Segmentation Analysis

Module: [[Data for PMs/Module 3 - Analysis]]
Course: [[Data for PMs]]

---

How to use funnel analysis and segmentation to find where users are failing, which users are responsible, and what to do about it.

---

## Funnel Analysis

A funnel is a series of steps users take toward a goal. Funnel analysis measures how many users complete each step and where they drop off.

**Building the funnel**

1. Define the goal (e.g., user makes their first purchase, user completes onboarding, user upgrades to paid)
2. Map every step between entry and goal — be specific. "Viewed product page" is not a step; "viewed product detail page for an item they had not viewed before" is.
3. Define the conversion window: how long does a user have to complete the next step to count? (24 hours? 7 days? Same session?) The window choice dramatically changes the conversion rate.
4. Pull the data and calculate step-level conversion rates

**Reading the funnel**

Look for:
- The step with the highest absolute user loss (not just the lowest percentage — percentage alone is misleading if volumes differ by 10x)
- Steps where conversion drops suddenly vs. gradually — sudden drops suggest a specific friction or bug; gradual drops suggest accumulated fatigue
- Steps where mobile vs. desktop diverge significantly

**Prioritizing the drop-off**

Expected value of fixing a step = (users who reach the step) × (current drop-off rate) × (estimated improvement possible) × (downstream conversion to goal)

This calculation tells you which step is worth fixing first. The highest-traffic step and the lowest-traffic step rarely produce the same impact when fixed.

---

## Segmentation Analysis

Aggregate metrics hide the truth. Segmentation reveals it.

**The purpose of segmentation**

Segmentation splits a population into subgroups to identify whether a problem or opportunity is concentrated in a specific segment. "Conversion rate is 12%" is not actionable. "Conversion rate is 18% for mobile users and 6% for desktop users" tells you where to look.

**Segmentation dimensions for PMs**

- **Acquisition source**: users from different channels often have different behavior and conversion rates
- **Device / platform**: mobile vs. desktop experiences can differ dramatically
- **Cohort**: new users vs. experienced users; users acquired this month vs. 6 months ago
- **User attribute**: company size (B2B), geography, subscription tier, role
- **Behavioral segment**: users who completed action X vs. those who did not (e.g., users who completed setup step vs. those who skipped it)

**How to use segmentation**

When an aggregate metric looks problematic: segment by the most plausible explanatory variable and check whether the problem concentrates in one group. Repeat until the problem is isolated. A metric that is bad across all segments is a different problem from a metric that is terrible in one segment and fine in all others.

When an aggregate metric looks fine: check for hidden variation. A 15% conversion rate composed of 30% for one segment and 5% for another is not "fine" — it is two different products with two different problems.

---

## Retention Funnel

The retention funnel combines funnel analysis and segmentation to diagnose why users are not returning.

**Step 1: Set up the retention curve**

Plot the percentage of users active on day 1, day 7, day 14, day 30 (or equivalent for your natural use frequency). This is your retention curve.

**Step 2: Identify the shape of the problem**

- **Curve never flattens (approaches zero)**: the product has no retained user base. The aha moment is not being hit consistently. Focus on activation.
- **Curve flattens but at a low level (1-3%)**: the product has a small core of retained users. Focus on understanding what the retained cohort did differently — it contains the activation hypothesis.
- **Curve flattens at a healthy level but is declining over time**: a retention regression. Something changed (product change, cohort quality, competitive shift). Diagnose by cohort — which cohort first showed the decline?

**Step 3: Segment the retention curve**

Run the retention curve separately for:
- Users who completed setup vs. those who did not
- Users who reached the aha moment vs. those who did not
- Users from each acquisition channel

The segment with the best retention curve is your north star. Find out what they did, and redesign the experience to make more users behave like them.

**Step 4: Identify the problematic funnel segment**

For users who churned, trace back to where in the activation funnel they stopped. Most churn is predictable: users who do not complete a specific step in the first session do not return. That step is your intervention point.

---

## Combining Funnels and Segmentation: A Decision Framework

1. **Identify the metric that is underperforming** (from altitude map)
2. **Build the funnel** for the flow that drives that metric
3. **Find the biggest drop-off step**
4. **Segment users at that step** by the most explanatory dimension
5. **Isolate the segment responsible** for the underperformance
6. **Form a hypothesis** about why that segment is underperforming (UX issue? Wrong expectation set? Missing feature?)
7. **Design a test** to validate the hypothesis

This is the complete cycle from data to decision. Stopping at step 3 ("the drop-off is at step 4") produces an observation. Steps 4-7 produce an action.

---

## Sub-topics

- Funnel analysis in Mixpanel / Amplitude / Looker
- Segmentation dimension selection guide
- Retention curve shapes and diagnoses
- Behavioral segmentation — defining segments by action, not attribute
