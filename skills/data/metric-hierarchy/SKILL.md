---
name: metric-hierarchy
description: |
  Build a complete metric hierarchy (Focus → L1 → L2) using the Mixpanel framework. Transforms a business goal into a three-tier system that drives focus without losing sight of product health.
  TRIGGERS: "Build a metric hierarchy", "Design my KPI system", "Define L1 and L2 metrics", "What metrics should I track for [feature]"
topic: data
subtopic: metrics
output: Markdown metric hierarchy with Focus → L1 → L2 breakdowns, definitions, and ownership
kb-source: PM-Knowledge-Base/08-Data-Analytics/mixpanel-measurement-framework.md
---

# Metric Hierarchy (Focus → L1 → L2)

> **One-liner**: Organize metrics into three levels—a clear focus metric at top, 5-6 health categories below, and granular diagnostics at the base—so you measure what matters without losing product health.

---

## When to Use

- Launching a new product area and need to decide what metrics matter
- Current metrics dashboard is overwhelming or unclear
- Want to diagnose why a top-level metric is moving
- Building a metrics framework for your team to align around
- Designing OKRs and need clear metric-to-goal connections

---

## Required Inputs

- **Product/feature scope**: What are you responsible for? (e.g., "push notifications", "onboarding experience")
- **Business goal**: What does this product area contribute to? (e.g., "increase DAU", "improve retention")
- **Current metrics** (if any): What are you already tracking?
- **Time window**: Natural usage cycle (DAU/WAU/MAU)?
- **Segments you care about**: By platform, cohort, geography, feature?

---

## The Framework

### Step 1: Choose the Focus Metric
The single metric that best captures product success. Test it: "If we improve this number, will long-term product health improve?"

**Avoid:**
- Too abstract (e.g., "engagement" without definition)
- Easily gamed metrics (e.g., time-on-site via autoplay)
- Vanity metrics (e.g., signups without quality check)

**Use:**
- Action-based: "Daily active cash players" (not "registered users")
- Outcome-oriented: People who got value, not just visited
- Connected to business: Maps to revenue, retention, or strategic goal

### Step 2: Define the 6 L1 Categories

Map your focus metric across these six dimensions. Each has an owner and a clear definition.

| Category | What It Measures | Formula | Example |
|----------|-----------------|---------|---------|
| **Reach** | Total available users in a period | Total active users (30 days) | 500K users |
| **Activation** | % of new users hitting core value | (Users completing Eureka action ÷ new users) × 100 | 35% of cohort |
| **Active Users** | People taking key action + getting value | DAU/WAU/MAU (pick based on usage cycle) | 100K DAU |
| **Engagement** | How deeply actives use the product | Key actions ÷ active users (ALWAYS normalize) | 3.2 sessions/active user |
| **Retention** | % who return to product | Day-7 or Day-30 retention | 45% D7 retention |
| **Business-Specific** | Revenue/model-specific value | Metric unique to your model | $12 ARPU |

**Critical rule**: Every L1 metric should *protect* the focus metric, not just drive it. If you optimize only Engagement at the expense of Retention, you're broken.

### Step 3: Design L2 Metrics (Diagnostics)
For each L1 category, break down by 2-3 dimensions to understand where signal is concentrated.

**Common L2 breakdowns:**
- Platform: iOS vs Android vs web
- Segment: New users vs returning, power users vs casual
- Geography: By country or region
- Feature: Which feature adoption predicts retention?
- Cohort: By signup date or acquisition channel

**Example for Activation L1:**
| L2 Metric | Definition | Target |
|-----------|-----------|--------|
| Feature X adoption in Day 1 | % completing Feature X on Day 1 | 50% |
| Onboarding completion | % finishing tutorial | 80% |
| First action completion | % completing 1 task by Day 1 | 65% |

### Step 4: Write Definitions
Every metric needs a crystal-clear definition so teams measure the same thing.

**Template:**
- **Name**: [Metric name]
- **Definition**: [What you're measuring in plain English]
- **Formula**: [Exact calculation]
- **Time window**: [Day/Week/Month/Custom]
- **Inclusions/Exclusions**: [Who counts, who doesn't]
- **Owner**: [Team responsible]

**Example:**
- **Name**: Day-7 Retention
- **Definition**: % of users who completed at least one cash tournament within 7 days of signup
- **Formula**: (Users playing for cash within D1-D7 ÷ users signing up) × 100
- **Time window**: 7 days from signup
- **Exclusions**: Bot accounts, duplicate accounts
- **Owner**: Retention PM

### Step 5: Assign Ownership
Each metric has one owner accountable for understanding it and responding to moves.

| Metric | Owner | Review Cadence |
|--------|-------|----------------|
| Focus: Daily active cash players | Platform PM | Daily |
| L1: Registration conversion | User Mgmt PM | Weekly |
| L1: D7 cash player retention | Retention PM | Weekly |
| L2: Day-1 cash deposit rate | Onboarding PM | Daily |

### Step 6: Create Decision Rules
For each metric, define "what do we do if this moves?"

**Template:**
- If [metric] increases [X%] → [action]
- If [metric] decreases [X%] → [action]

**Examples:**
- If D7 retention drops 2%+ → Investigate new churn reason via qualitative
- If Activation rate drops 3%+ → Pause new features, focus on onboarding
- If Engagement is flat but Reach grows → Users are lower quality; adjust acquisition

---

## Output Template

```markdown
# Metric Hierarchy: [Product Area]

## Focus Metric
- **Name**: [The one metric]
- **Definition**: [What counts as success]
- **Current**: [X]
- **Target**: [Y]
- **Why this**: [How does it drive long-term value?]

## L1 Metrics (The Six Pillars)

| L1 Category | Metric | Definition | Current | Target | Owner |
|-------------|--------|-----------|---------|--------|-------|
| Reach | [name] | [def] | [X] | [Y] | [owner] |
| Activation | [name] | [def] | [X] | [Y] | [owner] |
| Active Users | [name] | [def] | [X] | [Y] | [owner] |
| Engagement | [name] | [def] | [X] | [Y] | [owner] |
| Retention | [name] | [def] | [X] | [Y] | [owner] |
| Business-Specific | [name] | [def] | [X] | [Y] | [owner] |

## L2 Diagnostics

### Activation Diagnostics
- [L2 metric 1]: [definition] — Current: [X], Target: [Y]
- [L2 metric 2]: [definition] — Current: [X], Target: [Y]

### Engagement Diagnostics
- [L2 metric 1]: [definition] — Current: [X], Target: [Y]

### Retention Diagnostics
- [L2 metric 1]: [definition] — Current: [X], Target: [Y]

## Decision Rules

| Metric | Alert Threshold | Action |
|--------|-----------------|--------|
| [L1 metric] | Down 2%+ | [Investigation or mitigation] |
| [L1 metric] | Up 5%+ | [Validation or scaling] |

## Hierarchy Visualization

```
[Focus Metric: Daily Cash Players]
  ├─ Reach: Total Active Users → L2: By Platform, Cohort
  ├─ Activation: % First Cash Play → L2: Day-1 adoption, Tutorial complete
  ├─ Engagement: Sessions per user → L2: By feature, by segment
  ├─ Retention: D7/D30 retention → L2: By acquisition source, plan
  └─ Business: ARPU, Rake per session → L2: By cohort, geography
```

## Risks & Watch-outs
▲ [Assumption 1]
⚠ [Risk 1: e.g., "Engagement can be gamed with notifications spam"]

## Open Questions
- Does [feature] adoption correlate with retention?
- How does [platform] segment compare on all metrics?

## Next 2 Actions
1. [Action—often: Get baselines for each L2 metric]
2. [Action—often: Socialize definitions with team]
```

---

## Quality Checklist

Before shipping:
- [ ] Focus metric passes "long-term health" test
- [ ] All 6 L1 categories represented (some may be zero if N/A)
- [ ] Each L1 has 2-3 L2 diagnostics
- [ ] Every metric has a crystal-clear definition
- [ ] Owners assigned to each metric
- [ ] Decision thresholds defined ("if it moves X%, we do Y")
- [ ] Assumptions marked with ▲
- [ ] L1 metrics don't conflict (e.g., Retention vs Engagement should both go up)

---

## Visual Output

Describe the hierarchy as a tree:
```
Focus: DAU Cash Players (100K)
  ├─ Reach (500K total) [Platform PM]
  ├─ Activation (35%) [Onboarding PM]
  ├─ Active Users (100K DAU) [Product PM]
  ├─ Engagement (3.2 sessions/user) [Engagement PM]
  ├─ Retention (45% D7) [Retention PM]
  └─ ARPU ($12) [Monetization PM]
```

---

## Output Conventions

- Mark assumptions with ▲
- Mark risks with ⚠
- Always include ownership (who responds when metric moves)
- End with: Open Questions + Next 2 Actions + Confidence Level (High / Medium / Low)
