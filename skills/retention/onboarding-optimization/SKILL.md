---
name: retention-onboarding-optimization
description: |
  Onboarding optimization: 3 Pillars (Capture, Nurture, Personalize) + quiz-based flows to get users to core value fast.
  TRIGGERS: When improving onboarding, reducing signup friction, designing first-week nurture sequences, or personalizing paths by user type.
topic: retention
subtopic: activation
output: Optimized onboarding plan with capture strategy, nurture sequences, and personalized paths by segment
kb-source: PM-Knowledge-Base/10-Frameworks-Reference/onboarding-optimization.md
---

# Onboarding Optimization: Three Core Pillars

> **One-liner**: Three-pillar system (Capture only critical data, Nurture the relationship, Personalize by segment) to get users to core value faster, building confidence and habit formation.

---
## When to Use
- Improving day-1 and day-7 activation rates
- Reducing signup field drop-off
- Designing first-week email nurture sequences
- Creating segment-specific onboarding paths
- Setting up quiz-based personalization

---
## Required Inputs
- **Current onboarding metrics:** Signup completion %, time-to-first-action, D1/D7 retention
- **Current signup form:** List all fields asked at signup
- **Target personas:** Who are we onboarding? (solo, team lead, enterprise)
- **Aha moment:** What should user do/see in first session?
- **Email/messaging channels:** Available tools (HubSpot, Braze, Intercom, etc.)
- **Personalization capability:** Can we segment and show different flows?

---
## The Framework

### Pillar 1: Capture Only Critical Data

**Principle:** Ask for the absolute minimum data needed to deliver value. Everything else comes later.

#### Stage 1: At Signup (Reduce Friction)

**Golden rule:** Every field added reduces conversion by 3-7%. At 5 fields, lose 15-35%.

**Target:** 2-3 fields maximum

```
GOOD (2-3 fields):           BAD (7+ fields):
☐ Email                      ☐ Email
☐ Password                   ☐ Password
[Sign up with Google]        ☐ Full Name
                             ☐ Company Name
Conversion: 65%              ☐ Company Size
                             ☐ Role
                             ☐ Phone Number

                             Conversion: 40%
```

#### Stage 2: Progressive Profiling (Collect Over Time)

Instead of asking at signup, ask as user engages:

**Timeline:**
```
Day 0 (Signup):
→ Email, Password

Post-signup (30 sec after):
→ Name, Company

After first action (5 min in):
→ Role, Company size

After first week (Day 7):
→ Use case, preferences

After first month (Day 30):
→ Advanced settings
```

**Implementation:**
- Form fields in sequence, not all at once
- Each form: "Can skip" option (don't force)
- Clear value exchange: "To [benefit], we need [data]"

**Example:**
```
GOOD value exchange:
"To recommend the right plan for you, what's your company size?"
(User thinks: "Ah, this helps them help me")

BAD no value exchange:
"What's your company size?" [Dropdown]
(User thinks: "Why do they need this?")
```

#### Stage 3: Smart Defaults

Pre-fill what you can:
- Email address (already entered)
- Name (from email or Google sign-up)
- Timezone (from browser geolocation)
- Language (from browser locale)
- Company (domain from email)

**Result:** From 5 fields → 1-2 required, rest pre-filled

---

### Pillar 2: Nurture the Relationship

**Principle:** Onboarding doesn't end at signup. Continues through first week, building confidence and habit.

#### Email Follow-Up Sequences

**Day 0 (Signup):**
- Confirm email
- Welcome message: "Here's what you can do in first 5 minutes"
- Link to getting started guide

**Day 1:**
- "Here's what other users did on day 1"
- Pro tip: "Most successful users [specific behavior]"
- Reminder: "Your first task is 2 minutes away"

**Day 3:**
- "You've completed [X]. Here's what's next"
- Feature highlight: "Try [feature] to [benefit]"
- Social proof: "[Number] users loved this feature"

**Day 7:**
- Feedback request: "What was your first week like?"
- Obstacle removal: "Stuck? Here's how [user] solved it"
- Momentum: "You're on track to [benefit]"

#### Interactive Guides (In-App Tours)

**2-3 minutes max**

**Structure:**
```
Step 1: Click "New Task"
        (Button highlights, tooltip shows)

Step 2: Enter task description
        (Input field highlights)

Step 3: Set due date (optional)
        (Calendar picker shows)

Step 4: Click "Create"
        (Button highlights; action is quick)

Step 5: Celebrate!
        (Confetti, "First task created!" message)
        (Offer: "Show me more" or "Explore on your own")
```

#### Feedback Channels

Make it easy for stuck users:
- Help chat widget (Intercom, Zendesk)
- "Stuck?" button linking to docs/FAQ
- Email support with fast response (< 1 hour for onboarding)
- In-app feedback ("This is confusing")

#### Behavioral Triggers (Automated)

**Trigger: User signed up but never returned**
```
Email: "We miss you! Here's how to get started in 5 minutes"
Include: Direct link to onboarding, specific first action
```

**Trigger: User completed first action**
```
Email: "Great start! Here's how to do more"
Include: Next-step recommendations, related features
```

**Trigger: User is stuck (day 7, < 3 actions)**
```
Email: "Let's get you unblocked"
Include: Common obstacles, solutions, offer help
```

---

### Pillar 3: Personalize the Experience

**Principle:** Different users need different paths. Don't use one-size-fits-all.

#### Segmentation Approach

**By Adoption Stage:**
- **New (Day 0-7):** Guided, simplified path
- **Returning (Day 8+):** Full features, self-serve

**By User Type:**
- **Solo users:** Personal workflow setup
- **Team leads:** Team onboarding, collaboration
- **Enterprise:** Admin controls, compliance, SSO

**By Tech Proficiency:**
- **New to software:** Extra guidance, tooltips
- **Power user:** Advanced options, shortcuts

#### Quiz-Based Segmentation (Recommended)

**Best practice: 5-6 questions, < 2 minutes**

**Example quiz:**

```
"Let's personalize your setup"

Q1: What's your primary goal?
    a) Personal task management
    b) Team collaboration
    c) Project delivery
    d) Enterprise processes

Q2: Team size?
    a) Just me
    b) 2-10 people
    c) 10-50 people
    d) 50+ people

Q3: How tech-savvy are you?
    a) New to software
    b) Comfortable with basic tools
    c) Power user
    d) Developer/technical

Q4: Your biggest pain point?
    a) Staying organized
    b) Visibility across team
    c) Integration with other tools
    d) Compliance/audit

Q5: Timeline?
    a) Nice to have
    b) This quarter
    c) This month
    d) Urgent/blocking work

→ Route to: Solo, Team, Enterprise, or Developer onboarding
```

#### Personalized Onboarding Campaigns

**Solo User Path:**
```
Email: "Your personal task system is ready"
Guide: "Create your first task (1 minute)"
Follow-up tips: "Staying organized"
Frequency: Email every 3 days
```

**Team Onboarding Path:**
```
Email: "Invite your team"
Guide: "Set up team workflows"
Sequence: Project creation → team permissions → collaboration
Frequency: Email every 2 days
```

**Enterprise Path:**
```
Email: "Let's set up SSO and compliance"
Guide: "Admin controls and settings"
Sequence: User management → audit logs → integrations
Support: Assigned CS rep (from PNIP layer 4)
```

#### A/B Testing Onboarding

**Test hypothesis:** "Shorter form (2 fields) will have higher D7 retention than current form (5 fields)"

```
Control (A): Current 5-field form
Variant (B): New 2-field form
Variant (C): Video tour instead of text guide
Variant (D): Personalized path (quiz-based)

Metric to measure: Day-7 retention
Duration: 2-4 weeks
Decision rule: Implement variant with highest D7 retention
```

---

## Table States: UX for Onboarding

Handle all data states gracefully:

### Empty State (No data yet)
```
╔═══════════════════════════════════╗
║ Your tasks                        ║
╠═══════════════════════════════════╣
║                                   ║
║  🎯 No tasks yet                  ║
║                                   ║
║  Create your first task to get    ║
║  started. Takes 1 minute.         ║
║                                   ║
║  [+ Create Task] [Learn more]     ║
║                                   ║
╚═══════════════════════════════════╝
```

**Key:** Clear message + actionable CTA + icon

### Loading State (Fetching)
```
╔═══════════════════════════════════╗
║ Your tasks                        ║
╠═══════════════════════════════════╣
║ ⟳ Loading your tasks...           ║
╚═══════════════════════════════════╝
```

**Key:** Spinner + "Loading" message + estimated time (if > 3 sec)

### Error State (Failed)
```
╔═══════════════════════════════════╗
║ Your tasks                        ║
╠═══════════════════════════════════╣
║ ⚠️ Couldn't load your tasks       ║
║                                   ║
║ Something went wrong. Please try  ║
║ again or contact support.         ║
║                                   ║
║ [Retry] [Contact Support]         ║
╚═══════════════════════════════════╝
```

**Key:** Clear error + recovery steps + support link

### Populated State (Success)
```
╔═══════════════════════════════════╗
║ Your tasks               [Sort] ⋮ ║
╠═══════════════════════════════════╣
║ ☐ [Task 1] Due Mon, @John         ║
║ ☐ [Task 2] Due Fri, @Me           ║
║ ☐ [Task 3] No due date, @Team     ║
╠═══════════════════════════════════╣
║ +3 more                 [View all] ║
╚═══════════════════════════════════╝
```

**Key:** Clear data display + actions available + pagination

---

## Key Metrics

### Primary Metrics

| Metric | Definition | Target | Why |
|--------|-----------|--------|-----|
| **Signup completion** | % of signups finishing signup form | > 80% | Reduces early friction |
| **Time-to-first-action** | Minutes from signup to first core action | < 10 min | Speed = less drop-off |
| **D1 retention** | % of signup cohort active day 2 | > 50% | First impression matters |
| **D7 retention** | % of signup cohort active day 7 | > 40% | Habit formation |

### Secondary Metrics

| Metric | Definition | Why |
|--------|-----------|-----|
| **Time-to-value** | Minutes from signup to experiencing core value | Faster = more engagement |
| **Quiz-to-onboarding rate** | % completing quiz who start onboarding | Personalization acceptance |
| **Feature adoption by D7** | % trying key feature by day 7 | Feature discoverability |
| **Email open rate** | % of nurture emails opened | Engagement signal |

---

## Output Template

```markdown
# Onboarding Optimization: [Product]

## Current State
**Current D7 Retention:** X%
**Current Time-to-First-Action:** Y minutes
**Current Signup Completion:** Z%

---

## Pillar 1: Capture Only Critical Data

**Current form fields:** [List]
**Problem:** [Friction/data overload issue]

**New approach:**
- Signup: [Email, Password] (2 fields)
- Progressive profiling:
  - Day 0: [Post-signup: Name, Company]
  - Day 1: [After first action: Role]
  - Week 1: [After active use: Use case, preferences]

**Expected impact:** Signup completion Z% → Z+5%

---

## Pillar 2: Nurture the Relationship

**Email sequence:**
- Day 0: [Content]
- Day 1: [Content]
- Day 3: [Content]
- Day 7: [Content]

**In-app guides:**
- [Guide 1]: [Steps]
- [Guide 2]: [Steps]

**Behavioral triggers:**
- If [condition], send [message]
- If [condition], send [message]

**Support channels:** [Chat, docs, etc.]

**Expected impact:** D7 retention Y% → Y+8%

---

## Pillar 3: Personalize the Experience

**Segmentation approach:** [Quiz or other method]

**Quiz (if applicable):**
- Q1: [Question] → Routes to [segment]
- Q2: [Question] → Routes to [segment]
- Q3: [Question] → Routes to [segment]

**Segments:**
1. **Solo users:** [Path description]
   - Email: [Cadence]
   - Guide: [Content]

2. **Team users:** [Path description]
   - Email: [Cadence]
   - Guide: [Content]

3. **Enterprise users:** [Path description]
   - Email: [Cadence]
   - Support: [Assigned CS rep]

**A/B tests:**
- Control: [Current approach]
- Variant B: [Test approach 1]
- Variant C: [Test approach 2]
- Metric: D7 retention
- Duration: 2-4 weeks

**Expected impact:** D7 retention across segments: +10-15%

---

## Expected Impact Summary
- **D7 Retention:** X% → Y% (+Z points)
- **Time-to-First-Action:** Y minutes → Z minutes
- **Signup Completion:** Z% → W%

---

## Assumptions ▲
[Key assumptions about drop-off points, conversion rates]

## Risks
- If [assumption], consequence: [impact]
- If [pillar] fails, fallback: [alternative]

## Open Questions
1. Do we have [data]? Recommend [research] by [date]
2. Have we validated [assumption]? Recommend [method]

## Next 2 Actions
1. [Specific task] | Owner: [Person] | By: [Date]
2. [Specific task] | Owner: [Person] | By: [Date]
```

---

## Visual Output
This skill always produces:
1. **Capture strategy diagram** (from 5-field form → 2-field + progressive profiling)
2. **Nurture sequence calendar** (Day 0, 1, 3, 7 emails)
3. **Personalization paths diagram** (Quiz → Solo/Team/Enterprise flows)

---

## Output Conventions
- Mark assumptions with ▲
- Mark risks with ⚠
- End with: Risks, Open Questions, Next 2 Actions
- Include confidence level: High / Medium / Low

---

## Cross-References
- [[setup-aha-habit]] — Deep dive on first three moments of activation
- [[pnip-pyramid]] — PNIP layers applied to onboarding (especially Notifications layer)
- [[churn-reduction]] — Onboarding excellence prevents early churn (Strategy 1)
