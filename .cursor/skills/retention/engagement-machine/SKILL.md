---
name: retention-engagement-machine
description: |
  Engagement machine blueprint: 4 Levers (Use Cases, Frequency, Feature Usage, Intensity) to systematically drive engagement and deepen user value.
  TRIGGERS: When DAU/MAU stalled, features have low adoption, need to increase engagement across user base, or designing expansion strategy.
topic: retention
subtopic: engagement
output: Engagement strategy with four levers evaluated, user segment breakdown, prioritized playbook with tactics and metrics
kb-source: PM-Knowledge-Base/07-Retention-Engagement/engagement-strategies.md
---

# Engagement Machine: Four Levers to Deepen User Value

> **One-liner**: Four complementary levers (Add use cases, Increase frequency, Drive feature usage, Increase intensity) to systematically expand how users engage with your product.

---
## When to Use
- DAU/MAU is stalled or declining
- Feature adoption is low (users using only 1-2 features)
- Need engagement strategy beyond activation
- Want to deepen value for power users and move core users toward power
- Designing expansion opportunities for product

---
## Required Inputs
- **Current engagement metrics:** DAU/MAU ratio, avg sessions/week by segment, feature adoption %
- **User segments:** Power users (top 10%), Core users (middle 60%), Casual users (bottom 30%)
- **Feature inventory:** List top 5-10 features and adoption rate for each
- **Underperforming features:** Which have low adoption despite being high-value?
- **User feedback:** What features do users want? What pain points exist?
- **Constraints:** Technical limitations, notification budget, monetization model

---
## The Framework

### Understanding User Segments

**Three tiers by engagement level:**

#### Power Users (Top 10%)
- **Usage:** Daily or multiple times daily
- **Behavior:** Explore advanced features, advocate, high LTV
- **Churn risk:** Lowest

**Strategy:** Don't interrupt; provide advanced features, API, integrations, community

#### Core Users (Middle 60%)
- **Usage:** Weekly or 2-3x per week
- **Behavior:** Use core features, consistent, medium churn risk
- **Churn risk:** Medium

**Strategy:** Introduce new use cases, recommend features, gradual feature introduction

#### Casual Users (Bottom 30%)
- **Usage:** Infrequently (monthly or less)
- **Behavior:** Basic features only, high churn risk, low LTV
- **Churn risk:** Highest

**Strategy:** Win-back campaigns, new use cases to motivate, consider de-prioritizing

---

### Lever 1: Adding Use Cases (Breadth)

**Goal:** Expand the problems product solves. User uses product for more reasons.

**Example - Slack expansion:**
```
Initial use case: Team messaging
New use cases over time:
- Shared workflows (pin, save important messages)
- File collaboration (Google Docs integration)
- Decision-making (polls, voting)
- Knowledge management (searchable history)

Result: User relies on Slack for multiple jobs, not just messaging
```

#### How to Identify New Use Cases

**1. Observe power users**
- What do power users do that casual users don't?
- What adjacent problems do they try to solve with your product?

**2. Research user feedback**
- "I wish I could..."
- "We use X for Y, but we need something for Z"
- Support tickets: What are they struggling with?

**3. Analyze adjacent markets**
- Who are competitors? What do they do?
- What pain points could we solve in adjacent space?

**4. Test new use cases**
- Small feature test: Can we solve this problem?
- User research: Do target users care?
- Adopt: If proven, make first-class feature

#### Implementation

**Framework:**
```
Use Case #1 → User relies on Slack 30% of time (27% in Slack, 73% in alternatives)
Use Case #2 → User relies on Slack 50% of time
Use Case #3 → User relies on Slack 70% of time (most tasks in Slack)
Use Case #4 → User relies on Slack 80%+

With multiple use cases, product becomes harder to leave (high switching cost)
```

#### Measurement

| Metric | Definition | Target |
|--------|-----------|--------|
| **Use case adoption** | % of users using feature | > 30% for new use case |
| **Engagement lift** | % increase in DAU/MAU from new use case | +5-15% DAU/MAU |
| **Time-on-product** | Avg session time increase | +20-30% |

---

### Lever 2: Increasing Frequency (Daily Habits)

**Goal:** User performs core action more often. Daily instead of weekly.

**Principle:** Natural frequency of the problem, not artificial demands

#### How to Identify Natural Frequency

**Step 1: Measure current frequency**
```
Daily: 60% of active users
Weekly: 20% of active users
Monthly: 10% of active users
Never: 10% (inactive)
```

**Step 2: Identify natural rhythm of problem**
```
Problem: Team coordination happens continuously
Natural frequency: 8+ times per day

Problem: Project management during standups
Natural frequency: 2x per day (morning, evening)

Problem: Document writing
Natural frequency: Irregular (depends on project)
```

**Step 3: Compare current vs. potential**
```
Current: 20% weekly users
Potential: 60% could be daily
Gap: 40% opportunity
```

#### How to Increase Frequency (Without Fatigue)

**Tactic 1: Align with Natural Triggers**

Tie product usage to natural daily occurrences in user's workflow

**Example - Slack:**
```
Natural trigger: Team coordination at specific times
- Morning standup (9am)
- Mid-day sync (12pm)
- End of day wrap-up (5pm)

Product response:
- Send digest 8:50am ("What you missed this morning")
- Highlight unread 11:50am ("5 messages need attention")
- End-of-day summary 4:50pm ("You have 23 unread")

Result: Users check Slack at natural rhythm times
```

**Tactic 2: Remove Friction to Repeat**

Each repeat of core action should be easier than first

**Example - Slack:**
```
First message: 5 minutes (find channel, compose, send)
Repeat messages: 30 seconds (open app, find channel, type)

Friction reduction:
- Frequent channels pinned (visible on home)
- Search (quick access to any channel)
- Keyboard shortcuts (@user, cmd+k to search)
```

**Tactic 3: Variable Rewards**

Make repeat action unpredictable but rewarding

**Example - Social media feed:**
```
Each swipe has unknown reward
- Sometimes: Boring content (no reward)
- Sometimes: Great content (reward)
- Sometimes: Amazing content (big reward)

Result: Unpredictability creates compulsion to repeat
```

> [!warning]
> Variable rewards can be addictive. Use for good (habit formation) not evil (addiction tactics)

#### Measurement

| Metric | Definition | Target |
|--------|-----------|--------|
| **DAU/MAU** | Daily active / monthly active | Slack: 80%+ |
| **Frequency histogram** | % daily, weekly, monthly users | Shift toward daily |
| **Avg sessions/week** | Average number of sessions | +20-30% |
| **Return rate (D2, D7)** | % returning by day 2, day 7 | > 50% D2, > 40% D7 |

---

### Lever 3: Increasing Feature Usage (Breadth of Features)

**Goal:** Users discover and use high-value features they currently ignore

**Example - Slack:**
```
User only uses: Basic messaging
Potential unused: Threads, reactions, search, integrations, workflows

Strategy:
- Show when to use threads ("Try a thread for related convos")
- Pre-suggest reactions ("Emoji react instead of typing")
- Highlight search ("Here's what you searched for yesterday")

Result: User discovers and adopts advanced features
```

#### How to Identify Under-Used Features

**Feature adoption matrix:**
```
           High Value    Low Value
High Use   [Keep it!]    [De-prioritize]
Low Use    [Opportunity] [Remove/Archive]
```

**Focus:** High-value + Low-usage features (biggest opportunity)

#### How to Increase Feature Usage

**Tactic 1: Progressive Feature Introduction**

Introduce features as user readiness increases, not all at once

**Example - Figma progression:**
```
Day 1: Design tools (rectangle, text, vector) + basic sharing
Week 1: Components (reusable elements)
Month 1: Prototyping (add interactions)
Month 3: Design systems (tokens, styles)
Month 6: Dev handoff (inspect, export)

Why: User hasn't mastered previous features yet; don't overwhelm
```

**Tactic 2: Guided Feature Discovery**

Help users discover features without overwhelming them

**Example - Slack:**
```
Trigger: User posts in channels but hasn't used threads
Message: "Try threads to keep conversations organized"
Shows: Screenshot of thread example
Action: "Show me how" → guides to thread creation
```

**Tactic 3: Contextual Recommendations**

Show features at the moment user needs them

**Example - Notion:**
```
Trigger: User creates 10th database item manually
Message: "Bulk import would save you time"
Shows: Template with 100 items imported in seconds
Action: "Try bulk import" → tutorial
```

#### Measurement

| Metric | Definition | Target |
|--------|-----------|--------|
| **Feature adoption** | % of users using feature | > 20-30% for new feature |
| **Feature breadth** | Avg # of features per user | +1-2 new features per user |
| **Engagement score** | Frequency × Breadth × Depth | +20-30% |

---

### Lever 4: Increasing Intensity (Depth & Duration)

**Goal:** Users deepen engagement. Use advanced features. Rely on product more.

**Example - Slack:**
```
Basic intensity: Use Slack for messaging only
Higher intensity: Use Slack for project management, workflows, integrations
Result: Slack becomes more critical to workflow
```

#### How to Increase Intensity

**Tactic 1: Gamification (Progression)**

Create progression system showing mastery

**Example - Duolingo:**
```
Level 1: Send first message
Level 2: Create first channel
Level 3: Invite 5 people
Level 4: Use threads (5 messages in threads)
Level 5: React to messages (10 reactions)

Effect: Clear progression shows expansion of capabilities
```

**Tactic 2: Advanced Workflows (Power Features)**

Enable power users to automate and integrate

**Example - Slack workflows:**
```
Basic: Send message to channel
Advanced:
- Auto-notification when someone mentions X
- Auto-create reminder when message contains "TODO"
- Auto-archive when conversation ends

Result: Product becomes more integrated into workflow
```

**Tactic 3: Community & Social Proof**

Usage leaderboards and power user showcases

**Example - Leaderboard:**
```
"Your team's Slack usage:"
1. Sarah: 2,000 messages
2. You: 1,500 messages (↑3)
3. Mike: 800 messages

Effect: Social competition; users post more to rank higher
```

#### Measurement

| Metric | Definition | Target |
|--------|-----------|--------|
| **Session time** | Avg time per session | +20%+ |
| **Power feature usage** | % using advanced features | +10-20% |
| **Intensity score** | Depth of feature usage | +30-50% |

---

## Building the Engagement Machine

**Framework:** Signal identification → Message crafting → Activation flow → Destination clarity

### Step 1: Signal Identification

Identify behavior signals indicating user readiness for engagement

| Signal | Interpretation | Action |
|--------|-----------------|--------|
| **User completes setup** | Ready to go deeper | Introduce new use case |
| **User creates 5 items** | Understands core action | Show bulk import |
| **User invites 3 people** | Advocates for product | Show team features |
| **User accesses feature 2x** | Ready for related features | Show related features |
| **User reaches weekly milestone** | Has habit; momentum | Celebrate + introduce next level |

### Step 2: Message Crafting

Create message explaining "why now, why this feature"

**Bad:**
```
"You're now eligible for integrations"
(What? Why? Who cares?)
```

**Good:**
```
"You're sending 50 messages a day! Integrations could save you time.
Connect GitHub to auto-post commits in #engineering"
(Shows they hit milestone + specific use case + benefit)
```

### Step 3: Activation Flow

Create one-click flow to try new engagement

**Bad:**
```
Message → Click → Long doc → Read → Set up manually
(Too many steps; user abandons)
```

**Good:**
```
Message → Click → Flow starts with example → One click setup
(Minimal steps; user tries feature)
```

### Step 4: Destination Clarity

Make clear what user will accomplish

**Bad:** "Explore integrations page" (vague; overwhelming)

**Good:** "Connect GitHub to #engineering in 2 minutes" (specific outcome, clear time)

---

## Output Template

```markdown
# Engagement Machine: [Product]

## User Segment Analysis

### Power Users (Top 10%)
- Current metrics: X DAU, Y features used, Z session time
- Engagement score: A%
- Churn risk: LOW
- Strategy: [Don't interrupt; provide advanced features]

### Core Users (Middle 60%)
- Current metrics: X DAU, Y features used, Z session time
- Engagement score: A%
- Churn risk: MEDIUM
- Strategy: [Introduce new use cases; feature discovery]

### Casual Users (Bottom 30%)
- Current metrics: X DAU, Y features used, Z session time
- Engagement score: A%
- Churn risk: HIGH
- Strategy: [Win-back campaigns; new use cases]

---

## Lever 1: Adding Use Cases
**Current:** Users rely on product for [use case 1] only
**New use cases:**
- [Use case 2]: [Evidence they need this] | Adoption strategy: [Tactic]
- [Use case 3]: [Evidence they need this] | Adoption strategy: [Tactic]

**Expected impact:** DAU/MAU A% → B% (+C%)

---

## Lever 2: Increasing Frequency
**Current:** DAU/MAU X% (target: Y%)

**Natural frequency:** [Product is used X times per day]
**Current barrier:** [What prevents more frequent usage]

**Tactics:**
- Align with natural triggers: [Specific times/events]
- Remove friction to repeat: [Specific friction points]
- Variable rewards: [What rewards could work]

**Expected impact:** DAU/MAU X% → Y% (+Z%)

---

## Lever 3: Feature Usage
**Feature adoption matrix:**
- Feature 1: High value, X% usage (opportunity)
- Feature 2: High value, Y% usage (opportunity)
- Feature 3: Low value, Z% usage (de-prioritize)

**Progressive feature introduction:**
- Day 1: [Features]
- Week 1: [Features]
- Month 1: [Features]

**Contextual recommendations:**
- When user does [action], recommend [feature]
- When user struggles with [task], show [feature]

**Expected impact:** Feature breadth A → B features per user

---

## Lever 4: Increasing Intensity
**Current intensity:** [Description]
**Target intensity:** [Description]

**Progression system:** [Levels/achievements/badges]
**Power features:** [Advanced workflows]
**Community:** [Leaderboards/showcases]

**Expected impact:** Session time +X%, intensity score +Y%

---

## Prioritized Engagement Playbook
**Top 2-3 tactics ranked by effort vs. impact:**

1. **Tactic:** [Specific action] | Lever: [1-4]
   - Effort: [S/M/L] | Impact: [+X% engagement]
   - Owner: [Team] | Timeline: [4 weeks]

2. **Tactic:** [Specific action] | Lever: [1-4]
   - Effort: [S/M/L] | Impact: [+Y% engagement]
   - Owner: [Team] | Timeline: [6 weeks]

3. **Tactic:** [Specific action] | Lever: [1-4]
   - Effort: [S/M/L] | Impact: [+Z% engagement]
   - Owner: [Team] | Timeline: [8 weeks]

---

## Success Metrics
- **DAU/MAU:** Current A% → Target B% (+C%)
- **Feature breadth:** Current X features → Target Y features (+Z)
- **Session time:** Current A min → Target B min (+C%)
- **Engagement score:** Current X% → Target Y% (+Z%)

---

## Dashboard
- Segment breakdown: Power/Core/Casual by metric
- Engagement levers: Tactic adoption and impact
- Feature adoption: Breadth and depth by segment

---

## Assumptions ▲
[Key assumptions about natural frequency, feature value]

## Risks
- If [assumption], consequence: [impact]

## Open Questions
1. Do we have [data]? Recommend [research] by [date]
2. Have we validated [assumption]? Recommend [method]

## Next 2 Actions
1. [Task] | Owner: [Person] | By: [Date]
2. [Task] | Owner: [Person] | By: [Date]
```

---

## Visual Output
This skill always produces:
1. **User segment breakdown chart** (Power/Core/Casual with metrics)
2. **Four levers evaluation matrix** (effort vs. impact for each lever)
3. **Engagement playbook timeline** (Which tactics when)

---

## Output Conventions
- Mark assumptions with ▲
- Mark risks with ⚠
- End with: Risks, Open Questions, Next 2 Actions
- Include confidence level: High / Medium / Low

---

## Cross-References
- [[retention-bullseye]] — Engagement as Ring 3 strategy
- [[churn-reduction]] — Engagement prevents churn (Strategy 2)
- [[octalysis]] — Gamification for engagement intensity (Lever 4)
