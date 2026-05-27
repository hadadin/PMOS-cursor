---
name: experiment-prioritization
description: |
  Prioritize a backlog of experiments using a 5-factor scoring matrix (Impact, Confidence, Ease, Speed, Learning). Rank which tests to run first.
  TRIGGERS: "Prioritize experiments", "Which test should we run next", "Score this experiment", "Build an experiment backlog"
topic: data
subtopic: experimentation
output: Markdown with prioritized experiment list, scores, and portfolio strategy
kb-source: PM-Knowledge-Base/08-Data-Analytics/experimentation.md
---

# Experiment Prioritization: 5-Factor Scoring Matrix

> **One-liner**: Score each test on Impact, Confidence, Ease, Speed, and Learning. Run Slam Dunks first, then Quickies, then Moonshots. Avoid Turtles.

---

## When to Use

- Have a backlog of 5+ experiment ideas
- Need to decide which test to run next
- Want to balance quick wins with ambitious bets
- Building a quarterly experimentation roadmap
- Want to maximize learning velocity across the team

---

## Required Inputs

- **Experiment backlog**: List of hypotheses/test ideas with basic info
- **Current constraints**: Team capacity, time available, traffic/users
- **Strategic goals**: What are you trying to learn/improve?
- **Portfolio targets**: What's your ideal mix of quick wins vs moonshots?

---

## The Framework

### Step 1: Prepare the Experiment List

Gather all test ideas. For each, capture:
- **Hypothesis**: What are you testing?
- **Primary metric**: What changes?
- **Expected impact**: How much lift?
- **Implementation complexity**: Small/Medium/Large
- **Learning value**: Does it test a core assumption?

**Example backlog:**

| ID | Hypothesis | Primary Metric | Expected Lift |
|-----|-----------|---|---|
| 1 | Simplify signup form | D1 completion | +8% |
| 2 | Add achievement badges | Weekly engagement | +12% |
| 3 | AI recommendation engine | Feature adoption | +25% |
| 4 | Mobile app redesign | D7 retention | +5% |
| 5 | Change button color | Feature X adoption | +3% |
| 6 | In-app help overlay | Support tickets | -20% |

### Step 2: Score on 5 Factors (1-5 scale)

**Factor 1: Effort (1-5)**
How much work to build and test?
- 5 = Simple config change (<1 week)
- 4 = Minor UI tweak (1 week)
- 3 = New component (2 weeks)
- 2 = New feature (3-4 weeks)
- 1 = Major system change (4+ weeks)

**Factor 2: Probability of Success (1-5)**
How confident the test will work?
- 5 = Evidence-backed; similar ideas worked
- 4 = Plausible; some supporting data
- 3 = Reasonable hypothesis; limited evidence
- 2 = Speculative; little evidence
- 1 = Wild guess; no supporting data

**Factor 3: Upside / Impact (1-5)**
How big is the potential win?
- 5 = >15% lift in metric OR significant business outcome
- 4 = 10-15% lift
- 3 = 5-10% lift
- 2 = 2-5% lift
- 1 = <2% lift

**Factor 4: Speed (1-5)**
How fast will you get results?
- 5 = <2 weeks (high-frequency events, large user base)
- 4 = 2-4 weeks
- 3 = 4-6 weeks
- 2 = 6-10 weeks
- 1 = 10+ weeks

**Factor 5: Learning Value (1-5)**
How much do you learn even if it fails?
- 5 = Validates/kills major assumption
- 4 = Important question answered
- 3 = Clarifies a feature area
- 2 = Incremental learning
- 1 = Low learning regardless of outcome

### Step 3: Calculate Composite Scores

**Scoring method:**
Create two composite scores to plot on a 2x2 matrix.

**Composite 1: Execution Index** = Effort + Speed
- High (8-10) = Easy to run fast
- Low (2-4) = Hard and slow

**Composite 2: Value Index** = Impact + Confidence + Learning
- High (13-15) = High impact, confident, good learning
- Low (3-5) = Low impact, uncertain, limited learning

Or use a simpler **Overall Score** = Sum of 5 factors (out of 25)
- 20-25: Slam Dunks
- 15-20: Quickies
- 10-15: Moonshots
- <10: Turtles

**Example scoring:**

| Test ID | Effort | Prob | Upside | Speed | Learning | Total | Category |
|---------|--------|------|--------|-------|----------|-------|----------|
| 1. Simplify signup | 5 | 4 | 4 | 5 | 3 | **21** | **Slam Dunk** |
| 2. Achievement badges | 3 | 3 | 3 | 4 | 3 | **16** | **Quickie** |
| 3. AI recommender | 2 | 2 | 5 | 1 | 4 | **14** | **Moonshot** |
| 4. Mobile redesign | 1 | 3 | 4 | 1 | 3 | **12** | **Moonshot** |
| 5. Button color | 5 | 2 | 1 | 5 | 1 | **14** | **Turtle** |
| 6. Help overlay | 4 | 4 | 3 | 4 | 3 | **18** | **Quickie** |

### Step 4: Classify into Categories

Based on overall score:

| Score | Category | What It Means | Strategy |
|-------|----------|---------------|----------|
| 20-25 | **Slam Dunk** | High impact, easy, fast, confident | Run immediately; no debate |
| 15-20 | **Quickie** | Medium effort, solid learning, reasonable speed | Run soon; can do multiple per quarter |
| 10-15 | **Moonshot** | High upside but uncertain/slow/hard | Run 1-2 per quarter; high risk/reward |
| <10 | **Turtle** | Low upside, high effort, uncertain | Avoid; only if strategic requirement |

### Step 5: Plan Portfolio Strategy

**Quarterly Portfolio Example:**

```markdown
## Q2 Experimentation Plan

### Slam Dunks (Run immediately)
1. Simplify signup form (Score: 21)
   - Timeline: Week 1-2
   - Expected impact: +8% D1 completion
   - Owner: Onboarding PM

2. Help overlay (Score: 18)
   - Timeline: Week 3-4
   - Expected impact: -20% support tickets
   - Owner: Support PM

### Quickies (Run 6-8 tests)
1. Achievement badges (Score: 16)
   - Timeline: Week 5-8
   - Expected impact: +12% weekly engagement
   - Owner: Engagement PM

2. [5 more quickies queued]

### Moonshots (Run 1-2 tests)
1. AI recommendation engine (Score: 14)
   - Timeline: Week 9-16 (long-running)
   - Expected impact: +25% feature adoption
   - Owner: Growth PM
   - Contingency: If Slam Dunks show diminishing returns, pivot here

### Turtles (Avoid)
1. Button color (Score: 14) → **SKIP** (low upside, no learning)
```

**Portfolio balance:**
- **Run 3-5 Slam Dunks per quarter** (no-brainers)
- **Run 8-12 Quickies per quarter** (rapid learning cycle)
- **Run 1-2 Moonshots per quarter** (ambitious bets)
- **Run 0 Turtles** (time waste)

### Step 6: Create Prioritized Backlog

Rank by category, then by score within category.

| Rank | Test | Score | Category | Timeline | Owner | Status |
|------|------|-------|----------|----------|-------|--------|
| 1 | Simplify signup | 21 | Slam Dunk | Week 1-2 | Alice | Ready to launch |
| 2 | Help overlay | 18 | Quickie | Week 3-4 | Bob | Scheduled |
| 3 | Achievement badges | 16 | Quickie | Week 5-6 | Charlie | Scoped |
| 4 | Referral incentives | 15 | Quickie | Week 7-8 | Diana | In backlog |
| 5 | AI recommender | 14 | Moonshot | Week 9-16 | Eve | Pending design |
| 6 | Button color | 14 | Turtle | - | - | **SKIP** |

---

## Output Template

```markdown
# Experiment Prioritization

## Experiment Backlog & Scores

| Test ID | Hypothesis | Effort | Prob | Upside | Speed | Learning | Total | Category |
|---------|-----------|--------|------|--------|-------|----------|-------|----------|
| 1 | [Hypothesis] | 5 | 4 | 4 | 5 | 3 | **21** | Slam Dunk |
| 2 | [Hypothesis] | 3 | 3 | 3 | 4 | 3 | **16** | Quickie |
| 3 | [Hypothesis] | 2 | 2 | 5 | 1 | 4 | **14** | Moonshot |

---

## Category Breakdown

### Slam Dunks (Score 20-25) — Run These First
1. [Test 1] — Score: 21 — Timeline: Week 1-2
2. [Test 2] — Score: 20 — Timeline: Week 3-4

### Quickies (Score 15-20) — Run Multiple Per Quarter
1. [Test 1] — Score: 18 — Timeline: Week 5-6
2. [Test 2] — Score: 16 — Timeline: Week 7-8
3. [Test 3] — Score: 15 — Timeline: Week 9-10

### Moonshots (Score 10-15) — Pick 1-2 Per Quarter
1. [Test 1] — Score: 14 — Timeline: Week 11-18 (long-running)
2. [Test 2] — Score: 12 — Timeline: Pending Slam Dunk results

### Turtles (Score <10) — Skip These
1. [Test 1] — Score: 8 — Reason: Low upside, no learning value

---

## Portfolio Strategy

**Q2 Plan (13 weeks, 1 team, 2 experiments running in parallel max):**

- **Weeks 1-2**: Slam Dunk 1 (Simplify signup)
- **Weeks 3-4**: Slam Dunk 2 (Help overlay)
- **Weeks 5-10**: 3 Quickies running sequentially
- **Weeks 9-18**: 1 Moonshot (long-running in background)

**Expected outcomes:**
- 5 high-confidence tests completed (Slam Dunks)
- 8 learning opportunities (Quickies)
- 1 ambitious bet with potential for huge lift (Moonshot)
- 0 time wasted on low-ROI tests

---

## Prioritized Roadmap

| Rank | Test | Owner | Timeline | Expected Impact | Status |
|------|------|-------|----------|-----------------|--------|
| 1 | [Test 1] | [Owner] | [When] | [Impact] | Ready |
| 2 | [Test 2] | [Owner] | [When] | [Impact] | Next |

---

## Scoring Rubric Reference

**Effort (1-5):**
- 5: Config change, <1 week
- 4: Minor UI, 1 week
- 3: New component, 2 weeks
- 2: New feature, 3-4 weeks
- 1: Major system, 4+ weeks

**Probability (1-5):**
- 5: Evidence-backed; similar worked
- 4: Plausible; some data
- 3: Reasonable; limited evidence
- 2: Speculative; little evidence
- 1: Wild guess; no data

**Upside (1-5):**
- 5: >15% lift
- 4: 10-15% lift
- 3: 5-10% lift
- 2: 2-5% lift
- 1: <2% lift

**Speed (1-5):**
- 5: <2 weeks
- 4: 2-4 weeks
- 3: 4-6 weeks
- 2: 6-10 weeks
- 1: 10+ weeks

**Learning (1-5):**
- 5: Kills/validates major assumption
- 4: Important question answered
- 3: Clarifies feature area
- 2: Incremental learning
- 1: Low learning value

---

## Risks & Watch-outs
▲ [Assumption 1]
⚠ [Risk 1: e.g., "Moonshots may monopolize resources if they run long"]

## Open Questions
- Are there quick wins we're missing?
- Which Moonshot should we pick first?

## Next 2 Actions
1. [Action—often: Socialize prioritization with team]
2. [Action—often: Launch first Slam Dunk]
```

---

## Quality Checklist

Before shipping:
- [ ] All experiments scored consistently (same rubric)
- [ ] Categories clear (Slam Dunk vs Quickie vs Moonshot vs Turtle)
- [ ] Portfolio balanced (3-5 Slam Dunks, 8-12 Quickies, 1-2 Moonshots, 0 Turtles)
- [ ] Timeline realistic (consider parallel vs sequential)
- [ ] Owner assigned to each test
- [ ] Turtles explicitly identified and skipped
- [ ] Assumptions marked with ▲
- [ ] Team alignment on approach

---

## Visual Output

2x2 Matrix (Execution Index vs Value Index):

```
        High Value
           ↑
   MOONSHOTS│  SLAM DUNKS
           │
    Easy/  │
    Fast   │
           │
    ───────┼─────────→ Easy/Fast
           │
   QUICKIES│  TURTLES
           │
        Low Value
```

Or simple funnel:

```
Total Ideas: 20
  ↓
Slam Dunks (20-25): 2 tests → Run immediately
  ↓
Quickies (15-20): 8 tests → Run 2-3 per month
  ↓
Moonshots (10-15): 2 tests → Pick 1-2 per quarter
  ↓
Turtles (<10): 8 tests → Skip
```

---

## Output Conventions

- Mark assumptions with ▲
- Mark risks with ⚠
- Scoring table clearly shows all 5 factors
- Categories color-coded or clearly labeled
- Portfolio strategy explicitly stated
- End with: Prioritized Roadmap + Next 2 Actions
- Confidence Level (High / Medium / Low) on portfolio balance
