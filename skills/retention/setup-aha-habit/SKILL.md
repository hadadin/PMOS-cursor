---
name: retention-setup-aha-habit
description: |
  Design 3 Activation Moments (Setup, Aha, Habit) + 4 Activation Fits to convert new users into engaged users.
  TRIGGERS: When optimizing onboarding, reducing setup friction, designing first-time user experience, improving D1/D7 activation, or fixing drop-off points in activation flow.
topic: retention
subtopic: activation
output: Activation flow design with three moments mapped, four fits evaluated, specific actions for each moment, and success metrics
kb-source: PM-Knowledge-Base/07-Retention-Engagement/activation-framework.md
---

# Three Activation Moments: Setup → Aha → Habit

> **One-liner**: Design three psychological milestones (Setup, Aha, Habit) that convert signups into engaged users through friction reduction, value celebration, and habit formation.

---
## When to Use
- Onboarding isn't working; users drop during signup or first session
- Low D1/D7 activation (< 60% completing setup, < 40% reaching aha)
- Need to redesign activation flow from scratch
- Want to personalize first-time experience by user segment
- Optimizing specific moment (e.g., aha moment not clear enough)

---
## Required Inputs
- **Product core value prop:** What is the ONE thing users should experience?
- **Current onboarding flow:** Today's flow from signup to aha (step-by-step)
- **Target persona(s):** Who are we optimizing for? (role, experience level, motivations)
- **Drop-off data:** Where are users abandoning? (signup step, aha attempt, etc.)
- **Aha moment hypothesis:** What should user do/see to realize value?
- **Current metrics:** Setup completion %, time-to-aha, D1 retention rate

---
## The Framework

### Moment 1: Setup (Reduce Friction)

**Goal:** Get user into "ready to use" state in minimal steps. User should be able to attempt core action within 5 minutes.

**Philosophy:** Minimize cognitive load. Every field, option, decision is friction.

#### Tactic 1: Smart Defaults

**Concept:** Pre-fill what you already know; set sensible defaults

**Implementation:**
1. **Identify required fields:** What is TRULY essential?
   - Usually: Email, password, name (3 max)
   - Defer: Avatar, timezone, preferences, integrations

2. **Pre-fill from available data:**
   - Email already entered
   - Name from email or browser data
   - Timezone from geolocation
   - Workspace name from company domain

3. **Set sensible defaults on everything else:**
   - Language from browser locale
   - Notification settings → minimal (not aggressive)
   - Privacy settings → safe defaults

**Example - Bad:**
```
Signup form (7 fields):
☐ Email                    ☐ Full Name
☐ Password                 ☐ Company Name
☐ Role                     ☐ Company Size
☐ Phone Number

Result: 40% signup completion (users frustrated by friction)
```

**Example - Good:**
```
Signup form (2 fields):
☐ Email                    ☐ Password
[Sign up with Google] ← Lower friction option

Result: 65% signup completion
```

#### Tactic 2: Progressive Disclosure

**Concept:** Show only what user needs right now. Hide 80% of features.

**Timeline:**
- **First time:** Core action + 1-2 supporting UI elements
- **Week 1:** When user has used core action, show related features
- **Month 1:** When user is exploring, show advanced features
- **Advanced:** API, integrations, settings (in menu, not front-center)

**Implementation:**
1. **Map user progression:** When is user ready for each feature?
2. **Trigger introduction:** At the right moment (not at signup)
3. **Smart hiding:** Show tutorials only to users who need them
4. **Power user path:** Let explorers find features themselves

---

#### Tactic 3: Guided Setup (Wizard Flow)

**Concept:** Linear, step-by-step flow with single clear next step

**Structure:**
```
Step 1: Create account (email, password)
   → Primary button: "Next" (bold, prominent)
   → No other options visible

Step 2: Name your workspace
   → Primary button: "Next"
   → Skip button (optional)

Step 3: Invite team (optional)
   → "Setup complete" (primary)
   → "Skip, set up later" (secondary)
```

**Implementation:**
1. **Visual hierarchy:** Primary action (bold, color, 44px+) vs secondary (subtle)
2. **Copy clarity:** Verb + outcome ("Create workspace" not "Continue")
3. **Progress indication:** "Step 2 of 3" or progress bar
4. **Escape hatches:** "Skip" button for optional steps

#### Moment 1 Metrics

| Metric | Definition | Target |
|--------|-----------|--------|
| **Setup completion rate** | % of signups finishing onboarding | > 70% |
| **Time to setup** | Avg minutes from signup to ready | < 5 min |
| **Drop-off rate** | Where do users abandon? | < 5% drop at critical steps |
| **Return after setup** | % completing setup who return day 2 | > 80% |

---

### Moment 2: Aha (Celebrate Value)

**Goal:** User completes core action and CLEARLY experiences value. "Oh! I get it now."

**Philosophy:** Make value tangible and personal. Generic is bad.

> [!warning]
> Aha moment is NOT signup, login, or tutorial. It's the moment they see the result of using the product.

#### What is an Aha Moment?

**Examples:**

| Product | Aha Moment | Why It's Aha |
|---------|------------|-------------|
| **Slack** | Send first message to channel; see it appear in real-time with reactions | Realizes instant communication; sees collaboration power |
| **Figma** | Create rectangle on canvas; invite collaborator; see them show up live | Realizes real-time collaboration is live |
| **Notion** | Create database with 3 items; see them in different views | Realizes database flexibility; understands tool power |
| **Dropbox** | Drop file onto folder; see it on phone automatically | Realizes sync power across devices |
| **GitHub** | Push first commit; see branch/PR workflow | Realizes version control workflow |

**Anti-patterns (NOT aha moments):**
- ❌ "Click through tutorial" (passive learning)
- ❌ "See feature demo" (someone else's value)
- ❌ "Read marketing copy" (explanation, not experience)
- ❌ "Complete profile" (admin task)

#### Tactic 1: Make Core Action Obvious

**Challenge:** Too many options; user doesn't know what to do

**Solution:** Single prominent CTA; hide everything else

**Bad:**
```
Landing after signup with navigation:
- Create        - Browse templates
- Explore       - Help
- Settings
→ User confused; which do I click?
```

**Good:**
```
Bold button: "Create your first [project]"
Supporting text: "You can invite teammates later"
No other primary CTAs
→ User knows exactly what to do
```

**Implementation:**
1. **Identify core action:** "Create X", "Send Y", "Connect Z"
2. **Make it a button** (not link): Bold, brand color, 44px+
3. **Label with outcome:** "Create project" not "New"; "Share design" not "Next"
4. **Use primary color:** Match brand (not secondary)
5. **Hide alternatives:** Secondary actions are subtle (text links, icons)

#### Tactic 2: Personalize the Aha Moment

**Challenge:** Generic celebration feels fake. "Create your first project" feels like template.

**Solution:** Use user's data to make it personal

**Bad:**
```
"Document created.
New users often add teammates next."
→ Generic; could be anyone
```

**Good:**
```
"Nice! You created '[User's Document Name]'.
Add teammates to collaborate real-time."
→ Personal; their name, their action
```

**Implementation:**
1. **Use their data:**
   - "You created [ProjectName]" not "[ProjectName] was created"
   - "Invite [suggested team members from email]"
   - "Your workspace: [WorkspaceName]"

2. **Celebrate their action:**
   - Animation: Subtle pulse, highlight, confetti
   - Message: "Great start!" or "You're all set!"
   - Next step: "Now try [obvious next action]"

3. **Social proof (optional):**
   - "100,000 teams use Figma to..." (optional, below)
   - "Here's what designers often do next..." (suggestions, not pressure)

#### Tactic 3: Cascade Value (Chain 2-3 Moments)

**Concept:** One aha is good; 2-3 related ahas is better. Show full power.

**Implementation:**
1. **Map value cascade:** 3-5 related aha moments
2. **Unlock progressively:** Complete action 1 → unlock action 2
3. **Celebrate each:** Recognition after each step
4. **Natural flow:** Each builds on previous

**Example - Figma:**
```
Step 1: Create rectangle → "I created a shape!"
Step 2: Select & customize → "I can modify it!"
Step 3: Invite teammate → "We can see changes in real-time!"
Step 4: Teammate comments → "Feedback is inline and instant!"
Step 5: Save to library → "We can reuse components!"
```

#### Moment 2 Metrics

| Metric | Definition | Target |
|--------|-----------|--------|
| **Aha rate** | % reaching aha moment | > 60% within day 1 |
| **Time to aha** | Hours from signup to core action | < 10 hours (ideally < 1 hour) |
| **Aha feeling** | Do users report "I got it"? | In testing: > 70% verbalize realization |
| **Correlation to retention** | Do aha users retain better? | Day 7 retention: aha users 2x better |

**Validation:** Watch 5-10 user tests. Ask: "What moment did you realize the value?" Look for when they say "Oh!", relax, or express delight.

---

### Moment 3: Habit (Independent Return)

**Goal:** User returns on their own (without reminder). They've begun a habit.

> [!tip]
> Habits take weeks, not days. Measure via return rate over time.

#### Tactic 1: Enable Repetition

**Challenge:** Some products are one-time use. Hard to form habit.

**Solution:** Expand use case or reduce friction to repeat

**Implementation:**
1. **Identify frequency:** Can user do core action daily? Weekly? Monthly?
   - Daily → habit possible
   - Weekly → weekly habit possible
   - Monthly → harder to form habit

2. **Reduce friction to repeat:**
   - Can user do action in 30 seconds? → Repeatable
   - Requires setup each time? → Won't repeat
   - Keyboard shortcut? → Faster repeat

3. **Encourage variation:**
   - Same action in different contexts
   - Related actions (create shape, annotate, share)

#### Tactic 2: Streaks & Progress

**Concept:** Track and celebrate consecutive days/weeks. Visualize progress.

**Examples:**
- "7 days in a row!" → User doesn't want to break streak
- Progress bar: "6 of 10 complete" → Visual motivation
- Leaderboards: "You: #2 this week (↑5)" → Social competition
- Badges: "Power User (10+ daily actives)" → Status, recognition

**Implementation:**
1. **Choose metric to streak:** Usually core action
   - Slack: "Posted in channels"
   - Figma: "Edited designs"
   - GitHub: "Contributed code"

2. **Make visible:**
   - Profile shows streak
   - Dashboard shows progress
   - Notifications remind before losing

3. **Leaderboard design:**
   - Rank users (globally or team-based)
   - Show movement (↑3, ↓1)
   - Highlight top performers
   - Don't shame bottom performers

> [!warning]
> Authentic metrics (streak, progress) > Artificial badges. Cheap gamification feels off.

#### Tactic 3: Strategic Notifications

**Challenge:** Too many = User ignores or disables

**Solution:** Only notify when user will care

**Anatomy:**
```
[Trigger] → [Action] → [Destination] → [Hook]
   ↓           ↓             ↓            ↓
What happened? What can they do? Where does it take them? Why should they care?
```

**Examples:**

**Good notification:**
```
Slack: "Sarah replied to your message"
→ Click notification
→ Direct to thread with context
→ Her reply is actually interesting
```

**Bad notifications:**
```
Generic: "Check out Slack!" (what? why?)
Too frequent: Every message triggers notification (fatigue)
No action: "Updates in #news" (vague; user has to search)
```

**Implementation:**
1. **Identify notification moments:** When is user NOT in product but would care?
2. **Design notification:**
   - Trigger: What event happened?
   - Action: What can they do from notification?
   - Destination: Link directly to the action
   - Hook: Why should they care? (Use their data, not generic)

3. **Control frequency:**
   - Smart batching (digest instead of 1:1)
   - Opt-in for different types
   - Quiet hours (don't notify 10pm-8am)
   - User preferences (change frequency per type)

4. **Test channels:**
   - In-app (immediate, if logged in)
   - Push (mobile, if opted in)
   - Email (daily digest, less frequent)
   - SMS (emergency/urgent only)

#### Moment 3 Metrics

| Metric | Definition | Target |
|--------|-----------|--------|
| **Return rate (D2)** | % active day 2 | > 40% |
| **Return rate (D7)** | % active day 7 | > 25% |
| **Return rate (D30)** | % active day 30 | > 15% |
| **Frequency (DAU/MAU)** | Active daily / monthly | Slack: 80%+; Notion: 30-40% |
| **Streak length** | Avg consecutive days active | > 10 days = habit forming |

---

## The Four Activation Fits

**Challenge:** Not all users follow the same path. Segment and personalize.

### Fit 1: Audience Fit
**Question:** Does user see themselves in the product?

**Tactics:**
- Language: Use domain language, not generic tech speak
- Personas: "Built for product designers"
- Imagery: Feature people who look like target users
- Testimonials: Quotes from customers users recognize

### Fit 2: Promise Fit
**Question:** Does product deliver on core promise?

**Tactics:**
- Lead with outcome: "Finish designs 2x faster" (not "collaborative design tool")
- Restate during onboarding: "This will help you ship designs faster"
- Before/after: "Before: 1 week feedback loops. After: 1 hour inline comments"
- Quantify value: "Save 5 hours per week"

### Fit 3: Intent Fit
**Question:** Is user actively trying to solve this problem RIGHT NOW?

**Tactics:**
- Acknowledge problem immediately: "I see you're building a design system"
- Detect intent signals: Email subject, signup form, referral source
- Use painkiller language (urgent) not candy (nice-to-have)
- Create urgency (if appropriate): "Your design review is in 2 days"

### Fit 4: Knowledge Fit
**Question:** Can user intuitively use product without extensive training?

**Tactics:**
- Simplify UI: Hide 80% of features initially
- Inline help: Tooltips, micro-copy, examples
- Leverage mental models: If they know Figma, similar flow
- Quick start resources: 2-min video, 3-step guide, one-click help

---

## Output Template

```markdown
# Activation Flow: [Product Name]

## Moment 1: Setup
**Goal:** Get user ready in < 5 minutes

**Required Data:**
- Email, Password (required)
- [1 optional field]

**Smart Defaults:**
- [What to auto-fill from available data]

**Progressive Disclosure:**
- Day 0: [Core action + 1-2 supporting elements]
- Week 1: [Introduce feature]
- Month 1: [Introduce advanced features]

**Setup Flow:**
Step 1: [Action] → [Metric: X% complete]
Step 2: [Action] → [Metric: Y% complete]
Step 3: [Action] → [Metric: Z% complete]

**Moment 1 Metrics:**
- Setup completion: X% (target: > 70%)
- Time to setup: Y min (target: < 5 min)
- Return day 2: Z% (target: > 80%)

---

## Moment 2: Aha
**Goal:** User experiences core value in < 10 minutes

**Core Action:** [Specific behavior user should do]

**Aha Narrative:** [Qualitative: what should user feel/understand]

**Personalization:**
- Use their data: [Name, document, workspace]
- Celebrate: [Message, animation, next step]

**Cascade Value (2-3 ahas):**
Step 1: [Action] → "You realized [benefit]"
Step 2: [Action] → "You realized [benefit]"
Step 3: [Action] → "You realized [benefit]"

**Moment 2 Metrics:**
- Aha rate: X% (target: > 60% by day 1)
- Time to aha: Y min (target: < 10 min)
- Aha → D7 retention: Z% (target: 2x non-aha users)

---

## Moment 3: Habit
**Goal:** User returns independently; habit forming

**Core Loop:** [Trigger] → [Action] → [Reward]

**Frequency Strategy:**
- Natural frequency: [Daily/Weekly/Monthly]
- Friction to repeat: [How easy is repeat?]
- Variation: [How can user repeat with variety?]

**Habit Mechanics:**
- Streaks: [What metric to streak?]
- Progress: [How to visualize?]
- Notifications: [When to notify? What to say?]

**Moment 3 Metrics:**
- Return D2: X% (target: > 40%)
- Return D7: Y% (target: > 25%)
- Return D30: Z% (target: > 15%)
- DAU/MAU: A% (target: [industry benchmark])

---

## Four Activation Fits Assessment
- **Audience Fit:** Are target users seeing themselves? [Evidence/fix]
- **Promise Fit:** Does onboarding deliver on signup value prop? [Evidence/fix]
- **Intent Fit:** Are we acknowledging user's active problem? [Evidence/fix]
- **Knowledge Fit:** Can user intuitively reach aha without training? [Evidence/fix]

---

## A/B Testing Plan
**Variation A (Control):** [Current approach]
**Variation B:** [Test setup friction reduction]
**Variation C:** [Test aha personalization]

**Metric to measure:** Day 7 retention
**Duration:** 2-4 weeks
**Decision rule:** Implement variation with highest day 7 retention

---

## Assumptions ▲
[Key assumptions that could be wrong]

## Risks
- If [assumption] is wrong, consequence is [impact]
- If [moment] fails, fallback is [alternative]

## Open Questions
1. Do we have [data]? If not, recommend [research] by [date]
2. Have we validated [assumption]? If not, recommend [method]

## Next 2 Actions
1. [Specific task] | Owner: [Person] | By: [Date]
2. [Specific task] | Owner: [Person] | By: [Date]
```

---

## Visual Output
This skill always produces:
1. **Three-moment flow diagram** (Setup → Aha → Habit with key metrics)
2. **Four Fits assessment matrix** (Current state vs. ideal for each fit)
3. **A/B test plan** (Variations, metrics, decision rules)

---

## Output Conventions
- Mark assumptions with ▲
- Mark risks with ⚠
- End with: Risks, Open Questions, Next 2 Actions
- Include confidence level: High / Medium / Low

---

## Cross-References
- [[retention-bullseye]] — Activation as first ring in retention strategy
- [[engagement-strategies]] — How to keep users engaged after activation
- [[churn-reduction]] — Activation excellence prevents early churn
- [[pnip-pyramid]] — PNIP levers (Product, Notifications, Incentives, People) to support activation
