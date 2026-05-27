---
name: retention-bullseye
description: |
  Four-ring Retention Bullseye diagnosis (Problem-Persona-Why → Metric → Strategies → Visualization).
  TRIGGERS: When diagnosing retention decline, defining core retention problems, selecting retention metrics, identifying why users leave, or designing multi-lever retention strategies.
topic: retention
subtopic: diagnosis
output: Bullseye model analysis with problem rings, cohort retention curves, root cause hypotheses, and prioritized improvement recommendations
kb-source: PM-Knowledge-Base/07-Retention-Engagement/retention-bullseye.md
---

# Retention Bullseye: Four-Ring Diagnostic Framework

> **One-liner**: A four-ring framework that defines retention problems (Ring 1), selects core retention metrics (Ring 2), deploys targeted strategies (Ring 3), and visualizes progress (Ring 4).

---
## When to Use
- Retention metric declining or unclear where to focus
- Need structured diagnosis of why users churn
- Designing retention improvement plan from scratch
- Stakeholder alignment on retention priorities

---
## Required Inputs
- **Metric and baseline:** Current retention rate (e.g., D7: 40%, Month 1: 25%)
- **Problem symptoms:** Which segments churning? When do they leave? Support signals?
- **Historical data:** 6+ months of retention cohorts by signup date/segment
- **User feedback:** Exit interviews, support tickets, NPS comments
- **Recent product changes:** Shipping, pricing, feature changes that may impact retention

---
## The Framework

### Ring 1: Inner (Problem → Persona → Why)

**Goal:** Define the core retention problem and affected users

#### Problem Definition
Define clearly in quantifiable terms:
- **Current state:** "D7 retention dropped from 45% → 40% in Q1"
- **Specificity:** Which user segments affected most? (Free vs paid? Mobile vs web? New vs experienced?)
- **Frequency:** Is it new cohorts or all cohorts? One-time spike or declining trend?

**Example:** "Free users show 40% D7 retention (stable). Paid users show 35% D7 retention (down from 45% in Dec). Problem: Paid cohort activation is declining."

#### Target Persona
Identify who is leaving:
- **Role/type:** Who is affected? (New users, power users, specific industry segment)
- **Characteristics:** Team size, experience level, motivations
- **Constraints:** Switching costs, time to value, skill requirements

**Example:** "Mid-market SMB PMs (5-20 person teams) who sign up for collaborative workspace. Motivation: Reduce email overhead. Constraint: Needs to integrate with Slack/Jira or adoption won't stick."

#### Motivation to Return (Why They Should Stay)
What ongoing need keeps them coming back?
- **Core need:** What repeating problem does product solve?
- **Frequency:** How often do they need this? (Daily? Weekly? Project-based?)
- **Dependency:** Do others depend on them using product? (High dependency = stickier)
- **Switching cost:** How painful to switch? (Data lock-in, team dependency, workflow re-setup)

**Example:** "Need: Teams communicate continuously (8+ hours daily). Frequency: Daily, constant. Dependency: HIGH—team members depend on each other for real-time coordination. Switching cost: HIGH—switching means losing chat history, integrations, muscle memory."

---

### Ring 2: Retention Metric Selection

**Goal:** Define the ONE core action that predicts retention

#### What Makes a Retention Metric Strong?

A retention metric must be:
1. **Frequent:** Happens regularly (daily/weekly minimum)
2. **Voluntary:** User chooses to do it (not forced)
3. **Value-aligned:** Performing it means user is getting core value
4. **Measurable:** Can track in analytics
5. **Predictive of churn:** Users who stop doing it churn soon after

#### How to Select It

**Step 1: Identify natural frequency**
- What is the natural frequency of the core problem?
  - Slack: Communication is continuous (multiple times daily)
  - Figma: Design reviews happen weekly/bi-weekly
  - Notion: Notes added irregularly (varies by user)

**Step 2: Consider alternatives**
- If your product went down, what would users do?
  - Slack → Email/phone/Zoom (but Slack is most efficient; HIGH dependency)
  - Figma → Adobe XD/InVision (but Figma is most efficient; HIGH dependency)
  - Notion → Spreadsheets/Google Docs (many alternatives; MEDIUM dependency)

**Step 3: Multiple use cases**
- Does metric work for all user segments? Or just some?
  - Slack DAU: Works for all (executives, engineers, managers all communicate)
  - Notion MAU: Weak—power users active daily; casual users never

**Step 4: Persona alignment**
- Does metric reflect how target persona actually works?

#### Define Your Metric

**Format:** `[Metric Name] = [Core Action] within [Time Window]`

**Examples:**
- `DAU = Sent message within 24 hours`
- `WAU = Created design within 7 days`
- `D7 Retention = Active (performed core action) on day 7`

**Include:**
- **Definition:** Exact action(s) that count
- **Window:** Time period (daily, weekly, cohort-based)
- **Segments:** Report by persona, geography, cohort
- **Target:** Where should this metric be? (e.g., "D7: 45%", "Month 1: 30%")

---

### Ring 3: Strategies (Activation, Engagement, Resurrection)

**Goal:** Deploy three types of strategies to improve retention metric

#### Strategy 1: Activation (Get to First Core Action)
Focus: Get new users to perform core action quickly; establish habit

**Levers:**
- Onboarding excellence (reduce friction, clarify core action)
- Setup optimization (minimize steps before value)
- Aha moment celebration (personal, tangible value delivery)
- Habit formation triggers (notifications, streaks, reminders)

**KPIs:**
- % of new users reaching core action within D1/D7/D30
- Time to first core action
- Setup completion rate

**Target:** > 60% of new users reaching core action within day 1

#### Strategy 2: Engagement (Keep Active Users Using)
Focus: Drive repeat frequency and feature discovery

**Levers:**
- Add use cases (expand reasons to use product)
- Increase frequency (make it easier to use regularly)
- Increase feature usage (unlock hidden value)
- Increase intensity (deepen engagement with power features)

**KPIs:**
- % of users performing core action weekly/monthly
- Frequency of core action (avg sessions/week)
- Power user penetration (% using advanced features)

**Target:** > 80% of activated users remain active month 2

#### Strategy 3: Resurrection (Win Back)
Focus: Re-engage inactive users; prevent permanent churn

**Levers:**
- Win-back email campaigns (highlight new features, social proof)
- Feature recommendations (remind of value)
- Special offers (incentives to return)
- Personalized content (relevant to original use case)

**KPIs:**
- % of inactive users who return
- Cost to win back vs. cost to acquire
- Lifetime value of win-back users

**Target:** Win back 10-20% of churned users (varies by cohort)

---

### Ring 4: Visualization & Tracking

**Goal:** Create dashboards to monitor retention and surface leading indicators

#### Visualization 1: Lifecycle Bar Chart
Shows breakdown of user cohort at each stage (active, dormant, churned)

```
Week 1    Week 2    Week 3    Week 4
|-------|-------|-------|-------|
■ 100%  ■ 75%  ■ 60%  ■ 48%   (Retention %)
```

**Interpretation:**
- Week 1→2: 25% churn (activation drop-off)
- Week 2→3: 20% additional churn (can't get to aha)
- Week 3→4: 20% additional churn (decreasing slope = improving retention)

#### Visualization 2: Cohort Retention Curve
Tracks retention of users acquired in specific cohort (e.g., March 2026 signups)

```
Sign-up Cohort  Week 1  Week 2  Week 3  Week 4  Month 2  Month 3
────────────────────────────────────────────────────────────────
Jan 2026        100%    75%     60%     50%     35%      25%
Feb 2026        100%    76%     62%     51%     37%      26%
Mar 2026        100%    78%     64%     53%     39%      28%
Apr 2026        100%    80%     66%     55%     42%      31%
```

**Interpretation:**
- Retention improving over time (Apr cohort > Jan cohort)
- Implication: Product changes working; retention improving
- Trend: Upward = improving; flat = stalled; downward = declining

#### Visualization 3: Retention Curve by Segment
Compare retention across different user segments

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
  0% └────────────────────→ Time
```

**Interpretation:**
- Power users: 80% retention (core, loyal)
- Core users: 60% retention (good, engaged)
- Casual users: 20% retention (at-risk)

**Strategy:** Move casual users → core through engagement levers

#### Dashboard Components
**Metric tracking:**
- Retention curves by segment (weekly/monthly)
- Leading indicators: activation rate, feature usage, session frequency, engagement score
- Churn rate by cohort and segment

**Cadence:**
- Weekly: Quick trend spotting
- Monthly: Deep-dive analysis; update prioritized levers

**Segmentation:**
- By persona (if applicable)
- By geography (if international)
- By acquisition source (organic vs paid)
- By signup date (cohort trends)

---

## Output Template

```markdown
# Retention Bullseye: [Product Name]

## Ring 1: Problem → Persona → Why
**Problem:** [Quantified, specific statement]
**Persona:** [Who is affected; what are their constraints]
**Why They Stay:** [Core need, frequency, dependency, switching cost]

## Ring 2: Retention Metric
**Core Action:** [Specific behavior]
**Definition:** [XaY format]
**Rationale:** [Why this metric is strong: frequency, alignment, predictive]
**Target:** [Where metric should be; by segment]

## Ring 3: Strategies
**Activation:** [Top 2-3 tactics to get new users to core action]
- Tactic 1: [Description] | Effort: S/M/L | Impact: +X% retention
- Tactic 2: [Description] | Effort: S/M/L | Impact: +Y% retention

**Engagement:** [Top 2-3 tactics to drive repeat usage]
- Tactic 1: [Description] | Effort: S/M/L | Impact: +X% freq
- Tactic 2: [Description] | Effort: S/M/L | Impact: +Y% freq

**Resurrection:** [Top 1-2 tactics to win back lapsed users]
- Tactic 1: [Description] | Effort: S/M/L | Impact: Win back X%

## Ring 4: Monitoring
**Primary Dashboard:**
- Retention curve by cohort (weekly)
- Retention by segment breakdown
- Leading indicators: activation, feature usage, engagement score

**Segmentation Cuts:**
- By persona
- By cohort (signup month)
- By geography
- By acquisition source

**Tracking Cadence:** Weekly for trends, monthly for deep-dive

---

## Assumptions ▲
[List key assumptions that could be wrong and impact strategy]

## Risks
- If [assumption] is wrong, [consequence]
- If [tactic] fails, fallback is [alternative]

## Open Questions
1. Do we have [data point]? If not, recommend collecting by [date]
2. Have we validated [assumption]? If not, recommend [research method]

## Next 2 Actions
1. **Action:** [Specific task] | Owner: [Person] | By: [Date]
2. **Action:** [Specific task] | Owner: [Person] | By: [Date]
```

---

## Visual Output
This skill always produces:
1. **Cohort retention curve** (showing current state and improvement opportunity)
2. **Segment breakdown chart** (showing which segments are at-risk)
3. **Strategy prioritization matrix** (effort vs. impact of top 3-5 tactics)

---

## Output Conventions
- Mark assumptions with ▲
- Mark risks with ⚠
- End with: Risks, Open Questions, Next 2 Actions
- Include confidence level: High / Medium / Low

---

## Cross-References
- [[activation-framework]] — How to execute on Activation strategy
- [[engagement-strategies]] — How to execute on Engagement strategy
- [[churn-reduction]] — Detailed 5-strategy churn reduction playbook
- [[loyalty-gamification]] — Gamification for Engagement and Resurrection strategies
