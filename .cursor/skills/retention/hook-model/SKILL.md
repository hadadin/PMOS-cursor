---
name: retention-hook-model
description: |
  Hook Model: Four-stage loop (Trigger → Action → Variable Reward → Investment) to create habit-forming products.
  TRIGGERS: When designing sticky features, building habit loops, increasing DAU/MAU, creating product dependencies, or reducing churn.
topic: retention
subtopic: engagement
output: Hook Model loop design with specific mechanics for each stage, measurement plan, and habit formation strategy
kb-source: PM-Knowledge-Base/07-Retention-Engagement/churn-reduction.md, PM-Knowledge-Base/09-User-Psychology/behavioral-design.md
---

# Hook Model: Creating Habit-Forming Loops

> **One-liner**: Four-stage loop (Trigger → Action → Variable Reward → Investment) that creates psychological compulsion to return, built on habits and dependencies.

---
## When to Use
- Want to increase DAU/MAU through habit formation
- Designing feature that should become daily habit
- Need to increase user switching costs
- Building engagement loop that feels natural (not manipulative)
- Trying to reduce churn by increasing product dependency

---
## Required Inputs
- **Core action:** What should user do repeatedly?
- **Trigger opportunities:** What prompts user (external: email/notification, internal: habit/emotion)?
- **Friction points:** What makes action hard?
- **Reward types:** What outcomes are valuable? (social, progress, surprise)
- **Investment opportunities:** What can user customize, create, or accumulate?
- **Current DAU/MAU:** Baseline to measure improvement

---
## The Framework

```
    TRIGGER
       ↓
   [External: notification, email, reminder]
   [Internal: habit, emotion, desire]
       ↓
     ACTION
       ↓
   [Simplest behavior leading to reward]
   [Goal: Reduce friction to take action]
       ↓
  VARIABLE REWARD
       ↓
   [Unpredictable, valued outcome]
   [Creates compulsion loop]
       ↓
   INVESTMENT
       ↓
   [User puts in effort: create, customize, invite]
   [Increases commitment and sunk-cost attachment]
       ↓
    [Loop repeats]
```

---

## Stage 1: Trigger (Remind User)

**Goal:** Event that prompts user to use product

### External Triggers (From Outside)

**Notification:** "You have a message" → User opens app

**Email:** "Your team invited you" → User clicks link

**Calendar event:** "Standup in 10 minutes" → User joins call

**Habit:** "Every morning I check email" → User opens product

### Internal Triggers (From Within)

**Emotion-based:** Boredom, FOMO, curiosity, need to belong

**Example - Instagram:**
- Boredom (what's the latest from my friends?)
- FOMO (did I miss something good?)
- Curiosity (what new content is in my feed?)

**Example - Slack:**
- Need (someone might have asked me something)
- Anxiety (am I missing important communication?)
- Habit (it's my morning routine)

### Implementation

**External triggers (for new/lapsed users):**
- Notifications (push, email, in-app)
- Streaks/progress ("3 days active!")
- Leaderboards ("You moved up 2 spots")
- Social proof ("Everyone else is using this")

**Internal triggers (for active users):**
- Product design creates emotional association
- Habit replaces external triggers
- User seeks product on their own

### Measurement

| Metric | Definition | Target |
|--------|-----------|--------|
| **Trigger effectiveness** | % of triggered users who take action | > 40% |
| **Notification fatigue** | % disabling notifications | < 5% |
| **Opt-out rate** | % unsubscribing from trigger | < 3% |

---

## Stage 2: Action (Make Easy)

**Goal:** Simplest behavior leading to reward

**Philosophy:** Reduce friction. Easy action = more repetition

**Fogg Behavior Model (B = MAP):** Behavior = Motivation × Ability × Prompt. All three must be present simultaneously. The Action stage maps to Fogg's Ability dimension — find the scarcest simplicity factor (time, money, effort, brain cycles, social deviance, non-routine) and fix that one first.

**Barrier to overcome:** Ability (time, effort, physical/mental resources)

### Implementation

**Make action obvious:**
- Clear UI highlighting what to do
- 1-click action (not 5-step process)
- Reduce decision-making

**Example - Slack:**
```
Trigger: Notification "Sarah replied to your message"
Action: Click notification (1 click)
Destination: Message thread loads immediately
Time to action: < 30 seconds
```

**Remove friction:**
- Remember user's state (remember where they were)
- Keyboard shortcuts (faster access)
- Mobile app (always in pocket)
- Pre-filled information (don't re-enter data)

**Examples:**
```
Slack: Keyboard shortcut cmd+k to search channels (< 5 sec)
GitHub: Remember last repo accessed; show first

Result: Users can take action in < 30 seconds, encouraging repeat
```

### Measurement

| Metric | Definition | Target |
|--------|-----------|--------|
| **Action completion** | % of triggered users completing action | > 40% |
| **Time to action** | Seconds from trigger to action completion | < 30 sec |
| **Friction points** | Where do users drop off? | < 10% drop at critical steps |

---

## Stage 3: Variable Reward (Make Compelling)

**Goal:** Unpredictable, valued outcome

**Principle:** Uncertainty creates compulsion more than guaranteed reward

> [!warning]
> Variable rewards are based on behavioral psychology (gambling/slot machine principles). Use ethically.

### Types of Variable Rewards

**1. Slot Machine Effect (Unpredictability)**

Every action has unknown reward
- Social feed: Unknown what interesting content will appear
- Notifications: Unknown if message is important
- Leaderboard: Unknown if you moved up rank

**Example - TikTok:**
```
Action: Swipe up for next video
Reward: Unknown if next video is entertaining or boring
Result: User keeps swiping because "next one might be amazing"
```

**2. Treasure Hunt (Discovery)**

Unexpected valuable discovery
- Comment on post: Unknown if you get upvote (reward) or none
- Send message: Unknown if it gets reaction
- Create content: Unknown if it goes viral

**Example - Instagram:**
```
Action: Post photo
Reward: Unknown how many likes
Result: Unpredictability drives posting (will this one go viral?)
```

**3. Social Reward (Validation)**

Uncertain social feedback
- Leaderboard rank: Unknown if you moved up
- Comment on post: Unknown if others will like/reply
- Share content: Unknown if friends will engage

**Example - Slack:**
```
Action: Share meme in #random
Reward: Unknown if team will react/reply
Result: Unknown social feedback creates engagement loop
```

### Implementation

**Don't make reward guaranteed:**
```
BAD:
"You earned 10 points!" (predictable; loses appeal quickly)
"You completed 1 of 10 actions" (predictable progress)

GOOD:
"Random chance of rare item drop (5%)" (unpredictable)
"Some users who do X discover Y" (mysterious)
"Leaderboard—unknown if you moved up" (uncertain rank)
```

**Balance rewards:**
- Sometimes: No reward (user didn't get anything)
- Usually: Small reward (encouraging)
- Sometimes: Big reward (exciting!)

### Measurement

| Metric | Definition | Target |
|--------|-----------|--------|
| **Reward perceived value** | User survey: "Was reward valuable?" | > 60% say "yes" |
| **Repeat rate** | % of rewarded users taking action again | > 60% |
| **Engagement lift** | % increase in session frequency | +20-30% |

---

## Stage 4: Investment (Build Commitment)

**Goal:** User invests something that makes switching costly

**Types of Investment:**

**Time investment:**
- User spent weeks building workflow in your product
- Switching = lost time effort

**Data investment:**
- User uploaded docs, designs, code
- Switching = exporting + reimporting

**Social investment:**
- User built relationships, community
- Switching = leaving friends

**Customization investment:**
- User configured integrations, automations
- Switching = reconfiguring elsewhere

### Examples

**Slack investment:**
```
- 50+ channels and workflows (time)
- All company communication is in Slack (data, social)
- Search history of past 2 years (data)
→ Very high switching cost; product is sticky
```

**Figma investment:**
```
- Designed 100+ files (data)
- All in shared workspaces with collaborators (social)
- Design components and libraries (data, customization)
→ High switching cost; product is sticky
```

**GitHub investment:**
```
- Decades of commit history (data)
- Thousands of followers and stars (social)
- Dozens of projects and collaborators (social, data)
→ Massive switching cost; extremely sticky
```

### How to Increase Investment

**1. Data Accumulation**
- Keep growing as user uses (Slack: message history grows)
- Each use adds value (more data = more valuable)

**2. Relationship Building**
- Community features (GitHub: contributors you know)
- Team members depend on you (Slack: team coordination)

**3. Customization**
- User personalizes setup (Notion: custom databases)
- User configures integrations (Slack: custom workflows)

**4. Public Commitment**
- Share work publicly (GitHub: public repos, contributions visible)
- Status/achievement visible to network

### Implementation

**Encourage data accumulation:**
```
"You have X items stored with us" (show growing value)
"Your data is searchable" (retroactive value)
"Your library of X is valuable" (emphasize possession)
```

**Enable customization:**
```
"Create your own workflows" (investment)
"Save your preferences" (customization)
"Build your profile" (investment)
```

**Celebrate investment:**
```
"You've contributed 50 commits" (celebrate data)
"Your team depends on your work" (celebrate social)
"You have 1,000 items saved" (celebrate possession)
```

### Measurement

| Metric | Definition | Target |
|--------|-----------|--------|
| **Switching cost** | Estimated effort to switch (survey) | > 10 hours estimated |
| **Data accumulation** | Avg items/projects per active user | Growing over time |
| **Churn rate of invested users** | % of high-investment users who churn | < 5% |
| **LTV of invested vs. casual** | Lifetime value by investment level | 3x higher for invested |

---

## Hook Model Strength Measurement

### DAU/MAU Ratio

```
DAU/MAU = Daily Active Users / Monthly Active Users

Example:
- 5,000 DAU
- 10,000 MAU
- DAU/MAU = 50%

Interpretation:
- 50% of monthly users are active daily
- Indicates strong hook (daily habit)
```

**Targets by product type:**
- 20-30%: Weak hook (episodic, not daily)
- 40-50%: Strong hook (strong daily habit)
- 60%+: Exceptional hook (very sticky)

---

## Hook Model Design Template

```markdown
# Hook Model: [Feature/Product]

## Stage 1: Trigger
**Type:** [External / Internal]

**External triggers:**
- [Notification type]: [Message template]
- [Email]: [When sent]
- [Calendar/habit]: [When occurs]

**Internal triggers:**
- [Emotion]: [Why user feels it]
- [Habit]: [Current routine user has]

**Trigger frequency:** [How often per user]
**Opt-out rate target:** < 5%

---

## Stage 2: Action
**Core action:** [Specific behavior user should take]
**Goal:** < 30 seconds to complete

**Friction reduction:**
- [Remove: Reduce what makes action hard]
- [Simplify: Make UI obvious]
- [Shortcut: Keyboard shortcuts, bookmarks]

**Time to action:** Current X sec → Target Y sec

---

## Stage 3: Variable Reward
**Reward type:** [Slot machine / Treasure hunt / Social]

**Reward structure:**
- [X%] No reward (user didn't get anything)
- [Y%] Small reward (encouraging)
- [Z%] Big reward (exciting!)

**Examples:**
- [Specific reward example]
- [Specific reward example]

**Perceived value:** [What do users think they'll get?]

---

## Stage 4: Investment
**Type:** [Time / Data / Social / Customization]

**What user invests:**
- [Data]: [What they upload/create]
- [Time]: [How much effort required]
- [Social]: [Community/relationships]
- [Customization]: [What they personalize]

**Switching cost:** [Estimated hours/effort to switch]

**How to increase:**
- Accumulation: [How data grows]
- Relationship: [Community features]
- Customization: [Options available]

---

## Hook Strength
**Current DAU/MAU:** X%
**Target DAU/MAU:** Y% (+Z%)

**Confidence:** [High / Medium / Low]
**Why:** [Explain confidence level]

---

## Risks
- If [assumption], consequence: [impact]
- [Dark pattern risk]: [Mitigation]

## Open Questions
1. [Question about effectiveness]
2. [Question about user experience]

## Next 2 Actions
1. [Implement trigger] | Owner: [Person] | By: [Date]
2. [Measure DAU/MAU] | Owner: [Person] | By: [Date]
```

---

## Visual Output
This skill always produces:
1. **Hook Model loop diagram** (Trigger → Action → Reward → Investment → repeat)
2. **DAU/MAU improvement projection** (Current vs. target with timeline)
3. **Investment accumulation curve** (How switching cost grows over time)

---

## Output Conventions
- Mark assumptions with ▲
- Mark dark pattern risks with ⚠
- End with: Risks, Open Questions, Next 2 Actions
- Include confidence level: High / Medium / Low

---

## Important: Ethical Guardrails

**This is powerful:** Hook Model can create unhealthy addictions

**White hat usage:**
- User benefits from repeated usage (learning, productivity, connection)
- Honest communication (no dark patterns)
- User maintains control (easy unsubscribe, customizable frequency)
- Sustainable engagement (not gambling-like)

**Black hat usage (avoid):**
- Manipulative notifications (fake urgency)
- Hidden opt-outs (hard to unsubscribe)
- Gambling mechanics (pure randomness)
- Addictive patterns (intentional unhealthy addiction)

**Test yourself:**
- "Would I want this design used on me?"
- "Does user genuinely benefit?"
- "Are we being honest?"

If answers are "no," redesign with ethical guardrails.

---

## Cross-References
- [[engagement-strategies]] — Hook Model as Engagement Intensity lever
- [[churn-reduction]] — Hook Model as sticky feature strategy
- [[octalysis]] — Core drives behind variable rewards and investment
- [[behavioral-design]] — Fogg B=MAP model complements Hook stages
- [[health-score]] — Health scores detect when hook loops are failing
