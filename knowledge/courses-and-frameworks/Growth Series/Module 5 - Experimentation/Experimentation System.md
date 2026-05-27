# Experimentation System

Module: [[Growth Series/Module 5 - Experimentation]]
Course: [[Growth Series]]

---

How to run experiments that produce reliable learnings at high velocity.

---

## The Purpose of Experimentation

Experimentation answers one question: does this change cause the outcome we want, at a scale and confidence level that justifies acting on it?

The keyword is cause. Without a controlled experiment, you are observing correlation. A/B testing provides the counterfactual — what would have happened if we had not made the change.

Growth teams that experiment well compound their learning. Teams that do not experiment run on intuition, which means they are right roughly as often as chance.

---

## Forming a Testable Hypothesis

A hypothesis has three components:
1. **The change**: what you are doing differently
2. **The mechanism**: why you expect it to change behavior
3. **The prediction**: what metric you expect to move, in which direction, by how much

Bad hypothesis: "Changing the button color will improve conversion."

Good hypothesis: "Changing the CTA button from gray to high-contrast blue will increase click-through rate on the upgrade page because the current button does not have sufficient visual prominence to draw attention in user testing. We expect CTR to increase from 4.2% to at least 5.0%."

The mechanism matters because it determines what you learn if the test fails. A hypothesis without a mechanism produces a result but no insight.

---

## A/B Test Design

**Sample size and statistical power**
Before running the test, calculate the minimum sample size required to detect your expected effect size at your desired confidence level (typically 95%) and power (typically 80%).

Use a sample size calculator (e.g., Evan Miller's). The inputs:
- Baseline conversion rate (current)
- Minimum detectable effect (smallest lift you care about)
- Statistical significance threshold (usually 5% / α = 0.05)
- Statistical power (usually 80% / β = 0.20)

Running a test without calculating sample size first is the most common experimentation mistake. It leads to either underpowered tests (that miss real effects) or tests stopped too early (false positives).

**Assignment**
Users should be randomly assigned to control or treatment and held in that assignment for the duration of the test. Switching assignments mid-test contaminates the result.

**Isolation**
Only change one variable per test (in a standard A/B test). Multiple simultaneous changes make it impossible to attribute the result to a single cause.

**Duration**
Run tests for at least one full week to capture weekly behavioral cycles. Do not stop a test early because it looks like it is winning — this inflates false positive rates (the "peeking problem").

---

## Statistical Errors to Avoid

**Type I error (false positive)**: concluding a change works when it does not. Caused by stopping tests early, running too many tests without corrections, or using α = 0.05 without understanding its meaning (5% of null results will look significant by chance).

**Type II error (false negative)**: concluding a change does not work when it does. Caused by underpowered tests (too small a sample for the effect size).

**Multiple comparisons problem**: if you test 20 metrics and declare victory when any one reaches p < 0.05, you will find at least one "winner" by chance. Correct for this by pre-declaring your primary metric and treating secondary metrics as directional, not conclusive.

**Simpson's paradox**: an aggregate result can reverse when segmented by subgroup. Always check key segments (device type, cohort, geography) — the winning average can hide a losing segment.

---

## Prioritizing What to Test

Not all tests are equal. Use a prioritization framework to allocate experimentation capacity.

**ICE score** = Impact × Confidence × Ease (each 1-10)
- Impact: how much could this change move the primary metric?
- Confidence: how confident are we in the hypothesis?
- Ease: how fast and cheap is it to run the test?

Multiply the three scores. High ICE tests get run first.

**Test types by learning value:**
- **Behavior-changing tests** (onboarding flow redesign, pricing model change) — high stakes, high learning, long cycle time
- **Copy/design tests** (headline, button text, layout) — low stakes, limited learning, fast cycle time
- **Infrastructure tests** (page load time, error reduction) — high stakes, unambiguous interpretation, medium cycle time

Run a mix, but invest engineering time in behavior-changing tests. Copy tests will not move the north star.

---

## Building a High-Velocity Experiment Culture

Learning velocity = number of valid experiments per period

Increasing learning velocity requires:

1. **Reducing cycle time per test**: shorten the path from hypothesis to live test. Build infrastructure (feature flags, experiment framework, analytics pipeline) so test setup is fast.
2. **Experiment documentation**: record every test, its hypothesis, its result, and the interpretation. A test run without documentation produces a result but not organizational learning.
3. **Decision rules for non-significant results**: what do you do when a test is inconclusive? Most teams kill the change and move on. The better process is to evaluate whether the hypothesis was valid (maybe the test was underpowered) before discarding.
4. **Sharing learnings cross-functionally**: experiment results belong to the organization, not the team that ran the test. A finding from the activation team may be directly applicable to the monetization team's next hypothesis.

---

## Sub-topics

- Sample size calculator and how to use it
- Experimentation log template
- Feature flag infrastructure for growth teams
- Multi-armed bandit vs. classic A/B testing
