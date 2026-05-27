---
name: north-star-definition
description: |
  Select your North Star metric and build an input metric tree. Translate company goals into one clear metric, then design 2-4 L1 inputs that explain how you'll drive it.
  TRIGGERS: "Define my North Star", "Build a KPI tree", "What should be our key metric", "Design metric hierarchy from scratch"
topic: data
subtopic: metrics
output: Markdown with North Star definition and input metric tree (Focus → L1 → L2)
kb-source: PM-Knowledge-Base/08-Data-Analytics/mixpanel-measurement-framework.md
---

# North Star Definition & Input Metric Tree

> **One-liner**: Choose one metric that represents complete product success, then map 2-4 L1 input metrics that collectively explain how you'll move it.

---

## When to Use

- Starting a product from scratch and need to define what success looks like
- Current metric dashboard is confusing; want one clear North Star
- Building OKRs and need to align the team around one metric
- Scaling a team and need a shared definition of "winning"
- Determining feature prioritization—which features move the needle on the NS?

---

## Required Inputs

- **Product/business model**: What do you build? (e.g., "real-money skill games", "SaaS productivity tool")
- **Core business goal**: What's the long-term play? (e.g., "maximize revenue", "build habit loops", "reduce churn")
- **User value prop**: What do users get out of your product?
- **Monetization model**: How do you make money? (subscription, rake, ads, freemium, etc.)
- **Current metrics** (if any): What are you already tracking?

---

## The Framework

### Step 1: Identify Candidate North Stars

**What makes a good North Star?**
1. **Leads to long-term health**: If you improve it, does the business improve in 6-12 months?
2. **Not easily gamed**: Can't be artificially inflated through dark patterns (e.g., autoplay spam)
3. **Actionable**: Team can influence it through product decisions
4. **Measurable**: Can be tracked consistently with available data
5. **Connects to business value**: Links directly to revenue, retention, or strategic goal

**Common North Stars by model:**

| Model | Typical North Star | Why It Works |
|-------|-------------------|------------|
| SaaS subscription | Weekly/Monthly Active Users | Captures both activation + retention |
| E-commerce | Weekly Active Buyers | Shows both discovery and repeat purchase |
| Gaming (rake) | Daily Active Cash Players | True engagement = monetizable |
| Creator platform | Creator Activity Rate | Creators drive content; content drives growth |
| Messaging | Daily Active Users | Simple, predicts retention |
| Marketplace | Transaction volume or GMV | Shows buyer + seller health |

**Papaya Gaming example candidates:**
- Daily Active Cash Players (users playing for real money)
- Weekly Active Cash Players
- Cash deposited per period

### Step 2: Apply the North Star Test

For each candidate, ask: "If we improve this metric, will long-term product health improve?"

| Candidate | Test Result | Reasoning | Verdict |
|-----------|------------|-----------|---------|
| Daily Active Cash Players | YES | Real engagement = retention + revenue | **STRONG CANDIDATE** |
| Total Signups | NO | Signups don't predict revenue or retention | Vanity metric |
| Time in App | MAYBE | Can be gamed; doesn't guarantee value | Weak candidate |
| Feature X Adoption | NO | Too specific; part of a larger goal | Input metric, not NS |
| Cash Deposited | YES | Direct revenue; predicts LTV | **STRONG CANDIDATE** |

**Winner**: Choose the metric that best balances leading (predicts future) and lagging (confirms past) signals.

### Step 3: Define the North Star Precisely

Write an airtight definition. This is what the whole company aligns to.

**North Star Definition Template:**

- **Name**: [One clear metric name]
- **Definition**: [What counts as "active" or "successful"]
- **Formula**: [Exact calculation]
- **Time window**: [DAU/WAU/MAU/Custom]
- **Why this metric**: [How does it drive business value?]
- **What it includes**: [Who counts?]
- **What it excludes**: [Who doesn't count?]
- **Owner**: [Who's accountable?]
- **Current baseline**: [Where are we now?]
- **6-month target**: [Where do we want to be?]

**Example:**

- **Name**: Daily Active Cash Players
- **Definition**: Unique users who completed at least one paid tournament (played for real money) within a 24-hour period
- **Formula**: DISTINCT(user_id) WHERE tournament_entry_fee > 0 AND DATE(timestamp) = TODAY()
- **Time window**: Daily (rolling 24-hour window)
- **Why this metric**: Cash play is the moment a player proves commitment + willingness to pay. This metric combines activation (they play) + monetization (they pay) + engagement (daily cadence). It's a leading indicator for LTV and directly enables revenue growth.
- **Includes**: All registered, verified users with valid payment methods
- **Excludes**: Bot accounts, duplicate accounts, bug-triggered transactions
- **Owner**: Platform PM
- **Current baseline**: 85K DAU cash players
- **6-month target**: 120K DAU cash players (+41%)

### Step 4: Choose L1 Input Metrics (2-4 Categories)

Now build out which 2-4 input metrics explain how you'll *drive* the North Star. These are your growth levers.

**The 6 standard L1 categories** (pick the 2-4 most relevant):

| L1 Category | Definition | Applies to Papaya? |
|-------------|-----------|-------------------|
| **Reach** | Total available users | YES—how many can we reach? |
| **Activation** | % of new users hitting Eureka moment | YES—% who complete FTUE + first cash play |
| **Active Users** | People using product regularly | YES—DAU/WAU are input to DAU Cash Players |
| **Engagement** | Depth of usage among actives | YES—sessions per user, session length |
| **Retention** | % who return to product | YES—D7/D30/D90 retention predicts LTV |
| **Business-Specific** | Model-unique metric | YES—ARPU, LTV, churn rate |

**Papaya example—picking L1 inputs for "Daily Active Cash Players":**

| L1 Category | L1 Metric | Definition | Rationale |
|-------------|-----------|-----------|-----------|
| **Reach** | Registered Users | Total eligible users | Can't play if not registered; gate to everything |
| **Activation** | FTUE Completion + First Deposit | % completing tutorial + depositing | Must pass both gates to play for cash |
| **Engagement** | Cash Sessions per Active Player | Tournament entries ÷ DAU cash players | Deeper engagement = more revenue |
| **Retention** | D7 Cash Player Retention | % of Day-1 players still playing by Day 7 | Strong predictor of LTV and continued revenue |

### Step 5: Define L2 Metrics per L1 Category

For each L1, identify 2-3 L2 metrics that diagnose *why* the L1 is moving.

**Activation L1 → L2 breakdown:**

| L2 Metric | Definition | Why It Matters |
|-----------|-----------|----------------|
| Tutorial Completion | % finishing 2-game FTUE | If stuck here, can't move to deposit |
| First Cash Deposit Conversion | % of FTUE completers who deposit | If stuck here, no monetization |
| Day-1 Registration Quality | % of Day-1 signups with verified payment | Predicts deposit conversion |

**Engagement L1 → L2 breakdown:**

| L2 Metric | Definition | Why It Matters |
|-----------|-----------|----------------|
| Sessions per Cash Player (all platforms) | Total tournament entries per DAU | Shows depth |
| Mobile vs Web engagement split | Sessions breakdown by platform | Identify weak platform |
| Power User penetration (p90 engagement) | % of users in top 10% engagement | Are power users growing? |

### Step 6: Build the Cause & Effect Map

Visualize how each L1 drives the North Star.

```
                    [NORTH STAR: DAU Cash Players]
                                 ↑
                    ┌────────────┼────────────────┐
                    │            │                │
            Activation         Engagement      Retention
            ↑                   ↑                 ↑
    ┌───────┴────┐      ┌──────┴──┐       ┌─────┴─────┐
    │            │      │         │       │           │
FTUE      First    Sessions  Power   D7    D30       Revenue
Complete  Deposit  per user  users   ret   ret      impact
(80%)    (50%)    (3.5/day) (15%)   (45%)  (28%)
```

---

## Output Template

```markdown
# North Star Definition & Input Metric Tree

## North Star Metric

**Name:** [Metric name]

**Definition:** [What constitutes success]

**Formula:** [Exact calculation]

**Time window:** [DAU/WAU/MAU/Custom]

**Current baseline:** [X]

**6-month target:** [Y]

**Why this metric:**
- Captures core user value: [statement]
- Directly enables business: [statement]
- Predictive of long-term health: [statement]

**Inclusions:** [Who counts?]

**Exclusions:** [Who doesn't?]

**Owner:** [Name + team]

---

## L1 Input Metrics (Growth Levers)

| L1 Category | Metric Name | Definition | Current | Target | Owner |
|-------------|-------------|-----------|---------|--------|-------|
| Activation | [metric] | [def] | [X] | [Y] | [owner] |
| Engagement | [metric] | [def] | [X] | [Y] | [owner] |
| Retention | [metric] | [def] | [X] | [Y] | [owner] |
| Business | [metric] | [def] | [X] | [Y] | [owner] |

---

## L2 Diagnostic Metrics per L1

### Activation L2 Diagnostics
- [L2 metric 1]: [definition]
- [L2 metric 2]: [definition]

### Engagement L2 Diagnostics
- [L2 metric 1]: [definition]

### Retention L2 Diagnostics
- [L2 metric 1]: [definition]

### Business L2 Diagnostics
- [L2 metric 1]: [definition]

---

## Cause & Effect Map

```
[North Star Metric]
     ↑
     ├─ L1: Activation → L2: [metrics]
     ├─ L1: Engagement → L2: [metrics]
     ├─ L1: Retention → L2: [metrics]
     └─ L1: Business → L2: [metrics]
```

---

## Decision Rules (How We Use This)

| Event | Action |
|-------|--------|
| North Star down 2%+ | Investigate which L1 moved; escalate |
| [L1 metric] down 3%+ | Deep-dive; propose intervention |
| [L2 metric] shows problem | Root cause investigation |

---

## Validation

- [ ] Does this NS truly capture long-term product health?
- [ ] Is it achievable with product changes we control?
- [ ] Can all 4 L1s move the NS in the same direction?

## Risks & Watch-outs
▲ [Assumption 1]
⚠ [Risk 1]

## Open Questions
- [Uncertainty 1]
- [Uncertainty 2]

## Next 2 Actions
1. [Action—often: Get baselines for each L1/L2]
2. [Action—often: Socialize NS definition across company]
```

---

## Quality Checklist

Before shipping:
- [ ] North Star passes the "long-term health" test
- [ ] Definition is precise enough that two teams would measure the same thing
- [ ] L1 metrics are balanced (none overpowered)
- [ ] L2 metrics clearly diagnose L1 movements
- [ ] Owner assigned to NS and each L1 metric
- [ ] Assumptions marked with ▲
- [ ] Baselines and targets are realistic (not moonshots)

---

## Visual Output

Describe as a pyramid or tree:

```
      [Daily Active Cash Players — 85K → 120K]
                      ↑
          ┌───────────┼───────────┐
          │           │           │
    Activation    Engagement    Retention
      (50%)         (3.5/d)       (45%)
```

---

## Output Conventions

- Mark assumptions with ▲
- Mark risks with ⚠
- Include baselines for all metrics
- End with: Validation Checklist + Open Questions + Next 2 Actions
- Confidence Level (High / Medium / Low)
