---
name: experiment-design
description: |
  Design experiments using a 4-step process: Define → Design → Prioritize → Analyze. Transform problems into testable hypotheses with clear success criteria.
  TRIGGERS: "Design an experiment", "Test this hypothesis", "Should we A/B test [feature]", "How do I validate this idea"
topic: data
subtopic: experimentation
output: Markdown experiment design doc with hypothesis, MVT spec, prioritization, and analysis plan
kb-source: PM-Knowledge-Base/08-Data-Analytics/experimentation.md
---

# Experiment Design: Problem → Hypothesis → Test → Learning

> **One-liner**: Transform a product question into a testable hypothesis, design the smallest test that answers it, and plan how you'll learn from results (win or lose).

---

## When to Use

- Have a product assumption you want to validate
- Choosing between two product directions
- Want to reduce risk before committing to a big change
- Need to learn why a metric is moving
- Building an experimentation culture on the team

---

## Required Inputs

- **Problem statement**: What user problem are you trying to solve?
- **Your hypothesis**: What change will solve it and why?
- **Key metric baseline**: Current value and desired target
- **Traffic/user volume**: How many active users do you have?
- **Timeline constraints**: How fast do you need results?

---

## The Framework

### Step 1: Define the Problem & Hypothesis

**The Problem Layer:**
Start with a user problem, not a solution.

**Good problems:**
- "Users don't understand how to use Feature X; 30% abandon onboarding"
- "Power users plateau at 5 weekly sessions; engagement stalls"
- "Mobile users have 2x churn vs web; need to improve mobile experience"

**Bad problems:**
- "We should add a button" (solution, not problem)
- "Engagement is low" (too vague)
- "Gut feeling says users want X" (no data)

**The Hypothesis Layer:**
A specific, testable prediction linking change → metric → mechanism.

**Format:** "If we [change X], then [metric Y] will [increase/decrease] by [Z%] because [mechanism]."

| Hypothesis | Quality | Why |
|-----------|---------|-----|
| "If we make the CTA larger, conversion will increase 15% because bigger buttons are easier to see" | **GOOD** | Specific change, metric, amount, mechanism |
| "If we add a feature, engagement improves" | BAD | Vague on change, metric, and amount |
| "Users will like this" | BAD | Not a metric; subjective |
| "If we simplify mobile onboarding from 8 steps to 3, D1 completion will increase 25% because we reduce cognitive load" | **GOOD** | Specific change, metric, amount, mechanism |

**The Evidence Layer:**
Back your hypothesis with data or research.

| Evidence Type | Example | Strength |
|---|---|---|
| **User research** | "15 interviews with churned users; 12 said 'didn't know where to start'" | Strong: qualitative + large sample |
| **Behavioral data** | "40% drop-off at Step 3 of onboarding" | Strong: quantified pattern |
| **Competitive** | "Competitor moved CTA to top → better conversion" | Medium: external validation |
| **Gut feeling** | "Feels like users want this" | Weak: unvalidated |

**The Prediction Layer:**
State exactly what you expect to happen.

**Good:**
- "Day-7 retention will move from 42% → 48% (+6 percentage points)"
- "Feature adoption will move from 22% → 37% (+15 percentage points)"
- "Week-4 engagement will move from 3.2 sessions/week → 4.1 sessions/week (+28%)"

**Bad:**
- "Engagement will improve" (no target)
- "Users will be happier" (unmeasurable)

### Step 2: Design the Minimum Viable Test (MVT)

The 7 essential elements:

**1. Clear Hypothesis** → From Step 1 above

**2. Specific Variation**
Define exactly what changes.

| Bad | Good |
|-----|------|
| "Improve onboarding" | "Replace 8-step form with 3-step progressive profiling + achievement badges" |
| "Make the button bigger" | "Increase CTA button from 44px to 64px height; change color from gray to bright blue" |

**3. Control Group**
Always have a baseline to compare against.

```
Without control:
Test group: 45% adoption
Did we improve? Unknown.

With control:
Control: 38% adoption
Test: 45% adoption
Lift: +7 percentage points ← This is your true impact
```

**4. Success Metrics (Primary & Secondary)**

*Primary metric*: Directly measures your hypothesis
- "Day-1 feature adoption" (if testing discoverability)
- "Week-4 engagement" (if testing retention)
- "Revenue per user" (if testing monetization)

*Secondary metrics*: Detect unintended consequences
- Churn rate (did engagement come at cost of retention?)
- Support tickets (did confusion increase?)
- Load time (did new feature slow things down?)

| Metric | Direction | Threshold | Importance |
|--------|-----------|-----------|------------|
| **Feature adoption** (primary) | Up | 37% (from 22%) | **Must hit** |
| **Week-1 engagement** (primary) | Up | 2.5 sessions (from 2.1) | **Must hit** |
| **Churn rate** (secondary) | Down | ≤2.1% (currently 2.0%) | Should not increase |

**5. Tradeoff Metrics**
Identify metrics that might move undesirably.

| Experiment | Upside Metric | Potential Tradeoff | Monitoring |
|---|---|---|---|
| Simplified signup | D1 completion | Power user activation | Track power user adoption separately |
| Achievement badges | Weekly engagement | Churn among casual users | Segment retention by engagement level |

**6. Sample Size & Run Time**

Calculate how long you need to run the test:

*Sample size formula:*
- **Input**: Baseline rate, minimum detectable effect (MDE), power level
- **Output**: N users per variant needed

*Quick rules of thumb:*
- High-frequency events (daily actions): **1-2 weeks**
- Low-frequency events (weekly actions): **4 weeks**
- Very rare events (monthly purchases): **8+ weeks**

**Example:**
- Baseline D1 completion: 62%
- MDE: 5 percentage points (67%)
- Power: 80%
- Users needed per variant: 1,500
- DAU: 3,000
- **Duration: 1 day to collect data, but run 2 weeks for weekly variation**

**7. Stopping Rules**
Define in advance when you'll stop the test.

| Rule | Action |
|------|--------|
| Reach statistical significance (p ≤ 0.05) | Stop and ship or iterate |
| Test duration ends (e.g., 2 weeks) | Stop and analyze |
| P-value shows opposite direction (control winning) | Stop early |
| Critical metric degrades (churn spikes) | Stop immediately |

**⚠️ Avoid "peeking"**: Don't check results daily and stop when you see significance. This inflates false positive rate.

---

### Step 3: Prioritize MVT (5-Factor Scoring)

Not all experiments are worth running. Score each on these 5 factors (1-5 scale):

| Factor | Score | Questions |
|--------|-------|-----------|
| **Effort** | 1-5 | How easy to build/test? (5=very easy) |
| **Probability** | 1-5 | How confident it works? (5=very confident) |
| **Upside** | 1-5 | How big is the win? (5=>15% lift) |
| **Speed** | 1-5 | How fast for results? (5=<2 weeks) |
| **Learning Value** | 1-5 | How much do we learn even if it fails? (5=kills/validates major assumption) |
| **TOTAL** | /25 | Multiply by 4 for /100 |

**Prioritization tiers:**
- **80+**: Slam Dunks → Run immediately
- **60-80**: Quickies → Run soon
- **40-60**: Moonshots → High risk/reward; queue for later
- **<40**: Turtles → Avoid

**Example scoring:**

| Experiment | Effort | Prob | Upside | Speed | Learning | Total | Category |
|---|---|---|---|---|---|---|---|
| Simplify signup form | 5 | 4 | 4 | 5 | 3 | **21→84** | **Slam Dunk** |
| Add badges | 3 | 3 | 3 | 4 | 3 | **16→64** | **Quickie** |
| AI recommender | 2 | 2 | 5 | 1 | 4 | **14→56** | **Moonshot** |

---

### Step 4: Analyze Results & Learn

**The Learning Framework:**

1. **Extract the Signal**
   - "Control: 42% D7 retention. Variant: 48% D7 retention. Lift: +6 percentage points. P-value: 0.02 (significant)."

2. **Connect to Growth Model**
   - "D7 retention moved +6%. This validates our hypothesis that [Feature X] removes a retention bottleneck. Activation → Engagement → Retention flow is working."

3. **Connect to Psychology**
   - "Feature X succeeded because it reduces friction [ELMR framework: reduced Effort]. Users now discover value more easily."

4. **Decide: Ship / Iterate / Kill**
   - **Ship**: Primary metric positive, guardrails clean, segments consistent
   - **Iterate**: Directionally positive but below MDE, or mixed results
   - **Kill**: No effect or negative; guardrail violations

**Learning template:**

```markdown
### Test: Guided Onboarding Wizard

**Hypothesis**: Users don't discover Feature X; guiding them will increase adoption.

**Result**: Feature X adoption moved from 22% → 38% (+16 percentage points, p<0.01)

**Learning**: Explicit guidance + progressive disclosure removes activation barrier.

**Next Steps**: Ship to 100%; monitor retention impact (if they adopt early, do they stay?)

**Confidence**: High
```

---

## Output Template

```markdown
# Experiment Design: [Test Name]

## Step 1: Problem → Hypothesis → Evidence → Prediction

### Problem
[User problem or opportunity]

### Hypothesis
If we [change], then [metric] will [direction] by [Z%] because [mechanism].

### Evidence
- [Research finding 1]
- [Data finding 2]
- [Competitive finding 3]

### Prediction
- [Specific metric target]
- [Timeframe]

---

## Step 2: Minimum Viable Test Design

### Variation
[Exactly what changes]

### Control
[Baseline experience]

### Success Metrics

| Metric | Type | Baseline | Target | Threshold |
|--------|------|----------|--------|-----------|
| [Primary] | Primary | [X%] | [Y%] | Must hit |
| [Tradeoff 1] | Tradeoff | [X%] | ≥[threshold] | Don't degrade |

### Guardrail Metrics
- [Metric]: Should not drop below [threshold]
- [Metric]: Should not exceed [threshold]

### Sample Size & Duration
- Baseline rate: [X%]
- MDE: [Y%]
- Users per variant: [N]
- Expected duration: [X-Y weeks]
- **Note**: Run minimum 1 full week to avoid day-of-week bias

### Stopping Rules
- ✓ Reach p ≤ 0.05 → Stop and decide
- ✓ Run for [2 weeks] minimum
- ✓ If control winning → Stop early
- ✓ If guardrail breached → Stop immediately

---

## Step 3: Prioritization

| Factor | Score |
|--------|-------|
| Effort (1-5) | 5 (easy) |
| Probability (1-5) | 4 (confident) |
| Upside (1-5) | 4 (big lift) |
| Speed (1-5) | 5 (fast) |
| Learning (1-5) | 3 (medium) |
| **TOTAL** | **21 → 84** |

**Category**: Slam Dunk → Run immediately

---

## Step 4: Analysis Plan (Before Results)

**Primary metric analysis:**
- [What change = "win"?]

**Segment analysis:**
- [Will it work for all users or specific segments?]

**Learning framework:**
- [How does this fit growth model?]
- [What psychology principle does it apply?]

---

## Risks & Constraints
▲ [Assumption 1]
⚠ [Risk 1: e.g., "Holiday period may skew day-of-week effects"]

## Open Questions
- [Uncertainty 1]
- [Uncertainty 2]

## Next 2 Actions
1. [Action—often: Get traffic data to confirm sample size]
2. [Action—often: Set up experiment in test platform]
```

---

## Quality Checklist

Before launching:
- [ ] Hypothesis is specific (change → metric → amount → mechanism)
- [ ] Evidence backs hypothesis (not just gut)
- [ ] Variation is exactly defined (not vague)
- [ ] Control group preserved (50%+ in control)
- [ ] Success metrics are actionable (moving them = decision)
- [ ] Sample size calculated (not guessed)
- [ ] Run duration ≥1 week (avoids day-of-week bias)
- [ ] Stopping rules defined (no peeking!)
- [ ] Assumptions marked with ▲
- [ ] Guardrails prevent harm (quality/safety metrics)

---

## Visual Output

Hypothesis flow:
```
Problem: Users don't discover Feature X
    ↓
Hypothesis: Guided flow will increase adoption
    ↓
Evidence: 15 interviews + 40% drop-off data
    ↓
Prediction: Adoption moves from 22% → 37%
    ↓
Design: A/B test variant (guided) vs control (current)
    ↓
Analyze: Win/lose + learnings
```

---

## Output Conventions

- Mark assumptions with ▲
- Mark risks with ⚠
- Hypothesis follows exact format: "If...then...because..."
- Prioritization score clearly shown (/100)
- Guardrail metrics get special attention
- End with: Risks + Open Questions + Next 2 Actions
- Confidence Level (High / Medium / Low)
