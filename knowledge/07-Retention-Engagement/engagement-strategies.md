---
title: Engagement Strategies & Use Cases
tags: [engagement, retention, frequency, use-cases, intensity, reforge]
sources: [Reforge Retention + Engagement Course]
last_updated: 2026-03-28
aliases: ["four engagement levers deepen value for power core and casual user segments"]
---

# Engagement Strategies: Four Levers to Increase Value

Engagement is the depth of user interaction with product. Beyond activation, users must continue using the product with increasing frequency and intensity.

> [!tip]
> Engagement isn't activity for activity's sake. It's expanding the value users get from the product through deeper usage.

---

## Understanding User Segments

### Three User Segments by Engagement Level

#### Segment 1: Power Users
**Definition:** 20% of users; 80% of value/engagement metrics

**Characteristics:**
- Use product daily or multiple times daily
- Explore advanced features
- Advocate for product (word-of-mouth, reviews)
- High lifetime value
- Least likely to churn

**Example:** Slack
- Users in #product, #engineering posting 50+ messages/day
- Use advanced features: threads, reactions, saved items, integrations
- Host internal demos; recommend to other teams

**Strategy:**
- Don't interrupt; let them use
- Provide advanced features (API, automation, integrations)
- Community (power user forum, beta features)
- VIP support (fast response, dedicated help)

---

#### Segment 2: Core Users
**Definition:** 60% of users; 15-20% of engagement

**Characteristics:**
- Use product weekly or 2-3x per week
- Use core features; ignore advanced features
- Consistent but not exploratory
- Good retention; medium churn risk
- Medium lifetime value

**Example:** Slack
- Users who check messages morning and evening
- Participate in 2-3 channels
- Don't explore integrations or advanced workflows

**Strategy:**
- Introduce new use cases (expand what they use product for)
- Recommended features based on usage
- Time-based reminders (morning digest, evening summary)
- Gradual feature introduction (don't overwhelm)

---

#### Segment 3: Casual Users
**Definition:** 20% of users; 5% of engagement

**Characteristics:**
- Use product infrequently (monthly or less)
- Only use most basic features
- High churn risk
- Low lifetime value
- Often become free tier loiterers

**Example:** Slack
- Users who check in once a week
- Read messages but rarely post
- Don't use search, threads, or integrations

**Strategy:**
- Win-back campaigns (remind of value, new features)
- Activation focus (get to core action more frequently)
- Consider de-prioritizing (low ROI to focus on casual users)
- Feature streamlining (simplify initial experience)

---

## Four Engagement Strategies

### Strategy 1: Adding Use Cases

**Goal:** Expand the problem space your product solves. User uses product for more reasons.

**Example:** Slack expansion
```
Initial use case: Team communication (messages, channels)
New use cases:
- Shared workflows (pin important messages)
- File sharing and collaboration (Google Docs integration)
- Decision making (polls, voting)
- Knowledge management (searchable history, pins)
```

**How to identify new use cases:**

**1. Observe power users:**
- What do power users do that casual users don't?
- Slack: Power users use threads for conversations; casual users use channels only
- Notion: Power users create databases and relations; casual users create pages

**2. Research user feedback:**
- "I wish I could..."
- "We use X for Y, but we need something for Z"
- Support tickets: What alternate solutions are they trying?

**3. Analyze adjacent markets:**
- Who is the competitor? (Slack = Email, Zoom, in-person meetings)
- What do competitors do that we don't? (Could become new use case)
- What pain points in adjacent problems could we solve? (Notion = Notes, Docs, Spreadsheets)

**4. Test new use cases:**
- Small feature test: Can we solve this problem?
- User research: Do target users care about this use case?
- Adopt: If proven, make first-class feature

**Example: Figma expansion**
```
Initial use case: Design tools (rectangle, text, vector tools)
New use cases (over time):
- Prototyping (link screens, animate transitions)
- Dev handoff (export specs, inspect mode for engineers)
- Design systems (components, tokens)
- Collaboration (real-time editing, comments)
→ Each new use case brings in users who previously didn't need Figma
```

**Engagement effect:**
```
User with only one use case:
- Uses Figma to design UI
- Exports to Photoshop for handoff
- Uses InVision for prototyping
→ Uses Figma 30% of time (shares with other tools)

User with multiple use cases:
- Uses Figma to design UI
- Uses Figma to prototype
- Uses Figma for design system
- Uses Figma for handoff
→ Uses Figma 80% of time (most tasks in Figma)
```

**Use case expansion framework:**

| Use Case | Barrier to Adopt | How to Lower Barrier |
|----------|-----------------|-------------------|
| **Prototyping** | Learning new interaction model | Tutorial; pre-built interactions; drag-and-drop |
| **Design systems** | Complexity of managing components | Component UI; naming conventions; auto-generated docs |
| **Dev handoff** | Engineering doesn't understand design language | Export specs; inspect mode; design tokens |
| **Collaboration** | Real-time coordination feels risky | Snapshot before collaboration; easy undo; version history |

---

### Strategy 2: Increasing Frequency

**Goal:** User performs core action more often. Daily instead of weekly. Weekly instead of monthly.

**Philosophy:** Natural frequency of the problem, not artificial demands

---

#### How to identify natural frequency:

**Step 1: Measure current frequency**
```
Metric: "% of active users performing core action daily/weekly/monthly"

Example (Slack):
- Daily: 60% of active users (core team members)
- Weekly: 20% of active users (occasional participants)
- Monthly: 10% (lurkers)
- Never: 10% (inactive)
```

**Step 2: Identify natural rhythm of problem**
```
Problem: Team coordination happens continuously throughout day
Natural frequency: 8+ times per day

Problem: Project management happens during standups and reviews
Natural frequency: 2x per day (morning standup, evening sync)

Problem: Document writing happens sporadically
Natural frequency: Irregular (depends on project deadlines)
```

**Step 3: Compare current vs. potential**
```
Current frequency: 20% of users active weekly
Natural frequency: 60% of users could be active daily
Gap: 40% opportunity
```

---

#### How to increase frequency:

**Tactic 1: Align with natural triggers**

**Concept:** Tie product usage to natural daily occurrences in user's workflow

**Examples:**

**Slack — Align with communication rhythm:**
```
Natural trigger: Team coordination happens at specific times
- Morning standup (9am)
- Mid-day sync (12pm)
- End of day wrap-up (5pm)

Product response:
- Send digest at 8:50am ("What you missed this morning")
- Highlight unread at 11:50am ("5 messages need your attention")
- End-of-day summary at 4:50pm ("You have 23 unread messages")
→ Users check Slack at natural rhythm times
```

**Notion — Align with note-taking rhythm:**
```
Natural trigger: Notes captured when ideas emerge or work happens
- During meetings (capture action items)
- During deep work (document progress)
- At end of day (journal/capture learnings)

Product response:
- Meeting mode (quick capture with templates)
- Sidebar quick-add (don't interrupt flow)
- Daily recap email ("You added 5 notes today")
→ Users add to Notion at natural rhythm
```

**Fitness app — Align with workout rhythm:**
```
Natural trigger: People work out at specific times
- Morning workout (6am)
- Lunchtime run (12pm)
- Evening gym (6pm)

Product response:
- Pre-workout reminder at 5:50am ("Ready for your run?")
- Log quick-entry during workout
- Post-workout summary and streak notification
→ Users log every workout at natural time
```

---

**Tactic 2: Remove friction to repeat**

**Concept:** Each repeat of core action should be easier than the first

**Examples:**

**Slack — Remove friction:**
```
First message: Setup workspace, invite team, find channel, type message (5 minutes)
Repeat messages: Open app, find channel, type message (30 seconds)

Friction reduction:
- Frequent channels pinned (visible on home)
- Search (quick access to any channel)
- Keyboard shortcuts (@user, cmd+k to search)
→ Lower friction = Higher repeat frequency
```

**Figma — Remove friction:**
```
First design: Create file, learn tools, create shape, export (1 hour)
Repeat designs: Open file, quick edit, auto-save (10 minutes)

Friction reduction:
- Auto-save (no manual save steps)
- Recent files (quick access to current projects)
- Components (reuse reduces recreation time)
→ Lower friction = Design more frequently
```

---

**Tactic 3: Variable rewards**

**Concept:** Make repeat action unpredictable but rewarding (see Habit Model)

**Examples:**

**Slot machine effect (use carefully):**
```
Each pull has unknown reward
- User pulls lever
- Sometimes: 0 reward (loss, bummer)
- Sometimes: Small reward (nice!)
- Sometimes: Jackpot (amazing!)
→ Unpredictability creates compulsion to repeat

Real examples:
- Social media feed (unknown what content will appear)
- Notifications (unknown interesting message waiting)
- Leaderboard (unknown if you moved up rank)
```

> [!warning]
> Variable rewards can be manipulative. Use for good (habit formation) not evil (addiction tactics)

---

### Strategy 3: Increasing Feature Usage

**Goal:** Users discover and use high-value features they currently ignore

**Example:**
```
User only uses Slack's basic messaging
Potential unused: Threads, reactions, search, integrations, workflows

Increase feature usage:
- Show when to use threads ("Try a thread for related convos")
- Pre-suggest reactions ("Emoji react instead of typing")
- Highlight search capabilities ("Here's what you searched for yesterday")
→ User discovers and adopts advanced features
```

---

#### How to increase feature usage:

**Tactic 1: Identify under-used high-value features**

**Analysis:**
```
Feature adoption matrix:
           High Value    Low Value
High Use   [Keep it!]    [De-prioritize]
Low Use    [Opportunity] [Remove/Archive]

Example (Slack):
Threads: High value, 40% usage (opportunity to increase)
Reactions: High value, 30% usage (opportunity to increase)
Workflows: Medium value, 15% usage (opportunity)
```

**Focus:** High-value + Low-usage features

---

**Tactic 2: Progressive feature introduction**

**Concept:** Gradually introduce features as user readiness increases

**Examples:**

**Figma progression:**
```
Day 1: Design tools (rectangle, text, vector) + basic sharing
Week 1: Components (reusable elements)
Month 1: Prototyping (add interactions)
Month 3: Design systems (tokens, styles)
Month 6: Dev handoff (inspect, export)

Why progression:
- Day 1: User hasn't designed yet; don't overwhelm
- Week 1: User has designed something; understands design problem
- Month 1: User has multiple designs; ready to learn flows
→ Introduce features when user readiness is highest
```

**Implementation:**
1. **Map user progression:** When is user ready for each feature?
2. **Trigger introduction:** Email, in-app message, tooltip at right time
3. **Smart defaults:** Show tutorials only to users who need them
4. **Optional exploration:** Power users can find features themselves

---

**Tactic 3: Guided feature discovery**

**Concept:** Help users discover features without overwhelming them

**Examples:**

**Slack — Feature discovery:**
```
Notification: "Try threads to keep conversations organized"
Shows: Example of thread (screenshot)
Action: "Show me how" (goes to thread creation flow)
Not: "Read 5-page docs about threads"
```

**Notion — Feature discovery:**
```
User creates 5 database items manually
Notification: "Bulk import would save you time" (shows how)
Shows: Template with 100 items imported in seconds
Action: "Try bulk import" (tutorial)
```

**GitHub — Feature discovery:**
```
User has 3 open PRs
Notification: "Use draft PRs to track work-in-progress"
Shows: How to mark PR as draft
Action: "Create draft PR" (guided flow)
```

---

### Strategy 4: Increasing Intensity

**Goal:** Users deepen their engagement. Use advanced features. Rely on product more.

**Example:**
```
User uses Slack for messaging (basic)
Potential intensity: Use Slack for project management, workflows, integrations

Increase intensity:
- Showcase workflows (automate notifications)
- Show integrations (GitHub commits, Jira status in Slack)
- Advanced permissions (control who sees what)
→ Slack becomes more critical to workflow
```

---

#### How to increase intensity:

**Tactic 1: Gamification (achievements, progression)**

**Examples:**

**Slack progression:**
```
Level 1: Send first message
Level 2: Create first channel
Level 3: Invite 5 people to workspace
Level 4: Use threads (5 messages in threads)
Level 5: React to messages (10 reactions)
Level 6: Use advanced features (3 different integrations)
→ Progression shows expansion of capabilities
```

**Benefits:**
- Clear visible goals (motivation)
- Sense of accomplishment (emotional)
- Exploration encouragement (feature discovery)

---

**Tactic 2: Advanced workflows (power features)**

**Examples:**

**Slack workflows:**
```
Basic: Send message to channel
Advanced:
- Auto-notification when someone mentions X
- Auto-create reminder when message contains "TODO"
- Auto-archive when conversation ends
→ Intensity = Product becomes more integrated into workflow
```

**GitHub Actions:**
```
Basic: Create code, get review
Advanced:
- Auto-run tests on every commit
- Auto-deploy when PR merged
- Auto-notify when deployment fails
→ Intensity = Product becomes critical to development process
```

---

**Tactic 3: Community & social proof**

**Examples:**

**Usage leaderboards:**
```
"Your team's Slack usage:"
1. Sarah: 2,000 messages
2. You: 1,500 messages
3. Mike: 800 messages

Effect: Social competition; users post more to rank higher
```

**Power user showcases:**
```
"How engineering at Company X uses Slack for code reviews"
(Shows advanced workflows, integrations, custom commands)

Effect: User sees what's possible; inspired to try advanced features
```

---

## Building an Engagement Machine

**Framework:** Signal identification → Message crafting → Activation flow → Destination clarity

### Step 1: Signal Identification
**What:** Identify behavior signals indicating user readiness for engagement

**Examples:**

| Signal | Interpretation | Action |
|--------|-----------------|--------|
| **User completes setup** | User successful in activation; ready to go deeper | Introduce new use case |
| **User creates 5 items** | User understands core action; ready for efficiency gains | Show bulk import feature |
| **User invites 3 people** | User advocates for product; ready for team features | Show team collaboration |
| **User accesses same feature 2x** | User understands one feature; ready for related features | Show thread → suggest reactions |
| **User reaches weekly milestone** | User has habit; engagement momentum | Celebrate + introduce next level |

---

### Step 2: Message Crafting
**What:** Create message explaining "why now, why this feature"

**Bad message:**
```
"You're now eligible for integrations"
(What? Why? Who cares?)
```

**Good message:**
```
"You're sending 50 messages a day! Integrations could save you time.
Connect GitHub to auto-post commits in #engineering"
(Shows they hit milestone + specific use case + benefit)
```

---

### Step 3: Activation Flow
**What:** Create one-click flow to try new engagement

**Bad flow:**
```
User gets message → Clicks → Long doc about feature → Read → Set up manually → Done
(Too many steps; user abandons)
```

**Good flow:**
```
User gets message → Clicks → Flow starts with example → One click setup → Done
(Minimal steps; user tries feature)
```

---

### Step 4: Destination Clarity
**What:** Make it clear what user will accomplish after flow

**Bad destination:**
```
"Explore integrations page"
(Vague; overwhelming choice)
```

**Good destination:**
```
"Connect GitHub to #engineering channel in 2 minutes"
(Specific outcome, clear time)
```

---

## Defining & Measuring Engagement

### How to define engagement

**Qualitative definition:**
```
"A user is engaged if they're using the product to solve problems they care about,
with increasing frequency and depth over time"
```

**Quantitative definition:**
```
Engagement = Frequency × Breadth × Depth

Frequency: How often does user use product? (Daily, weekly, etc.)
Breadth: How many different use cases does user explore? (1, 3, 5 features)
Depth: How advanced are the features they use? (Basic, intermediate, advanced)

Score: (# of days active in month) × (# of different features) × (avg feature depth)
```

---

### Engagement measurement

**Engagement Score (composite metric):**
```
Engagement Score = (DAU/MAU) × (Feature Breadth Score) × (Feature Depth Score)

DAU/MAU: What % of active users log in daily?
- Score 0.5 = 50% daily (good for weekly products)
- Score 0.8 = 80% daily (excellent for daily products)

Feature Breadth Score: How many features does user use?
- Score 0.3 = Uses only 1-2 core features (low breadth)
- Score 0.6 = Uses 3-5 features (medium breadth)
- Score 0.9 = Uses 6+ features including advanced (high breadth)

Feature Depth Score: How advanced are the features?
- Score 0.3 = Only basic features (shallow)
- Score 0.6 = Mix of basic and advanced (medium)
- Score 0.9 = Primarily advanced features (deep)
```

**Example:**
```
User A:
- DAU/MAU = 0.9 (logs in 90% of days)
- Breadth = 0.6 (uses 4 features)
- Depth = 0.7 (some advanced)
- Engagement = 0.9 × 0.6 × 0.7 = 0.38

User B:
- DAU/MAU = 0.3 (logs in 30% of days)
- Breadth = 0.3 (uses 1-2 features)
- Depth = 0.3 (only basic)
- Engagement = 0.3 × 0.3 × 0.3 = 0.03

User A is 12x more engaged than User B
```

---

### Engagement CDF Curve

**Visualization:** Cumulative distribution of users by engagement score

```
100% ┤■ (some users are highly engaged)
     │ ╲
75%  │  ╲
     │   ╲ (slope indicates distribution)
50%  │    ╲
     │     ╲
25%  │      ╲──■ (tail of low-engagement users)
     │         ╲─────■ (floor of inactive users)
  0% └──────────────────────────────────→ Engagement Score
     0        0.1      0.2      0.3
```

**Interpretation:**
- 50% of users have engagement score > 0.15
- 25% of users have engagement score > 0.25
- 5% of users have engagement score > 0.35 (power users)

**Use:** Identify where your engagement distribution is; target moving people right (higher engagement)

---

## Engagement Analysis Framework

### Segmentation by engagement level

1. **Power users (Top 10%):** Engagement > 0.3; daily usage; multiple features
2. **Core users (Next 40%):** Engagement 0.1-0.3; 2-3x weekly; core features
3. **Casual users (Remaining 50%):** Engagement < 0.1; monthly usage; 1-2 features

### Tactics by segment

| Segment | Goal | Tactics |
|---------|------|---------|
| **Power users** | Expand usage even more | Advanced features, API, integrations |
| **Core users** | Move toward power user | New use cases, feature discovery, community |
| **Casual users** | Move to core users | Activation, new use cases, win-back |

---

## Key Takeaways

1. **Four engagement levers:** Add use cases → Increase frequency → Increase feature usage → Increase intensity
2. **Know your natural frequency:** Don't force daily usage if problem happens weekly
3. **Progress features:** Introduce advanced features as user readiness increases
4. **Remove friction:** Make repeat actions easier than first-time actions
5. **Measure engagement:** Frequency × Breadth × Depth
6. **Segment and tailor:** Power users need different tactics than casual users
7. **Build engagement machine:** Signal → Message → Flow → Destination

---

## Cross-References
- [[retention-bullseye]] — Engagement as strategy for improving retention
- [[activation-framework]] — Activation precedes engagement
- [[churn-reduction]] — Engagement prevents churn
- [[loyalty-gamification]] — Gamification for engagement intensity

## Related
→ [[knowledge/graph/product-craft/_moc-product-craft|Product Craft]]
