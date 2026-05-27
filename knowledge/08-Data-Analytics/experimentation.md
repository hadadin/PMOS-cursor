---
tags: [data-analytics, experimentation, a-b-testing, hypothesis-testing, growth]
sources: [Reforge Growth Series, New Courses]
aliases: ["experimentation applies scientific method to product decisions before committing"]
---

# Experimentation: From Hypothesis to Learning

## Overview
Experimentation is the scientific method applied to product. It allows you to test ideas with real users before committing to big changes, separate signal from noise, and build a culture of learning.

**Core Purpose**: Run efficient experiments that generate valid learnings, enabling fast iteration with minimal risk.

---

## The Four-Step Experimentation Process

### Step 1: Define Good Hypotheses

#### The Hypothesis Structure: Problem → Hypothesis → Evidence → Prediction

**Layer 1: The Problem**
Start with a user problem or opportunity, not a solution.

**Examples (Good):**
- "Users don't understand how to use Feature X; 30% of signups abandon in onboarding"
- "Power users plateau at 5 weekly sessions; need to increase engagement from power users"
- "Mobile users have 2x higher churn than web; need to improve mobile experience"

**Examples (Bad):**
- "We should add a button" (no problem)
- "Engagement is low" (too vague)
- "Gut feeling says users want X" (no data)

**Layer 2: The Hypothesis**
A specific, testable claim about how to solve the problem.

**Format:** "If we [change], then [metric] will [direction] by [amount] because [mechanism]"

**Examples (Good):**
- "If we move Feature X to the main navigation, then Day-7 adoption will increase by 15% because users will discover it more easily."
- "If we add achievement badges to milestones, then weekly engagement will increase by 20% because users will be motivated by the reward system."
- "If we simplify the mobile onboarding from 8 steps to 3 steps, then Day-1 completion will increase by 25% because we reduce cognitive friction."

**Examples (Bad):**
- "If we redesign the UI, then everything will be better" (unmeasurable, not specific)
- "Users will like this" (not a metric)
- "We should build X" (not a hypothesis)

**Layer 3: Evidence
Back your hypothesis with data or research.

**Types of evidence:**
- **User research**: Interview data showing users struggle with [problem]
- **Behavioral data**: Funnel analysis showing 40% drop-off at [step]
- **Competitive data**: Competitor uses [solution] and has [better metric]
- **Industry data**: Case studies show [solution] works in similar contexts

**Examples:**
- "Hypothesis: Add onboarding wizard"
  - Evidence: 15 interviews with churned users; 12 said they "didn't know how to get started"
- "Hypothesis: Add achievement badges"
  - Evidence: Gamification study shows 1.3x engagement lift; power users in our product already celebrate milestones manually
- "Hypothesis: Simplify mobile onboarding"
  - Evidence: Mobile cohort has 30% lower D1 completion than web; video session recordings show users skipping steps

**Layer 4: Prediction**
State exactly what you expect to happen and in what time frame.

**Make it specific:**
- "Day-7 retention will move from 42% to 48% (+6 percentage points)"
- "Feature adoption will move from 22% to 37% (+15 percentage points)"
- "Week-4 engagement will move from 3.2 sessions/week to 4.1 sessions/week (+28%)"

> [!tip] Good Hypothesis Characteristics
> - **Specific**: Names the exact change, metric, and expected direction/magnitude
> - **Informed**: Backed by research, data, or competitive evidence
> - **Testable**: Can be measured with available data in reasonable timeframe
> - **Goldilocks scope**: Big enough to matter, small enough to test quickly

#### Common Hypothesis Mistakes

> [!warning] Hypothesis Pitfalls
> - **Starting with solution, not problem**: "Build a feature" instead of "solve a user problem"
> - **Confusing hypothesis with prediction**: "Users will like this" is a prediction, not a hypothesis about metric movement
> - **Too vague**: "Improve engagement" instead of "increase DAU by 15%"
> - **Moonshots**: "Increase revenue by 500%" is not testable; start small
> - **No evidence**: Untested intuition

---

### Step 2: Design Minimum Viable Tests (MVTs)

#### MVT Checklist: The 7 Essential Elements

**1. Clear Hypothesis**
State the problem, hypothesis, and prediction. Refer back to Step 1.

**2. Specific Variation**
Define exactly what changes in the test.

**Examples:**
- Bad: "Improve onboarding"
- Good: "Replace 8-step form onboarding with 3-step quiz + progressive profiling"

**3. Control Group**
Always have a baseline (existing experience) to compare against.

**Why control groups matter:**
- A/B test data: 45% adoption
- Control: 38% adoption
- Lift: 7 percentage points (this is your true impact)

Without control, you can't separate your change from seasonal trends, product changes, or external factors.

**4. Success Metrics (Primary & Secondary)**

**Primary metrics** directly measure the hypothesis:
- "Day-1 feature adoption" (if hypothesis is about discovery)
- "Week-4 engagement" (if hypothesis is about retention)
- "Revenue per user" (if hypothesis is about monetization)

**Secondary metrics** detect unintended consequences:
- Churn rate (did engagement come at the cost of drop-off?)
- Support tickets (did confusion increase?)
- Page load time (did new feature slow things down?)
- Revenue impact (did improved engagement hurt monetization?)

**Example success metrics:**
| Metric | Direction | Threshold | Importance |
|--------|-----------|-----------|------------|
| Feature adoption (primary) | Up | 37% (from 22%) | Must hit |
| Week-1 engagement (primary) | Up | 2.5 sessions (from 2.1) | Must hit |
| Churn rate (secondary) | Down | ≤ 2.1% (current 2.0%) | Should not increase |
| Support tickets (secondary) | Down | ≤ 1.2/user (current 1.5) | Nice to improve |

**5. Tradeoff Metrics**
Identify metrics that might move in undesirable ways, so you can monitor them.

**Examples:**
- "If we make signup faster, will completion go down?"
- "If we add more engagement features, will retention drop among casual users?"
- "If we promote a power feature, will beginner users get confused?"

**Tradeoff framework:**

| Experiment | Upside Metric | Potential Tradeoff | Monitoring Plan |
|-----------|--------------|------------------|-----------------|
| Simplified onboarding | D1 completion | Power user activation | Track power user adoption separately |
| Achievement badges | Weekly engagement | Churn among casual users | Segment retention by engagement level |
| Pro feature upsell | ARPU | Churn among free users | Track free → paid conversion funnel |

**6. Sample Size & Run Time**
Calculate how long to run the test to get statistically valid results.

**Sample size depends on:**
- **Baseline metric**: 45% adoption vs 2% adoption need different sample sizes
- **Minimum detectable effect (MDE)**: Do you need to detect a 1% change or 5% change?
- **Statistical power**: Confidence level (90%, 95%, 99%)

**Quick rules of thumb:**
- High-frequency events (daily actions): 1-2 weeks
- Low-frequency events (weekly actions): 4 weeks
- Very rare events (monthly purchases): 8+ weeks

**Statistical significance checklist:**
- ✓ Sample size is large enough to detect your MDE
- ✓ Test runs for at least 1 full week (avoids day-of-week bias)
- ✓ Test runs for at least 1 full user cohort (avoids onboarding bias)
- ✓ P-value is ≤ 0.05 (95% confidence)

**Example:**
"We're testing a mobile onboarding change. Baseline D1 completion is 62%. We want to detect a 5 percentage point lift (67%). We need 1,500 users per variant. At 3,000 daily signups, that's 1 day to collect data. But we'll run for 2 weeks to account for weekly variation and ensure statistical significance."

**7. Stopping Rules**
Define in advance when you'll stop the test.

**Common stopping rules:**
- ✓ Reach statistical significance (p ≤ 0.05) → stop and ship or iterate
- ✓ Test runs for minimum time (e.g., 2 weeks) → stop and analyze
- ✓ P-value hits 95% confidence for opposite direction (e.g., control is winning) → stop early
- ✓ Critical metric moves in undesirable direction → stop immediately (e.g., churn spikes)

> [!warning] Statistical Pitfall: Peeking
> Don't check results daily and stop when you see significance. This inflates false positive rate. Define stopping rules in advance and stick to them.

---

### Step 3: Prioritize MVTs (The Prioritization Matrix)

Not all experiments are worth running. Use this matrix to focus on high-impact, achievable tests.

#### Five Prioritization Factors

**1. Effort**
How much work to implement?
- Small: Product configuration, copy changes, UI tweaks (< 1 week)
- Medium: New UI components, simple feature additions (1-2 weeks)
- Large: New system components, complex features (2+ weeks)

**2. Probability of Success**
How confident are you this will work?
- High (70-100%): Evidence-backed, similar solutions worked elsewhere
- Medium (40-70%): Plausible hypothesis, some evidence
- Low (10-40%): Intuition-based, untested

**3. Upside (Potential Impact)**
What's the size of the win if this works?
- Small: 2-5% lift in metric
- Medium: 5-15% lift
- Large: 15%+ lift or revenue impact

**4. Sample Size & Run Time**
How long until we have results?
- Fast: 1-2 weeks (high-frequency events, large user base)
- Slow: 2-4 weeks (low-frequency events, small user base)
- Very Slow: 4+ weeks (rare events)

**5. Learning Value**
What do we learn even if it fails?
- High: Validates or kills a major assumption
- Medium: Answers a question about a feature area
- Low: Incremental optimization

#### The Prioritization Matrix

Plot experiments on a 2x2 grid: (Effort × Probability) vs (Upside × Speed)

```
                High
               /|\
              / | \
       Upside/  |  \Slam
           /   |  Dunks
          /    |    / \
         /____ | __/    \
      Low     |        /
              |        /
          ___| ___/  Quickies
            / | \
           /  |  \ Moonshots
          /   |   \
         /    |     \
        Low  Effort   High

Legend:
- Slam Dunks: High upside, low effort, high probability → Ship immediately
- Quickies: Low effort, medium upside, fast feedback → Do many of these
- Moonshots: High upside, but high effort/uncertainty → Do 1-2 per quarter
- Turtles: Low upside, high effort, uncertain → Avoid
```

#### Example Prioritization

| Experiment | Effort | Prob Success | Upside | Time | Priority | Rationale |
|-----------|--------|-------------|--------|------|----------|-----------|
| Simplify signup form | Small | 70% | 8% | 1 wk | **Slam Dunk** | Easy, proven, big impact |
| Add achievement badges | Medium | 50% | 12% | 2 wk | **Quickie** | Medium effort, good upside, fast |
| AI recommendations engine | Large | 40% | 25% | 6 wk | **Moonshot** | Uncertain but huge if it works |
| Theme selector | Small | 30% | 1% | 1 wk | **Turtle** | Low upside, avoid |
| Mobile app redesign | Very Large | 45% | 20% | 12 wk | **Moonshot** | Major effort, worth it if works |

**Portfolio strategy:**
- Run 3-5 Slam Dunks per quarter (no-brainers)
- Run 8-10 Quickies per quarter (rapid learning)
- Run 1-2 Moonshots per quarter (big bets)
- Avoid Turtles (time waste)

---

### Step 4: Analyze Results and Generate Learnings

#### Analysis Framework

**1. Extract the Learning**
What does the data tell you?

**Good analysis:**
- "Control: 42% D7 retention. Variant: 48% D7 retention. Lift: +6 percentage points. P-value: 0.02 (significant)."
- "Interpretation: The new onboarding reduces friction and increases early value perception."

**Bad analysis:**
- "It worked!" (no data)
- "The change improved things" (not quantified)
- "Users liked it" (anecdotal)

**2. Connect to Growth Model**
Why did the metric move? Does it fit your growth model?

**Example growth model:**
```
Acquisition → Activation → Engagement → Retention → Monetization
```

**Test results interpretation:**
- "Feature X moved D7 retention +6%. This suggests users needed Feature X to build habit formation. We've addressed a key retention bottleneck."
- "Feature Y moved Week-1 engagement +10% but had no impact on retention. Good for activation, but doesn't address the deeper engagement problem."

**3. Connect to Psychology**
Does the result fit psychological principles?

**ELMR framework applied:**
- "Simplified form (reduced friction) + Achievement badges (reward) → Higher adoption"
- Or: "Achievement badges alone didn't move metric because users never discover the feature (friction still too high)"

**4. Document for Future Reference**
Record what you learned so the team can reference it.

**Learning template:**
```
### Test: [Name]
**Hypothesis:** [Original hypothesis]
**Result:** [Metric moved from X to Y]
**Learning:** [Why did it work or fail? Connection to growth model/psychology?]
**Next Steps:** [Ship? Iterate? Kill? Test something else?]
**Confidence:** [High/Medium/Low]
```

**Examples:**

*Successful test:*
```
### Test: Guided Onboarding Wizard
Hypothesis: Users don't discover Feature X because they don't know where it is.
Result: Feature X adoption moved from 22% to 38% (+16 points, p<0.01)
Learning: Explicit guidance + progressive disclosure removes activation barrier. Validates our discovery problem hypothesis.
Next Steps: Ship to 100% and monitor retention impact (if they adopt early, do they stay?)
Confidence: High
```

*Failed test:*
```
### Test: Achievement Badges for Milestones
Hypothesis: Users lack motivation to hit weekly engagement targets; badges will drive extrinsic motivation.
Result: Weekly engagement moved from 3.2 to 3.4 sessions (+0.2, p=0.31, not significant)
Learning: Badges alone don't work. Likely missing: (1) Visibility (many users didn't notice badges), (2) Meaningful milestones (weekly sessions isn't a user goal), (3) Social element (badges only reward individual)
Next Steps: Kill this direction. Redesign to test badges + social sharing + better milestone selection.
Confidence: Medium (badges might work with better design, but this wasn't it)
```

#### Statistical Significance Interpretation

**P-value basics:**
- P ≤ 0.05: Result is statistically significant (95% confidence). Likely a real effect.
- P > 0.05: Result is NOT statistically significant. Could be due to chance.
- P-value doesn't tell you if the effect is *practically* significant (i.e., worth shipping)

**Practical significance:**
- A/B test: Adoption 45.2% (control) vs 45.6% (variant). Statistically significant (p=0.04) but +0.4 points is too small to ship.
- A/B test: Adoption 42% (control) vs 52% (variant). Statistically significant (p<0.01) AND +10 points is large enough to ship.

> [!tip] Practical Significance Rule
> Ship if: (1) Statistically significant (p ≤ 0.05) AND (2) Lift is at least 3-5% OR produces meaningful business outcome (e.g., +$100K revenue)

---

## A/B Testing Fundamentals

### Testing Architecture

#### 1. Selecting Testable Strategies
Not all product decisions can be A/B tested.

**Testable:**
- UI/UX changes (button location, form design, copy)
- Feature flags (enable/disable features for subsets)
- Content variations (messaging, order, examples)
- Workflow changes (simpler vs complex paths)
- Pricing variations (annual vs monthly)

**Not easily testable:**
- Major UI redesigns (engineering effort requires commitment)
- Breaking changes (can't test if you ship to everyone)
- Long-term effects (need to wait months for results)

#### 2. Control Groups
Always run with a control group (business-as-usual experience).

**Control group size:** Usually 50% of traffic split 1:1 with variant.

**Why it matters:**
```
No control:
- Test group: 48% adoption
- Did we improve? Unknown (no baseline)

With control:
- Control: 42% adoption
- Test: 48% adoption
- Lift: +6 percentage points ← This is your impact
```

**Control contamination prevention:**
- Use consistent user IDs to assign users to same variant over time
- Don't share test results or UI variations between control and test users
- Keep test separate from product changes (don't ship other features during test)

#### 3. Test Parameters

**Traffic allocation:**
- Standard: 50% control, 50% variant
- Risk-averse: 90% control, 10% variant (learn slowly, minimize risk)
- Aggressive: 33% control, 67% variant (learn fast, higher risk)

**User assignment:**
- Cookie-based: Use browser cookie (works for web)
- ID-based: Use user ID (works for logged-in, mobile)
- Random: Assign randomly on each session (no consistency, use carefully)

**Segment targeting:**
- Run on all users (simple, largest sample size)
- Run on new users only (learn about activation)
- Run on power users only (learn about engagement)
- Run on mobile only (test platform-specific changes)

#### 4. Success Metrics & Guardrails

**Primary metric:** What you're trying to improve
- Feature adoption, retention, engagement, revenue, etc.

**Guardrail metrics:** What you want to stay the same or improve
- Churn should not increase
- Support load should not increase
- Load times should not degrade
- Quality should not degrade

**Secondary metrics:** Additional learning
- Segment analysis: Does it work for all users or specific segments?
- Downstream impact: Does adoption convert to retention?

---

## Test Design Variations

### Parallel Testing

**Section-based:** Test different variants for different product sections simultaneously

**Example:**
```
Variant A: New onboarding experience
Variant B: Original onboarding experience

Both versions run in parallel with 50% of new users each.
Measure adoption, retention, and revenue over 30 days.
```

**User-based:** Test variants for different user cohorts simultaneously

**Example:**
```
Variant A (Mobile optimization): Shown to 50% of mobile users
Variant B (Original): Shown to 50% of mobile users

Measure impact separately from web users.
```

---

## When to Call Results

**Stop and ship:**
- ✓ Primary metric moves significantly (p ≤ 0.05, 3%+ lift)
- ✓ Guardrail metrics are healthy
- ✓ Business impact is worth the effort to ship

**Stop and iterate:**
- ✗ Primary metric doesn't move or moves wrong direction
- ✗ Guardrail metrics degrade (churn increases, load slows)
- ✗ Learning is clear but hypothesis was wrong

**Run longer:**
- ? Not enough statistical power yet
- ? Need more data to separate signal from noise
- ? Segment analysis shows different patterns; need time to understand

**Kill and move on:**
- ✗ It's clear the test won't move the needle
- ✗ Guardrail metrics are clearly broken
- ✗ You've learned what you needed to learn

---

## Implementation Iteration Cycles

### The Lean Testing Loop

**Week 1: Design & Launch**
- Define hypothesis and MVT
- Implement variant
- Launch to small segment (10%)

**Week 2: Monitor**
- Check for stability issues, crashes, data anomalies
- Scale up to 50% if healthy

**Week 3: Analyze Interim**
- Interim analysis to inform whether to continue/expand/stop
- Sample size adequate yet?

**Week 4: Final Analysis & Decision**
- Full results with statistical significance
- Decide: Ship, iterate, or kill?

**Week 5: Rollout & Monitor**
- Ship to 100% (if passing)
- Monitor guardrail metrics
- Check for unexpected behavior at scale

**Week 6: Measure Long-term Impact**
- Monitor retention, lifetime value
- Did the short-term gain stick?

---

## Common Experimental Mistakes

> [!warning] Experimentation Pitfalls
> - **Peeking at results**: Checking daily and stopping when you see significance inflates false positive rate
> - **Underpowered tests**: Sample size too small; can't detect real effects
> - **Confounding variables**: Testing multiple things at once; can't tell which caused the impact
> - **Selection bias**: Test group differs systematically from control
> - **Survivorship bias**: Only measuring users who didn't churn; ignoring those who left
> - **No control group**: Claiming improvement without baseline to compare against
> - **Wrong success metric**: Measuring engagement when you should measure retention
> - **No stopping rules**: Fishing for results until you find significance

---

## Experimentation Framework Template

```
# Experiment Plan: [Name]

## Hypothesis
**Problem:** [User problem or opportunity]
**Hypothesis:** If [change], then [metric] will [direction] by [amount] because [mechanism]
**Evidence:** [Research, data, or competitive evidence backing hypothesis]
**Prediction:** [Specific metric targets and timeframe]

## MVT Design
**Variation:** [Exactly what changes]
**Control:** [Baseline experience]
**Primary Metrics:** [What we're measuring; success thresholds]
**Secondary Metrics:** [Learning metrics]
**Guardrail Metrics:** [What should stay the same]
**Sample Size:** [How many users per variant]
**Run Time:** [Expected duration]
**Stopping Rules:** [When we stop and decide]

## Prioritization
**Effort:** [Small/Medium/Large]
**Probability:** [10-100%]
**Upside:** [Magnitude of potential lift]
**Speed:** [How long for results]
**Category:** [Slam Dunk/Quickie/Moonshot/Turtle]

## Results
**Control Metric:** [Baseline value]
**Variant Metric:** [Test value]
**Lift:** [Percentage and absolute change]
**P-value:** [Statistical significance]

## Learning
**What we learned:** [Key insight; why did it work or fail?]
**Connection to growth model:** [Where in acquisition→activation→engagement→retention→monetization did this matter?]
**Connection to psychology:** [ELMR/Psych framework application]
**Next steps:** [Ship? Iterate? Kill? Learn more?]

## Decision
**Ship?** [Yes/No/Iterate]
**Rollout plan:** [Rollout schedule if shipping]
```

---

## Cross-References
[[growth-models]] — Connecting experiment results back to your growth model
[[retention-funnel-analysis]] — Detailed retention measurement for testing
[[psych-framework]] — Psychology principles in experiment design
[[altitude-maps]] — Connecting test results to organizational metrics

## Related
→ [[knowledge/graph/product-craft/_moc-product-craft|Product Craft]]

