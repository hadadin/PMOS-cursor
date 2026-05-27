---
name: altitude-map
description: |
  Create a 7-step altitude map that connects your product work to supervisor goals and organizational strategy. Ensures every feature you ship ladders up to business value.
  TRIGGERS: "Align my metrics to company goals", "Create an altitude map", "Connect product metrics to strategy", "Show how my work drives [manager's] OKRs"
topic: data
subtopic: metrics
output: Markdown with three scorecards (Supervisor's, Altitude, Solution)
kb-source: PM-Knowledge-Base/08-Data-Analytics/altitude-maps.md
---

# Altitude Map: Strategic Alignment (Supervisor Goals → Your Metrics → Solutions)

> **One-liner**: Map your product work up three levels to company/supervisor goals, ensuring every feature directly moves the metrics your boss cares about.

---

## When to Use

- Starting a new strategic initiative and need to define success
- Unclear how your work connects to company strategy
- Building OKRs and want to validate alignment
- Deciding between two features and need to prioritize by business impact
- Communicating to leadership how your work drives their goals
- Discovering disconnect between your metrics and what leadership wants

---

## Required Inputs

- **Supervisor's goals**: What does your manager want to achieve? (e.g., "Increase D30 retention from 40% to 50%")
- **Product area scope**: What do you own? (e.g., "onboarding experience for new players")
- **Current metrics**: What are you already tracking?
- **Business context**: Why does this matter? (e.g., "CAC is high; retention is critical to LTV")
- **Solutions you're considering**: What features/changes are you thinking about?

---

## The Framework

### Step 1: Identify the Three Altitudes

Create a visual stack showing where you sit in the organization.

```
Altitude 1 (Highest):  Company Goal → Revenue, MAU, market share
                              ↓
Altitude 2 (Middle):   Supervisor's Goal → Retention rate, engagement, feature adoption
                              ↓
Altitude 3 (Your Work): Your Metrics → D1 completion rate, feature discovery, time-to-value
                              ↓
                        Features/Solutions → Guided flow, achievement badges, smart defaults
```

**Key rule**: If you can't map from Altitude 3 → 2 → 1, the work is probably misaligned.

### Step 2: Build Supervisor's Scorecard

What does your manager actually care about? Write it down precisely.

| Goal | Definition | Baseline | Target | Cadence | Why It Matters |
|------|-----------|----------|--------|---------|----------------|
| D30 Retention | % users active within 30 days of signup | 40% | 50% | Weekly | Directly impacts LTV |
| Feature Adoption | % users discovering [feature] | 22% | 35% | Weekly | Core to engagement story |
| Support tickets | Reduction in onboarding friction | 1.2/user | 0.8/user | Weekly | Ops efficiency |

**Be specific:**
- Not "improve retention" → "move D30 from 40% to 50%"
- Not "better onboarding" → "increase tutorial completion from 62% to 75%"

### Step 3: Translate to Your Metrics

Don't jump straight to solutions. First, identify the product metrics that directly influence your supervisor's goals.

**Translation rule**: For each supervisor goal, identify 2-3 product metrics you directly control.

| Supervisor Goal | Your Metric | Hypothesis | Target Impact |
|-----------------|-------------|-----------|----------------|
| D30 Retention ↑ 10% | Feature X Completion Rate | Users who adopt Feature X early have 2.3x retention | +2% D30 per 5% completion rise |
| D30 Retention ↑ 10% | Time-to-Value | Each hour we reduce = +0.3% D30 retention | +1.5% D30 if we cut from 4.2h to 1.5h |
| Support tickets ↓ 30% | Onboarding clarity | Users confused → more support tickets | -0.2 tickets per 10% clarity improvement |

### Step 4: Create Altitude Scorecard

Define the specific product metrics you'll track that ladder to supervisor's goals.

| Your Metric | Definition | Baseline | Impact on Supervisor Metric | Cadence |
|-------------|-----------|----------|------------------------------|---------|
| Feature X Completion | % new users completing core task | 32% | +0.8% D30 per 5% increase | Daily |
| Time-to-Value | Hours from signup to first outcome | 4.2h | -0.3% D30 per 1 hour reduction | Daily |
| Onboarding NPS | Post-tutorial survey (0-10) | 22 | Proxy for friction (lower NPS = higher churn) | Weekly |

### Step 5: Map Solution Space

What features or changes are you considering? For each, document its target and expected impact.

| Solution | Problem It Solves | Target Metric | Effort | Expected Impact |
|----------|------------------|---------------|--------|-----------------|
| Guided onboarding flow | Users don't discover Feature X | Feature X Completion | Medium | +8 points |
| Smart defaults | Users waste time on config | Time-to-Value | Small | -1 hour |
| Achievement badges | Users lack motivation to return | Weekly Active Users | Small | +5% WAU |
| In-app help overlay | Confusion points | Onboarding NPS | Small | +8 points |

### Step 6: Write Solution Stories

For each solution, explain the user/business value narrative.

**Template:**
- **User problem**: What friction point does this solve?
- **Solution**: How does it remove friction?
- **Mechanism**: Why will this move the metric?
- **Target audience**: Who benefits most?
- **Business impact**: How does this ladder to supervisor's goal?

**Example - Guided Onboarding Flow:**

*User problem*: New players don't understand where to start; 30% abandon before first tournament.

*Solution*: Progressive onboarding that walks users through Feature X (value moment) in 90 seconds with clear, visual steps.

*Mechanism*: By making Feature X explicit + rewarding (badges), we reduce cognitive friction ("where do I start?") and surface the core feature.

*Target audience*: New players, especially those struggling with complexity.

*Business impact*: Feature X adoption → early habit formation → +0.8% D30 retention per 5% adoption lift. If we move adoption from 32% to 40%, that's +1.3% D30 retention, directly moving supervisor's goal.

### Step 7: Build Solution Scorecards

Define quantitative success for each solution. What counts as a win?

**For Guided Onboarding:**

| KPI | Definition | Success Threshold | Current | Measurement |
|-----|-----------|------------------|---------|-------------|
| Feature X Completion | % of new users completing flow | 40% (vs 32%) | 32% | Event tracking, daily |
| Tutorial Completion | % who start and finish | 85% | ~70% | Event tracking, daily |
| Time-to-Value | Median hours to first outcome | 3.5h (vs 4.2h) | 4.2h | Session tracking |
| Feature Adoption (D7) | % using Feature X by day 7 | 52% (vs 42%) | 42% | Cohort analysis |
| D30 Retention Impact | Move in D30 retention | +1% baseline | 40% | Cohort comparison, weekly |
| User Satisfaction | Post-tutorial NPS | 40+ (vs 22) | 22 | In-app survey |

---

## Output Template

```markdown
# Altitude Map: [Initiative Name]

## Altitudes Identified
- **Altitude 1** (Company): [goal + metric]
- **Altitude 2** (Supervisor): [goal + metric]
- **Altitude 3** (Your Work): [3-4 metrics you control]

## Supervisor's Scorecard

| Goal | Definition | Baseline | Target | Cadence |
|------|-----------|----------|--------|---------|
| [Goal 1] | [Def] | [X] | [Y] | Weekly |
| [Goal 2] | [Def] | [X] | [Y] | Weekly |

## Translation: Why These Metrics Matter

[Narrative: How do your metrics drive supervisor's metrics? 2-3 sentences per goal]

## Altitude Scorecard (Your Metrics)

| Metric | Definition | Baseline | Target | Impact | Cadence |
|--------|-----------|----------|--------|--------|---------|
| [Your metric 1] | [Def] | [X] | [Y] | +[Z] on D30 | Daily |

## Solution Space

| Solution | Problem | Target Metric | Effort | Expected Impact |
|----------|---------|---------------|--------|-----------------|
| [Sol 1] | [Problem] | [Metric] | [Effort] | [Impact] |

## Solution Qualitative Descriptions

### Solution 1: [Name]
- **Problem solved**: [User problem]
- **How it works**: [Mechanism]
- **Audience**: [Who benefits]
- **Expected result**: [Impact on altitude metrics]

## Solution Scorecards

### Solution 1: [Name]
| KPI | Definition | Success | Current | Owner | Cadence |
|-----|-----------|---------|---------|-------|---------|
| [Primary KPI] | [Def] | [Target] | [Baseline] | [Owner] | Daily |
| [Secondary KPI] | [Def] | [Target] | [Baseline] | [Owner] | Daily |

## Hierarchy Visualization

```
[Company Goal: Revenue]
  ↓
[Supervisor Goal: D30 Retention 40% → 50%]
  ├─ Your Metric: Feature X Completion 32% → 40%
  │   Solution: Guided onboarding (+8 points)
  └─ Your Metric: Time-to-Value 4.2h → 3.5h
      Solution: Smart defaults (-1 hour)
```

## Validation

- [ ] Does this move supervisor's metric? (Yes/No + evidence)
- [ ] Are we measuring the right things? (Yes/No + gaps)
- [ ] Can we actually influence these metrics? (Yes/No + constraints)

## Risks & Watch-outs
▲ [Assumption 1]
⚠ [Risk 1]

## Open Questions
- [Uncertainty 1]
- [Uncertainty 2]

## Next 2 Actions
1. [Action—often: get baseline data for altitude metrics]
2. [Action—often: socialize altitude map with supervisor]
```

---

## Quality Checklist

Before shipping:
- [ ] Supervisor's goals are specific (not vague)
- [ ] Your metrics directly ladder to supervisor's goals
- [ ] Each solution has a clear user problem it solves
- [ ] Success scorecards include primary and secondary KPIs
- [ ] Validation addresses "does this actually move supervisor's metric?"
- [ ] Assumptions marked with ▲
- [ ] Risks marked with ⚠

---

## Visual Output

Describe as a three-level pyramid:

```
        [Company Goal]
              ↓
      [Supervisor Goal]
              ↓
      [Your 3 Metrics]
              ↓
    [Features/Solutions]
```

---

## Output Conventions

- Mark assumptions with ▲
- Mark risks with ⚠
- Always include validation ("does this move supervisor's goal?")
- End with: Open Questions + Next 2 Actions + Confidence Level (High / Medium / Low)
