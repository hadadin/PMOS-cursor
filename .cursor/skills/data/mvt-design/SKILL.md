---
name: mvt-design
description: |
  Plan a Minimum Viable Test in detail: define variation & control, calculate sample size, set success thresholds, and detect Sample Ratio Mismatch. The executable test plan.
  TRIGGERS: "Plan an MVT", "Calculate sample size", "Design a test spec", "What's the smallest test I can run", "Detect SRM"
topic: data
subtopic: experimentation
output: Markdown MVT spec with exact variation/control definition, sample size calculation, SRM detection plan
kb-source: PM-Knowledge-Base/08-Data-Analytics/experimentation.md
---

# MVT Design: Minimum Viable Test Specification

> **One-liner**: Define the smallest test that will answer your question: exact variation, control, sample size, duration, stopping rules, and how to detect if something broke.

---

## When to Use

- Have a hypothesis and need to spec it out for engineering
- Want to calculate exactly how long a test will take
- Need to define "what counts as a win"
- Planning test infrastructure and need sample size targets
- Want to detect if test setup is broken (SRM)

---

## Required Inputs

- **Hypothesis**: From experiment design
- **Primary metric baseline**: Current value (e.g., 42% D7 retention)
- **Minimum Detectable Effect (MDE)**: What change matters? (e.g., +5 percentage points)
- **Traffic volume**: Daily/weekly active users
- **Time constraint**: How fast do you need results?

---

## The Framework

### Step 1: Define Variation & Control with Precision

**Control = Current Experience**
The baseline. What do 50% (or 90% if risk-averse) of users get?

```markdown
### Control
Onboarding experience:
- 8-step form (email, password, name, age, interests, location, payment, ToS)
- No progressive disclosure
- All fields required on initial load
- Skip button not shown
```

**Variation = The Change**
Exactly what is different?

```markdown
### Variation (Variant A)
Onboarding experience:
- 3-step progressive profiling
  - Step 1: email + password + name (required)
  - Step 2: interests + preferences (optional, after first action)
  - Step 3: payment info (only after completing first tournament)
- Progressive disclosure: Fields appear one-by-one
- Skip buttons on optional steps
- Achievement badge for completion
```

**Rollout Details:**
```markdown
- 50% traffic to control, 50% to variant
- Assignment method: Consistent user ID (repeat sessions get same variant)
- Device eligibility: Mobile app, iOS 12+
- Geography: US only (no GDPR complications for first test)
- Excludes: Returning users, users in VIP tier, A/A test group

Sample calculation:
- Baseline D1 completion: 62%
- MDE: 5 percentage points (67%)
- Power: 80%
- Significance level: 95% (p<0.05)
- → N = 1,500 per variant
- → Need 3,000 total new users
- → DAU = 10,000; ~30% new users = 3,000/day
- → Duration: 1 day minimum, but run 2 weeks to capture weekly variation
```

### Step 2: Calculate Sample Size

**The inputs:**

| Parameter | Explanation | Example |
|-----------|-------------|---------|
| **Baseline rate** | Current metric value | 62% D1 completion |
| **MDE** | Minimum effect you care about | 5 percentage points (67%) |
| **Power** | Prob. detecting real effect (if it exists) | 80% (20% false negative risk) |
| **Significance level** | Threshold for "real" | p < 0.05 (95% confidence) |

**Sample size lookup table (for proportion tests):**

```
Baseline: 60%, MDE: 5%, Power: 80%, α: 0.05

Sample Size per Variant: ~1,500 users
Total Sample Needed: 3,000 users
At 3,000 DAU: ~1 day (but run 2+ weeks for stability)
At 1,000 DAU: ~3 days (run 2+ weeks)
At 500 DAU: ~6 days (run 2+ weeks)
```

**Critical rule:** Run minimum 1-2 weeks even if you hit sample size in 1 day.

Why? Day-of-week effects, platform variations, and seasonality can create noise.

### Step 3: Define Success Thresholds

**Primary Metric Success:**
```markdown
### Primary Metric: D1 Completion Rate

**Baseline**: 62%
**Target**: 67% (5 percentage point lift)
**Minimum to ship**: 65% (3 percentage point lift, p < 0.05)
**Maximum acceptable failure**: 60% (no regression; p < 0.05)

**Decision rule:**
- If variant ≥ 65% AND p < 0.05 → Ship
- If variant 62-64% or p > 0.05 → Iterate or kill
- If variant < 60% → Kill (regression)
```

**Guardrail Metrics:**
```markdown
### Guardrail 1: Support Tickets

**Baseline**: 1.5 tickets per 100 new users
**Acceptable threshold**: ≤ 2.0 (don't increase >33%)

Decision rule: If support tickets spike >2.0, stop test and investigate

### Guardrail 2: Churn Rate

**Baseline**: 2.0% daily churn
**Acceptable threshold**: ≤ 2.5% (don't increase >25%)

Decision rule: If churn increases >2.5%, investigate before shipping
```

### Step 4: Detect Sample Ratio Mismatch (SRM)

**What is SRM?**
Your control/variant split should match expected ratio (e.g., 50/50).

If not, something is broken:
- Traffic assignment bug
- Bot activity
- User deletion
- Test platform issue

**SRM Detection:**

```markdown
### SRM Check

After 1 day of data:
- Control: 1,450 users (expected 1,500)
- Variant: 1,480 users (expected 1,500)
- Ratio: 49.5% / 50.5% ✓ OK (within 1-2%)

Alert if ratio deviates >5%:
- Control: 1,300 users (43.3%)
- Variant: 1,700 users (56.7%)
- Ratio: Off by 13 percentage points ⚠️ PROBLEM

**Action**: Stop test, investigate traffic assignment, fix bug, restart
```

**Chi-square SRM test:**
```
χ² = (|observed - expected|)² / expected

Expected per variant: 1,500
Observed control: 1,300
Observed variant: 1,700

χ² = (1300-1500)²/1500 + (1700-1500)²/1500
   = 26.7 + 26.7 = 53.4

Threshold: χ² > 3.84 → Problem
Result: 53.4 >> 3.84 → **SRM detected; stop test**
```

### Step 5: Design the Rollout Plan

**Canary Phase:**
```markdown
### Canary (1-3 days, 5-10% traffic)

Variant exposed to: 5% of new users (500 users/day if 10K DAU)

Monitor:
- Crashes / errors (should be <0.1%)
- Basic funnel (Step 1 completion >90%)
- No data corruption

Decision:
- If crashes/errors acceptable → Ramp to 25%
- If problems detected → Fix and restart
```

**Beta Phase:**
```markdown
### Beta (3-7 days, 25% traffic)

Variant exposed to: 25% of new users

Monitor:
- Adoption rate (is target moving?)
- Completion rate
- Error patterns
- Early segment analysis

Decision:
- If moving toward MDE → Ramp to 50%
- If moving away or no movement → Iterate or kill before scaling
```

**Full Phase:**
```markdown
### Full Rollout (1-2 weeks, 50% traffic)

Run A/B test to full statistical power.

Monitor:
- Primary metric vs control
- All guardrail metrics
- Segment-level performance
- Platform differences (mobile/web if applicable)

Decision:
- If p < 0.05 + lift ≥ MDE → Ship to 100%
- If directional but underpowered → Run longer or iterate
- If negative or guardrails breach → Kill
```

---

## Output Template

```markdown
# MVT Design: [Test Name]

## Variation & Control Definition

### Control Experience
[Exact description of what 50% of users see]

### Variant A: [Name]
[Exact description of what 50% of users see]

### Rollout Parameters
- **Traffic split**: 50% control / 50% variant
- **Assignment method**: Consistent user ID
- **Eligibility**: [Device, geography, user type]
- **Exclusions**: [Who's not in the test]

---

## Sample Size Calculation

| Parameter | Value |
|-----------|-------|
| Baseline rate | 62% |
| MDE | 5 percentage points |
| Power | 80% |
| Significance level | α = 0.05 |
| **Sample per variant** | **1,500 users** |
| **Total sample** | **3,000 users** |
| **Expected duration** | **2 weeks** (minimum 1 week) |

---

## Success Thresholds

### Primary Metric: D1 Completion

| Scenario | Threshold | Decision |
|----------|-----------|----------|
| Variant ≥ 65% + p < 0.05 | Win | **SHIP** |
| Variant 62-64% or p > 0.05 | Directional | Iterate or kill |
| Variant < 60% | Loss | **KILL** (regression) |

### Guardrail Metrics

| Metric | Baseline | Max Acceptable | Action if Breached |
|--------|----------|---|---|
| Support tickets | 1.5/100 users | ≤ 2.0 | Investigate; consider pausing |
| Churn rate | 2.0% | ≤ 2.5% | Investigate; consider pausing |

---

## SRM (Sample Ratio Mismatch) Detection

**Expected ratio**: 50% control / 50% variant

**Alert if**: Ratio deviates >5%

**Validation query**:
```sql
SELECT
  variant,
  COUNT(DISTINCT user_id) as users,
  ROUND(100.0 * COUNT(*) / SUM(COUNT(*)) OVER(), 1) as percent
FROM test_assignment
WHERE DATE(timestamp) >= '2026-04-01'
GROUP BY variant;
```

**Expected output**: Control: 50% ± 2%, Variant: 50% ± 2%

**If SRM detected**: Stop test immediately; investigate traffic assignment bug.

---

## Rollout Plan

### Phase 1: Canary (Days 1-3, 5% traffic)
- Monitor: Crashes, basic funnel, errors
- Success criteria: <0.1% crash rate
- Go/No-Go: Fix bugs or proceed

### Phase 2: Beta (Days 3-7, 25% traffic)
- Monitor: Adoption rate, completions, segments
- Success criteria: Moving toward MDE
- Go/No-Go: Continue to full or iterate

### Phase 3: Full (Days 7-21, 50% traffic)
- Monitor: Statistical significance, guardrails, segments
- Success criteria: p < 0.05 + lift ≥ MDE
- Decision: Ship / Iterate / Kill

---

## Data Validation

Daily queries to run:

```sql
-- Event volume check
SELECT DATE(timestamp), COUNT(*) as event_count
FROM test_events
GROUP BY DATE(timestamp)
ORDER BY timestamp DESC;

-- Null values check
SELECT COUNT(*) as invalid_events
FROM test_events
WHERE user_id IS NULL OR variant IS NULL;

-- SRM check
SELECT variant, COUNT(DISTINCT user_id) as users
FROM test_assignment
GROUP BY variant;

-- Primary metric calculation
SELECT
  variant,
  COUNT(DISTINCT CASE WHEN completion_event THEN user_id END) /
  COUNT(DISTINCT user_id) as completion_rate
FROM test_users
GROUP BY variant;
```

---

## Risks & Watch-outs
▲ [Assumption 1]
⚠ [Risk 1: e.g., "Day-of-week effects may skew results"]

## Open Questions
- [Uncertainty 1]
- [Uncertainty 2]

## Next 2 Actions
1. [Action—often: Get engineering estimate for implementation]
2. [Action—often: Set up experiment platform + validation queries]
```

---

## Quality Checklist

Before launching:
- [ ] Variation precisely defined (engineer can build it exactly)
- [ ] Control clearly specified (no ambiguity)
- [ ] Sample size calculated (not guessed)
- [ ] Success threshold is specific (not "improve a lot")
- [ ] Guardrails defined (prevents shipping harm)
- [ ] SRM detection plan in place
- [ ] Minimum 1-2 week run time
- [ ] Stopping rules defined (no peeking!)
- [ ] Assumptions marked with ▲
- [ ] Data validation queries ready

---

## Visual Output

Timeline diagram:
```
Day 1-3:   Canary (5%)     Monitor for crashes/errors
Day 3-7:   Beta (25%)      Monitor for adoption trend
Day 7-21:  Full (50%)      Run to statistical significance

                           Ship if: p<0.05 + lift≥MDE
```

---

## Output Conventions

- Mark assumptions with ▲
- Mark risks with ⚠
- Sample size table clearly shown
- Success thresholds are binary (Ship / Iterate / Kill)
- SRM check included from day 1
- End with: Data Validation Queries + Next 2 Actions
- Confidence Level (High / Medium / Low) for test success
