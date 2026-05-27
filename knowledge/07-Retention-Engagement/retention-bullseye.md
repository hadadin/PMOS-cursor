---
title: Retention Bullseye Framework
tags: [retention, engagement, metrics, bullseye, cohorts, reforge]
sources: [Reforge Retention + Engagement Course, Reforge Growth Series]
last_updated: 2026-03-28
aliases: ["the bullseye model defines retention through four concentric rings"]
---

# Retention Bullseye Framework

The Retention Bullseye is a four-ring framework for understanding and improving user retention. It provides a structured approach to identifying your core retention metric and deploying targeted strategies to improve retention.

> [!tip]
> A high retention rate is more valuable than a low customer acquisition cost. Retention scales exponentially; acquisition is linear.

---

## The Four Rings of the Bullseye

### Ring 1: Inner (Problem-Persona-Why)

#### What: Problem Definition
**Define the core problem your product solves**

**Framework:**
```
Problem: [Specific, quantifiable problem]
Frequency: [How often does this occur?]
Pain intensity: [How painful is it?]
Current solution: [What do they do now instead?]
Desired outcome: [What would success look like?]
```

**Examples:**

**Slack:**
```
Problem: Teams waste hours in email and meetings coordinating work
Frequency: Dozens of messages/day per team member
Pain: Email is cluttered, async communication is slow
Current solution: Email, Slack's competitors, or Outlook+Teams
Desired outcome: Instant, organized team communication
```

**Figma:**
```
Problem: Designers hand off designs via screenshots and files; collaborators can't edit
Frequency: Weekly design reviews and feedback loops
Pain: Iteration slow, feedback is misunderstood, file versions confusing
Current solution: Sketch + InVision, Adobe XD, Photoshop + email
Desired outcome: Real-time collaborative design with instant feedback
```

---

#### Whom: Target Persona
**Identify the specific user/persona who has this problem**

**Framework:**
```
Role: [Designer, Project Manager, Developer, etc.]
Team size: [1 person, 5-person team, 100-person company]
Sophistication: [Beginner, Intermediate, Expert]
Motivations: [Why does this problem matter to them?]
Constraints: [What limits their ability to solve it?]
Alternatives they consider: [Who are competitors?]
```

**Examples:**

**Slack – Core Persona:**
```
Role: Team manager coordinating 10-person product team
Team size: Cross-functional (PM, designer, 4 engineers, 2 QA)
Sophistication: Non-technical; email native
Motivations: Wants to reduce email overhead and keep team connected
Constraints: Company uses Outlook; IT approval needed for new tools
Alternative: Outlook; Microsoft Teams; Basecamp
```

**Figma – Core Persona:**
```
Role: Product designer at growing tech company
Team size: 8-person design team; working with 20-person product org
Sophistication: Familiar with Sketch/Adobe; wants better collaboration
Motivations: Tired of design handoff friction; wants real-time feedback
Constraints: Needs to collaborate with non-designers; cost-sensitive (SMB)
Alternative: Sketch, Adobe XD, Penpot, Illustrator
```

---

#### Why: Motivation to Return
**Define why they come back. What ongoing need drives repeated usage?**

**Framework:**
```
Core need: [The underlying, repeating need]
Frequency of need: [Daily? Weekly? Project-based?]
Dependency: [Do they depend on others?]
Switching cost: [How painful to switch away?]
Growth opportunity: [Can they use product more over time?]
```

**Examples:**

**Slack:**
```
Core need: Team communication is continuous (not one-time)
Frequency: Daily; 8+ hours/day of communication
Dependency: Team depends on each other; notification-driven
Switching cost: HIGH (switching means losing chat history, integrations, habits)
Growth opportunity: Use more as team grows; expand to new teams
→ Retention hook: Dependency + daily frequency + switching cost = sticky
```

**Figma:**
```
Core need: Continuous product design iteration (not one-time project)
Frequency: Weekly design reviews; rapid iteration
Dependency: Team collaboration; designers depended on by PMs, engineers
Switching cost: HIGH (switching means exporting designs, losing collaboration)
Growth opportunity: More files, more team members, more features (prototyping, dev mode)
→ Retention hook: Collaboration dependency + weekly cadence + switching cost = sticky
```

---

### Ring 2: Middle (Retention Metric Selection)

#### What is a Retention Metric?
A **retention metric** is a core action that, when performed regularly by a user, indicates they're deriving ongoing value from the product.

**Key characteristics:**
1. **Frequent:** Happens repeatedly (daily/weekly at minimum)
2. **Voluntary:** User chooses to do it (not forced)
3. **Aligned with core value:** Performing it means user is getting value
4. **Measurable:** You can track it in your analytics
5. **Predictive of churn:** Users who stop doing it are likely to churn

---

#### How to Select a Retention Metric

**Step 1: Identify natural frequency**
What is the natural frequency of the core problem/need?
- **Slack:** Communication is continuous (multiple times daily)
- **Figma:** Design reviews are weekly or bi-weekly
- **Notion:** Notes are added/updated irregularly (varies by user)
- **Zoom:** Meetings are scheduled (1-5 per week typical)

**Rule:** Pick a frequency that matches the natural rhythm of the problem. Daily is best; weekly is good; monthly is weak.

---

**Step 2: Consider alternative channels**
Is your product the only way to solve this? Or do users have alternatives?

**Question:** If your product went down, what would users do?

| Metric | Alternative Channels | Strength |
|--------|---------------------|----------|
| **Slack – DAU** | Email, phone, Zoom, in-person | STRONG (Slack is most efficient) |
| **Figma – Weekly active editors** | Email screenshots, Dropbox, Adobe XD | STRONG (Figma is most efficient) |
| **Notion – Monthly updates** | Spreadsheets, Google Docs, Evernote | WEAK (many alternatives) |
| **Zoom – Monthly meetings** | Phone, Google Meet, Webex, in-person | MEDIUM (meetings happen anyway; Zoom = one option) |

**Why this matters:** If users can easily substitute, retention is vulnerable.

---

**Step 3: Multiple use cases**
Is the core action used by all user segments? Or just some?

| Metric | User Segment | Challenge |
|--------|--------------|-----------|
| **Slack – DAU** | All segments (executives, engineers, managers) | GOOD (all need to communicate) |
| **Figma – Weekly active** | Designers, Design Systems team, PMs | GOOD (all collaborate on designs) |
| **Notion – Monthly updates** | Power users (daily); casual users (never) | BAD (high variance; some don't use) |
| **LinkedIn – DAU** | Job seekers (high); employed (low) | WEAK (too segment-dependent) |

**Why this matters:** If metric varies wildly by segment, pick segment with highest natural frequency.

---

**Step 4: Persona matching**
Does the metric align with your target persona's natural workflow?

| Product | Persona | Metric | Alignment |
|---------|---------|--------|-----------|
| **Slack** | Product manager | Daily active (participate in channels) | EXCELLENT (manages through Slack) |
| **Figma** | Design lead | Weekly active (gives feedback on designs) | EXCELLENT (participates in design reviews) |
| **Notion** | Analyst | Monthly database updates | WEAK (analysts use other tools primarily) |

**Why this matters:** Retention metric must reflect how your target persona actually works.

---

#### Examples of Strong vs. Weak Retention Metrics

**Strong Retention Metrics:**

| Product | Metric | Why |
|---------|--------|-----|
| **Slack** | Daily Active Users (DAU) | Natural communication frequency; all personas; hard to substitute |
| **Figma** | Weekly active editors (on team files) | Natural design review frequency; designers + collaborators; hard to substitute |
| **Spotify** | Monthly active listeners (tracks played) | Natural music consumption; frequent; switching cost high |
| **Strava** | Monthly active (activities logged) | Natural workout frequency; community-driven; switching cost high |

**Weak Retention Metrics:**

| Product | Metric | Why It's Weak |
|---------|--------|--------------|
| **Notion** | Monthly active | Too low frequency; not all users engage monthly; too alternative-heavy |
| **LinkedIn** | Monthly profile views | Passive action; doesn't indicate value; weak engagement |
| **Medium** | Articles read per month | Reader engagement OK, but doesn't measure writer retention well |
| **Basecamp** | Monthly messages posted | Varies widely by team type; some teams don't use for messages |

---

### Ring 3: Strategies (Activation, Engagement, Resurrection)

Once you've chosen your retention metric, deploy three types of strategies to improve it:

#### Strategy 1: Activation
**Goal:** Get new users to perform core action quickly; establish habit

**Levers:**
- Onboarding excellence (get users to first core action)
- Setup friction (minimize steps to core action)
- Aha moment (celebrate first action)
- Habit formation (make it easy to repeat)

**See:** [[activation-framework]] for detailed tactics

**KPIs:**
- % of new users reaching core action within day 1/7/30
- Time to first core action
- Setup completion rate

**Target:** > 60% of new users reaching core action within day 1

---

#### Strategy 2: Engagement (Ongoing)
**Goal:** Keep active users using product continuously; drive repeat frequency

**Levers:**
- Add use cases (new reasons to use product)
- Increase frequency (make it easier to use regularly)
- Increase feature usage (unlock hidden value)
- Increase intensity (deepen engagement with power features)

**See:** [[engagement-strategies]] for detailed tactics

**KPIs:**
- % of users performing core action weekly/monthly
- Frequency of core action
- Power user penetration (% using advanced features)

**Target:** > 80% of activated users remain active month 2

---

#### Strategy 3: Resurrection (Win-Back)
**Goal:** Re-engage users who have become inactive; prevent churn

**Levers:**
- Win-back email campaigns (highlight new features, social proof)
- Feature recommendations (remind of value)
- Special offers (incentives to return)
- Personalized content (relevant to their original use case)

**KPIs:**
- % of inactive users who return
- Cost to win back vs. cost to acquire new user
- Lifetime value of win-back users

**Target:** Win back 10-20% of churned users (varies by cohort)

---

### Ring 4: Outer (Visualization & Tracking)

#### Visualization Type 1: Lifecycle Bar Chart

**Purpose:** Show breakdown of user cohort at each lifecycle stage

**Visual:**
```
Week 1    Week 2    Week 3    Week 4
|-------|-------|-------|-------|
■ 100%  ■ 75%  ■ 60%  ■ 48%   (Retention by week)
- Active (■)
- Dormant (▒)
- Churned (░)
```

**Interpretation:**
- Week 1→2: 25% churn (standard drop-off during activation)
- Week 2→3: 20% additional churn (users who couldn't get to aha)
- Week 3→4: 20% additional churn (decreasing slope = good; improving retention)

**Use:** Identify when churn happens (activation issue, engagement issue, etc.)

---

#### Visualization Type 2: Cohort Retention Curve

**Purpose:** Track retention of users acquired in a specific cohort (e.g., March 2026 signups)

**Visual — Cohort Table:**
```
Sign-up Cohort  Week 1  Week 2  Week 3  Week 4  Month 2  Month 3
────────────────────────────────────────────────────────────────
Jan 2026        100%    75%     60%     50%     35%      25%
Feb 2026        100%    76%     62%     51%     37%      26%
Mar 2026        100%    78%     64%     53%     39%      28%
Apr 2026        100%    80%     66%     55%     42%      31%
```

**Interpretation:**
- Each row = one cohort of users (by signup month)
- Each column = weeks/months after signup
- Trend: Retention improving over time (Jan cohort 25% retained; Apr cohort 31% retained)
- Implication: Product changes improving retention

---

**Visual — Retention Curve (Line Chart):**
```
100% │■ (Month 1)
     │ ╲
75%  │  ╲
     │   ╲■ (Month 2)
50%  │    ╲
     │     ╲■ (Month 3)
25%  │      ╲────■ (Month 6+)
     │
  0% └─────────────────────→ (Time)
```

**Shape interpretation:**
- Steep drop (30% drop month 1) = Activation issue
- Curve flattens month 3+ = Habit formation working
- Flat bottom (20% retained after month 6) = Core segment identified

---

#### Visualization Type 3: Retention Curve by Segment

**Purpose:** Compare retention across different user segments

**Visual:**
```
100% │
     │ Power Users ████████
80%  │
     │ Core Users    ▓▓▓▓▓▓
60%  │
     │ Casual Users    ░░░░
40%  │
     │
20%  │
  0% └────────────────────────→ Time
```

**Interpretation:**
- Power Users: Stable at 80% (core, loyal segment)
- Core Users: Drop to 60% (good, engaged segment)
- Casual Users: Drop to 20% (at-risk, low engagement)

**Strategy:** Invest in activating more core users; focus retention efforts on moving casual → core

---

#### How to Measure Retention

**Daily Active Users (DAU):**
```
DAU = (Unique users who performed core action on day X) / (Total active users)

Example: 500 unique users sent message on Monday / 10,000 total active users = 5% DAU
```

**Weekly Active Users (WAU):**
```
WAU = (Unique users who performed core action in week X) / (Total active users)

Example: 6,000 unique users created design in week 1 / 10,000 total = 60% WAU
```

**Monthly Active Users (MAU):**
```
MAU = (Unique users who performed core action in month X) / (Total active users)

Example: 8,500 unique users updated database in March / 10,000 total = 85% MAU
```

**Retention Rate (Cohort-based):**
```
Retention Rate = (Users active in period N) / (Users active in period 1) × 100%

Example:
- Started with 1,000 new users in week 1
- 750 returned in week 2
- 2-week retention = 750/1,000 = 75%
```

---

## Analyzing Retention Metrics

### Cohort Trend Analysis

**Question:** Is retention improving or declining over time?

**Analysis:**
1. Pull cohort retention table (last 12 months of cohorts)
2. Compare same time period across cohorts
   - Jan cohort week-4 retention: 50%
   - Feb cohort week-4 retention: 52%
   - Mar cohort week-4 retention: 54%
3. Trend: Improving (likely due to product improvements)

**Implication:** Product changes are working; retention is getting better

**Action:** Double down on successful changes

---

### Segmentation Analysis

**Question:** Which segments have the highest retention?

**Analysis:**
1. Segment cohort by user characteristic
   - By company size (SMB, mid-market, enterprise)
   - By country (US, EU, APAC)
   - By persona (designer, PM, engineer)
   - By acquisition source (organic, paid, viral)

2. Compare retention across segments
```
Segment         Week 2    Week 4    Month 3
────────────────────────────────────────────
SMB (1-10)      78%       62%       45%
Mid-market      81%       70%       55%
Enterprise      85%       75%       65%
```

3. Identify patterns
   - Enterprise > Mid-market > SMB (larger customers stickier)
   - Implication: Focus on enterprise features

**Action:** Tailor retention strategies by segment

---

### Identifying Patterns in Churn

**Cohort question:** When do users churn? (Early, mid-life, late)

| Cohort | Week 1-2 Churn | Week 2-4 Churn | Month 2-3 Churn |
|--------|--------|--------|--------|
| Jan 2026 | 25% | 15% | 10% |
| Feb 2026 | 24% | 16% | 10% |
| Mar 2026 | 22% | 17% | 9% |

**Interpretation:**
- Week 1-2: Activation problem (22-25% drop means 75-78% don't reach aha moment)
- Week 2-4: Habit formation problem (16-17% more drop means habit not formed)
- Month 2-3: Early maturity (only 9-10% churn; core users identified)

**Action:** Prioritize fixing activation (biggest lever)

---

## Common Retention Mistakes

| Mistake | Impact | Solution |
|---------|--------|----------|
| **Wrong retention metric** | Measuring engagement instead of retention; metric doesn't correlate with churn | Validate metric with churn analysis (high-metric users should have low churn) |
| **Only measuring overall retention** | Missing segment-specific insights; one-size-fits-all strategies fail | Segment by persona, company size, acquisition source; tailor strategies |
| **Not accounting for seasonality** | Interpreting seasonal dips as product problems | Compare cohorts of same cohort (Jan 2025 vs Jan 2026) |
| **Focusing on activation only** | High new user numbers but high churn; growth not sustainable | Balance activation + engagement + resurrection strategies |
| **No win-back program** | Letting churned users go forever; leaving revenue on table | Build win-back email sequence; target low-cost win-back users |
| **Measuring retention without action** | Tracking metrics without improving them; metrics desk-jockey | Choose retention metric; set target; deploy levers; measure impact |

---

## Quick Ratio Metric

The **Quick Ratio** is a shorthand for product health combining growth and retention.

```
Quick Ratio = Growth Users / Churned Users

If gaining 500 new users and losing 250:
Quick Ratio = 500 / 250 = 2.0
(For every user lost, gaining 2 new)
```

**Healthy Quick Ratio:**
- < 1.0: Unsustainable (losing more than gaining; declining user base)
- 1.0-2.0: Growing but churn is significant (focus on retention)
- 2.0+: Healthy growth trajectory

**Use:** Sanity check on overall product health (growth + retention combined)

---

## Retention Bullseye Implementation Checklist

- [ ] **Inner ring:** Defined problem, target persona, why they return
- [ ] **Middle ring:** Chosen core retention metric (aligned with frequency, alternatives, personas)
- [ ] **Strategy 1:** Activation plan (get to first core action)
- [ ] **Strategy 2:** Engagement plan (keep users active)
- [ ] **Strategy 3:** Resurrection plan (win back churned users)
- [ ] **Tracking:** Set up cohort retention curves
- [ ] **Segmentation:** Track retention by persona, geography, acquisition source
- [ ] **Analysis:** Weekly cohort review; identify patterns in churn
- [ ] **Targets:** Set retention target by time period (week 1, month 1, month 3)
- [ ] **Iteration:** Test retention improvements; measure impact

---

## Key Takeaways

1. **Retention beats acquisition:** High retention at lower CAC > Low retention at high CAC
2. **Pick one core metric:** Not all actions equally important; one metric should drive product
3. **Align metric with natural frequency:** Daily is best; weekly is good; monthly is weak
4. **Measure cohort retention:** Understand when churn happens and why
5. **Segment your users:** Different segments need different retention strategies
6. **Balance three strategies:** Activation (new), Engagement (ongoing), Resurrection (win-back)
7. **Track, analyze, iterate:** Weekly cohort reviews; continuous improvement

---

## Cross-References
- [[activation-framework]] — How to get users to core action
- [[engagement-strategies]] — How to keep users active
- [[churn-reduction]] — Five core strategies to prevent churn
- [[loyalty-gamification]] — Gamification framework for retention

## Related
→ [[knowledge/graph/product-craft/_moc-product-craft|Product Craft]]
