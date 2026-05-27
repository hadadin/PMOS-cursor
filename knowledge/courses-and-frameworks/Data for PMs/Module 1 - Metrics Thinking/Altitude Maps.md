# Altitude Maps

Module: [[Data for PMs/Module 1 - Metrics Thinking]]
Course: [[Data for PMs]]

---

A framework for organizing metrics into a hierarchy that connects business outcomes to feature-level behavior.

---

## The Problem Altitude Solves

PMs routinely face two conflicting problems:

1. **OKRs feel disconnected from daily work.** The company OKR is "increase revenue by 30%." The PM's daily metrics are click-through rates, session lengths, and feature adoption. The connection between the two is invisible.

2. **Feature metrics look good but nothing changes.** The feature team optimized their metric. Engagement went up. Revenue stayed flat. Leadership is unimpressed.

Both problems come from the same source: working at the wrong altitude. The altitude map fixes it by making the hierarchy explicit.

---

## What an Altitude Map Is

An altitude map is a layered metrics hierarchy. It maps:

**High altitude (business outcomes)**
The metrics the company is ultimately trying to move. These are the outcomes leadership reports to the board. Examples: annual recurring revenue, DAU/MAU ratio, net revenue retention.

**Mid altitude (product outcomes)**
The metrics that connect user behavior to business outcomes. These are the proxies that PM teams are accountable for. Examples: 7-day activation rate, feature adoption, session frequency, upgrade conversion.

**Low altitude (feature behavior)**
The granular metrics that indicate whether a specific feature or flow is working. Examples: button click rate, funnel step conversion, time to complete a task.

The rule: every low-altitude metric should trace back to a mid-altitude metric, which should trace back to a high-altitude metric. If you cannot draw the line, either the metric is wrong or the feature should not have been built.

---

## Building an Altitude Map

Step 1: Start with the high-altitude metric you care about. Write it at the top.

Step 2: Ask "what user behavior causes this to move?" The answer is your mid-altitude metric. Write it below.

Step 3: Ask "what feature interactions drive this behavior?" The answer is your low-altitude metric. Write it at the bottom.

Step 4: Validate the connections. Does improving the low-altitude metric actually move the mid-altitude metric? Does improving the mid-altitude metric actually move the high-altitude metric? If the causal chain is broken, the hierarchy is wrong.

Example altitude map for a B2B SaaS product:

```
HIGH:    Net Revenue Retention (NRR)
  ↑
MID:     Monthly active teams per account
  ↑
LOW:     % of users completing the weekly workflow
         % of invited members who accepted
         Collaboration sessions per user per week
```

A feature that increases collaboration sessions should move monthly active teams, which should improve NRR. If it doesn't, the causal assumption is wrong and should be tested.

---

## Using Altitude Maps in Practice

**For OKR writing**: the company OKR sits at high altitude. Team OKRs should sit at mid altitude. Key Results are mid-to-low altitude metrics with targets. This structure makes it clear how team work connects to business outcomes.

**For feature evaluation**: before a feature goes into development, define which altitude-level metric it is designed to move and why. This is the spec's success criteria section, and it forces the PM to articulate the causal chain upfront rather than after launch.

**For prioritization**: when evaluating competing features, check which altitude level each addresses. Features that move mid-altitude metrics are generally higher priority than features that move only low-altitude metrics (all else equal), because mid-altitude metrics connect more directly to business outcomes.

**For stakeholder communication**: high-altitude metrics for executive updates. Mid-altitude for cross-functional partners. Low-altitude for the engineering and design team. Presenting low-altitude metrics to executives produces skepticism; presenting high-altitude metrics without the supporting detail produces suspicion.

---

## Common Metric Mistakes (and How Altitude Fixes Them)

**Vanity metrics**: metrics that look good but do not connect to a business outcome (e.g., total page views, total registered users). These appear at low altitude in an altitude map with no connection to mid or high altitude. If you cannot draw the line, the metric is vanity.

**Proxy metric drift**: optimizing the proxy until it disconnects from the underlying outcome. Example: optimizing for sign-ups (mid altitude) by lowering the friction to sign up so much that sign-up quality degrades and downstream activation drops. Altitude maps surface this by keeping all three levels visible simultaneously.

**Missing the floor**: a team optimizes a mid-altitude metric without checking the impact on other mid-altitude metrics or on a guardrail metric. Altitude maps prompt you to check adjacent metrics, not just the one you are optimizing.

---

## Sub-topics

- Altitude map template
- Connecting OKRs to altitude levels
- Altitude map in the feature spec
- Common vanity metrics and their altitude map equivalent
