---
title: Product-Led Growth (PLG) Playbook
tags: [plg, growth, product-led, activation, monetization, reforge]
sources: [Reforge PLG Course]
last_updated: 2026-03-28
aliases: ["product-led growth lets users experience value before buying"]
---

# Product-Led Growth (PLG) Playbook

Product-Led Growth is a business strategy where the product itself is the primary driver of acquisition, activation, and expansion. The product is the marketing, not a tool to support marketing.

> [!tip]
> In PLG, users experience value before buying. The product must sell itself.

---

## PLG vs. Sales-Led Growth (SLG): Assessment Framework

### Decision Matrix: Which Approach for Your Product?

#### PLG Is Better If...

**Use Case Characteristics:**
- **Self-service motion viable:** Problem is clear; solution is intuitive; doesn't require training
- **Low decision friction:** Single decision-maker; no committee approval; user can try alone
- **Low price point:** < $2k/year (reduces buying committee friction)
- **Quick time-to-value:** Users realize value in hours/days, not weeks
- **Intention clarity:** User knows they have the problem and are seeking solution
- **Broad market:** Many potential users can access product independently

**Example:** Figma (Design software)
- Design teams need collaborative design tools
- Designers can create account without approval
- Value immediate (start designing, invite collaborators)
- Pricing transparent ($12-45/month per person)
- Market: Millions of designers globally

#### SLG (Sales-Led) Is Better If...

**Use Case Characteristics:**
- **High decision friction:** Multi-stakeholder (CTO, CFO, CEO, legal)
- **High price point:** > $10k/year (justifies sales cost)
- **Long implementation:** 6+ weeks to realize value
- **Complex integration:** Requires customization, integrations, data migration
- **Regulatory complexity:** Legal, compliance, security reviews required
- **Narrow market:** Specific buyer profile (Enterprise IT, healthcare, etc.)

**Example:** Salesforce (Enterprise CRM)
- Adoption decision made by VP of Sales + CTO + CFO
- Implementation: Weeks of setup, integrations, training
- Pricing: $100k+/year
- Market: Enterprise sales teams, specific industries

---

### Three Fit Criteria for PLG Success

#### Fit 1: Willingness to Pay (Market Test)
**Question:** Will this market pay for software (vs. expecting free)?

**Diagnostic:**
- What do they currently pay for alternatives?
- Do they have a budget line for this category?
- What's the "replacement cost" of manual solution?

**Red flags:**
- "This should be free" sentiment in target market
- No existing software budget
- Problem so new that WTP hasn't formed

**Validation:**
- Freemium conversion rate > 0.5% (low threshold, indicates some WTP)
- Survey: "If this feature set cost $X/month, would you pay?" (>40% saying yes is good)

---

#### Fit 2: Motivation (Can They Use It Alone?)
**Question:** Can users in your target market discover and use your product without sales help?

**Diagnostic:**
| Motivation Level | User Behavior | PLG Fit |
|------------------|--------------|---------|
| **High** | "I have a problem; I'm actively seeking solution" | EXCELLENT (users self-serve) |
| **Medium** | "I know I should solve this; might explore solutions" | GOOD (content marketing helps) |
| **Low** | "I didn't know I had this problem" | POOR (requires education, sales) |

**Examples:**
- **High motivation:** Developer needs faster CI/CD pipeline → Googles solution → finds CircleCI
- **Medium motivation:** Manager wants better team planning tools → Spouse recommends Asana → tries it
- **Low motivation:** HR team using manual spreadsheets → CEO reads about talent management → needs persuasion

**PLG best for: High and Medium motivation**

---

#### Fit 3: Ability (Can They Actually Use It?)
**Question:** Does the product require specific expertise or permissions that limit self-service?

**Diagnostic:**
- **Technical barrier:** Must be able to implement/integrate without IT support?
- **Permission barrier:** Requires admin approval, security review, legal review?
- **Expertise barrier:** Requires specialist knowledge to get value?

| Barrier | Impact on PLG | Examples |
|---------|---------------|----------|
| **Low technical barrier** | GOOD (can self-serve) | Figma, Slack, Notion (signup and use) |
| **High technical barrier** | POOR (needs IT support) | Enterprise data warehouse, API gateway |
| **High permission barrier** | POOR (needs approval) | VPN, security tools, compliance solutions |
| **High expertise barrier** | MEDIUM (content helps) | Advanced analytics, DevOps tools (community helps) |

---

#### Fit 4: Permission (Can They Adopt Without Approval?)
**Question:** Can users adopt the product without getting permission from management?

**Scenarios:**
- **High permission barrier:** Tool for executive decision-making (CFO approval required)
- **Medium permission barrier:** Team adoption (manager approval needed)
- **Low permission barrier:** Individual contribution tool (no approval needed)

**PLG best for: Low-Medium permission barriers**

---

## PLG Activation: Getting New Users to Experience Value

### Three Critical Moments

Activation is about **getting users through three moments in rapid succession:**

#### Moment 1: Setup Moment (Minimize Friction)
**Goal:** Get user to "first run" state in < 5 minutes

**Strategy: Reduce Setup Friction**

**A. Smart Defaults**
- Pre-fill information you know
- Suggest templates matching their use case
- Set reasonable defaults on all settings

**Example:** Slack
```
Slack onboarding:
- Ask workspace name (required)
- Suggest #general channel (pre-created)
- Auto-add admin to channels
- Skip: Role, timezone, preferences (ask later)
→ User in "ready to use" state in 2 minutes
```

**B. Progressive Disclosure**
- Show only what they need right now
- Defer advanced settings until later
- Hide options they don't need yet

**Example:** Figma
```
First time: File → Create (just one option)
After creating: Design panel, properties, menu options appear on-demand
Hidden: Plugins, API, team settings (show when relevant)
```

**C. Guided Setup**
- Linear flow with clear next step
- Highlight critical path (bold, color, prominent)
- Hide side paths (secondary options)

**Tactics:**
- Tooltips explaining each field
- "Skip" button for optional fields
- Progress bar showing setup completion
- Reassurance text ("We just need 2 more things")

**Metrics:**
- % of signups completing setup
- Time to completion
- Drop-off points (where do people quit?)

**Target:** > 70% of signups complete setup; < 3 minute average time

---

#### Moment 2: Aha Moment (First Value Realization)
**Goal:** User experiences the core value within 5-10 minutes of setup

**Definition:** Aha moment = User completes the core action and sees the result

**Examples:**
- **Slack:** Sends first message to channel; sees it appear in real-time
- **Figma:** Creates rectangle; sees it appear in canvas; invites collaborator; sees them join live
- **Notion:** Creates database; adds items; sees them list in multiple views

**Strategy 1: Make Core Action Obvious**
- Primary CTA button prominent (color, size, position)
- Label it clearly ("Create your first design" not "Get started")
- Single action path (not multiple CTAs competing)

**Strategy 2: Personalize the Aha Moment**
- Use their data/name in the aha moment
- Celebrate it ("Nice! Your design: [Filename]")
- Make it feel personal/earned, not pre-baked

**Example:** Notion
```
"You created your first database: [Name]"
vs.
"Create a database to get started"
→ Personalization increases emotional connection
```

**Strategy 3: Show Cascading Value**
- Aha moment unlocks understanding of second value prop
- Invite collaborator → See them show up live (live collaboration value)
- Share link → See someone else access (sharing value)

**Tactics:**
- Celebrate with congratulations message/animation
- Show social proof ("10,000 designers use Figma to...")
- Unlock next feature ("Now try inviting a teammate")
- Offer next action ("Save your work" → "Share with team")

**Metrics:**
- % of signups reaching aha moment (core action)
- Time to aha moment
- Aha moment → Next action conversion

**Target:** > 60% of new signups experience aha moment within day 1

---

#### Moment 3: Habit Moment (Independent Return)
**Goal:** User returns on their own (without email/push) to use product again

**Definition:** Habit = User sees value + Finds reason to come back

**Strategy 1: Enable Repetition**
- Core action must be repeatable and valuable
- Each repetition creates more value (data, history, collaborations)

**Example:** Slack
```
Day 1: User sends 1st message
Day 2: User returns to continue conversation
Day 5: User returns because team relies on Slack for communication
→ Habit formed through repetition and dependency
```

**Strategy 2: Streaks & Progress**
- Visualize streaks ("7 days in a row")
- Show progress bars ("30% workspace activated")
- Competitive leaderboards ("You're in top 10 contributors")

**Tactics:**
- "X days active" badge/counter
- Progress toward milestones
- Leaderboards (social competition)
- "Back your streak" reminders

**Strategy 3: Strategic Notifications**
- Trigger: Something happens that requires user action
- Destination: Link directly to next action
- Hook: Copy creates curiosity or urgency

**Example:** Slack
```
Trigger: Someone mentioned you
Destination: Thread where you were mentioned
Hook: "Sarah asked you a question in #product"
→ User returns to respond
```

**vs. Bad notification:**
```
Trigger: New feature released
Hook: "Check out our new feature!"
Destination: General product page
→ User ignores; doesn't drive return
```

**Metrics:**
- Return rate (% of new users active day 2, day 7, day 30)
- Frequency of return (days between sessions)
- Consistency (Do they return regularly or sporadically?)

**Target:** > 40% of new users return day 2; > 25% active day 7

---

### Activation Fits: User Segmentation by Readiness

**Challenge:** Not all users are the same. Some need help; others don't.

**Framework: Four Activation Fits**

#### Fit 1: Audience Fit ("Is this for me?")
**Question:** Does user see themselves reflected in product?

**Signals they have fit:**
- Vocabulary/terminology matches their language
- User type/persona visibly represented
- Social proof shows people like them

**Tactics:**
- Use domain language (not generic product language)
- Show user types/personas in copy ("For designers", "For product teams")
- Feature customer logos and testimonials from similar companies
- Create persona-specific onboarding flows

**Example — Poor audience fit:**
```
Generic: "Collaborate with your team"
Better: "Design with your team in real-time" (for designers)
```

---

#### Fit 2: Promise Fit ("What's in it for me?")
**Question:** Does user understand the specific benefit for their problem?

**Signals they have fit:**
- Can articulate how product solves their specific problem
- Clear differentiation from alternatives
- Specific, not generic, benefit

**Tactics:**
- Lead with specific outcomes, not features
- Restate value prop during onboarding ("This will help you...")
- Show before/after comparison relative to old way
- Define what success looks like ("2x faster design iteration")

**Example — Poor promise fit:**
```
Generic: "Collaborate seamlessly"
Better: "Go from feedback email loops to 24-hour design reviews" (specific outcome)
```

---

#### Fit 3: Intent Fit ("Why now?")
**Question:** Is user actively trying to solve this problem right now?

**Signals they have fit:**
- User just experienced the pain point
- User arrived via search (high intent)
- User mentioned problem in signup survey

**Tactics:**
- Detect intent signals (search keyword, signup reason)
- Acknowledge their problem immediately ("I see you're building an app...")
- Show how your product solves it directly
- Reduce time from problem → solution

**Painkiller vs. Candy positioning:**
```
Candy: "Nice to have" → Low urgency
Painkiller: "Must have" → High urgency

"Design better with live collaboration" = Candy
"Stop losing feedback in email chains" = Painkiller
```

---

#### Fit 4: Knowledge Fit ("How do I use it?")
**Question:** Can user intuitively use the product without training?

**Signals they have fit:**
- Navigation is intuitive/discoverable
- Common actions are obvious
- Stuck users can find help

**Tactics:**
- Simplify UI (hide 80% of features for new users)
- Inline help (tooltips, micro-copy, examples)
- Leverage existing mental models (if they know Figma, similar in competitor)
- Quick start guides (video, article, tutorial)

**Example — Poor knowledge fit:**
```
Complex UI with 47 menu items
vs.
Simple UI with primary action prominent + "Learn more" link for advanced options
```

---

### Segmentation: Different Users Need Different Onboarding Paths

**Not one onboarding fits all. Segment and personalize.**

**Segmentation Approaches:**

#### Approach 1: Singular (One Perfect Fit)
- Design onboarding for prototypical user
- Assumes most users fit this profile

**Pros:** Simple to execute
**Cons:** Doesn't account for variation

#### Approach 2: Hard Lines (Several Distinct Segments)
- Ask user type during signup ("Designer", "Manager", "Executive")
- Show different onboarding flow per type

**Examples:**
- Slack: "I'll be joining..." (Individual contributor vs. Admin) → Different setup flows
- Figma: "I'm a designer" vs. "I'm a PM" → Different CTAs

**Pros:** Personalization increases conversion
**Cons:** Multiple flows to maintain

#### Approach 3: Gradient (Continuum of Needs)
- Instead of buckets, map users on spectrum (Motivated ↔ Skeptical)
- Dynamically adjust help/content based on behavior

**Example:**
- Quick clicker (already understands) → Minimal explanations
- Careful reader (wants to understand) → Detailed explanations + help links
- Confused (stuck) → Proactive help, tutorial suggestions

**Pros:** Truly personalized
**Cons:** Requires sophisticated detection and dynamic content

---

## PLG Acquisition: How to Get Users

### Three Acquisition Flows

#### Flow 1: Existing Team Expansion
**Scenario:** One person invites colleagues to use product

**Example:** Developer finds CircleCI, invites teammates to CI/CD setup

**Mechanics:**
- Core user creates account
- Invites colleagues (via email, link sharing, team setup)
- Colleagues accept and join

**Key metric:** Invitations per user, Acceptance rate

**Optimizations:**
- Make inviting frictionless (one-click link, email template)
- Show value of multi-user features ("Add teammates for real-time collaboration")
- Celebrate when teammate joins ("Jane just joined!")

---

#### Flow 2: New Team Acquisition
**Scenario:** Entire team discovers and adopts product together

**Example:** New designer joins company, sets up Figma team with current designers

**Mechanics:**
- User realizes they need solution for their team
- Creates team/workspace in product
- Invites all relevant team members at once

**Key metric:** New teams created, Team size, Activation rate

**Optimizations:**
- Team setup wizard (simple bulk invite)
- Pre-defined team roles (Designer, Manager, Viewer)
- Suggest default structure ("Add your 4 designers + PM")

---

#### Flow 3: Buyer Acquisition
**Scenario:** User with purchase authority converts from free to paid

**Example:** Design lead sees Figma value, initiates company purchase

**Mechanics:**
- Free tier usage reaches a limit
- User realizes upgrade needed for team
- User purchases (or asks procurement to purchase)
- Full team migrates to paid

**Key metric:** Free users reaching limit, Upgrade rate, Purchase rate

**Optimizations:**
- Clear upgrade moment (hit file limit, add 6th editor)
- Transparent pricing and ROI ("You'll save $3k/year vs. Adobe")
- Self-service purchase option (no sales call required)
- Streamlined approval process (purchase order templates)

---

### Channel Attribution in PLG

**Challenge:** How do you track where users come from if product is the primary acquisition vehicle?

**Attribution Challenges:**
- User discovers via Google search → Tries free → Invites teammates → Buys
- Which channel gets credit? Search? Word-of-mouth? Product?

**Multi-Touch Attribution Approach:**
```
Touchpoint 1: Google search (organic)
Touchpoint 2: Product trial
Touchpoint 3: Word-of-mouth (friend recommendation)
Touchpoint 4: Purchase

Attribution models:
- Last-touch: Credit word-of-mouth (100%)
- Linear: Credit each equally (25% each)
- Time-decay: Recent touches weighted higher
- Custom: Your defined rules
```

**Metrics to track by channel:**

| Channel | Key Metrics |
|---------|------------|
| **Organic Search (Google)** | Keyword ranking, Organic traffic, Landing page CTR, Trial signup from organic |
| **Viral/Word-of-Mouth** | Invitation acceptance rate, % signups from referral code, Viral coefficient |
| **Content (Blog, SEO)** | Blog traffic, Content-to-trial conversion, Long-tail keyword ranking |
| **Community (Forums, Reddit, Slack)** | Community mentions, Upvote/share count, Community member signups |
| **Paid Ads** | ROAS, CAC by channel, Payback period |

---

### User Segmentation for Acquisition

**Different user segments need different acquisition strategies**

#### Segment 1: Free Forever Users
**Definition:** Users who never intend to pay; derive value from free tier indefinitely

**Characteristics:**
- Individual contributors, limited use cases
- No team scaling
- Limit-averse (don't want to pay; want unlimited free)
- High churn risk (will switch for better free tier)

**Strategy:**
- Keep free tier attractive but limited (file count, feature access)
- Don't make them feel like free-tier second-class users
- Create community (forums, UGC) for engagement
- Monetize via: Ads, freemium small premium features, premium content

**Example:** Figma free users
- 3 design files limit (prevents heavy usage)
- Can still do meaningful design work
- No features locked (only volume)
- Some free users stay on free tier forever; that's okay

---

#### Segment 2: Monetizable Users
**Definition:** Users with potential to become paid customers; will upgrade if friction removed

**Characteristics:**
- Teams, growing companies
- Hit limits or want premium features
- Have budget to spend
- Willing to pay if ROI clear

**Strategy:**
- Remove friction from upgrade (self-service purchase, no sales call)
- Clear upgrade path ("Add 3 more editors for $9/month")
- ROI calculator ("Save 10 hours/week = $2k value vs. $5/month cost")
- Expansion revenue (upsell related features)

**Example:** Slack users
- Free tier: Single workspace, 90-day message history
- Monetizable: Team scale, need unlimited history → Pro plan
- Expansion: Team plans, then Enterprise → Custom
- Path: Free → Pro ($8/user/month) → Business+ ($12.50/user/month) → Enterprise

---

#### Segment 3: ICP (Ideal Customer Profile)
**Definition:** Users matching your exact target; highest conversion and LTV

**Characteristics:**
- Exactly match buyer persona
- Have the problem your product solves
- Have budget
- High willingness to pay
- Long-term customer

**Strategy:**
- Tailor acquisition to attract ICPs early
- VIP onboarding (dedicated support)
- Premium pricing (they can afford it)
- Expansion revenue focus (growth customer LTV)

**Example:** Figma ICP
- Design teams at mid-market or enterprise companies
- 5+ designers, 1 product manager, 1 design leader
- Budget: $5-20k/year for design tools
- Motivation: Reduce tool sprawl, improve collaboration
- LTV: $50k+ over lifetime

---

## PLG Monetization: Converting Free to Paid

### Three Conversion Models

#### Model 1: Freemium (Free Tier + Paid Upgrades)

**Mechanics:**
- Free tier: Core functionality, limited volume
- Paid tier: Unlimited or expanded features
- User hits limit → Sees upgrade prompt → Converts

**Limit types:**
- **Hard limit:** Can't do action until paid (Slack: Messages disappear after 90 days)
- **Soft limit:** Nag screen or reduced experience (Figma: "Upgrade to add more files")
- **Usage limit:** Quota on specific actions (Dropbox: 2GB free, then upgrade)

**Freemium pricing:**
```
Free: Core value (but limited)
Paid: $X/month for unlimited + premium features
```

**Key metrics:**
- Free tier adoption (% of all signups)
- Free tier retention (% still active month 2)
- Upgrade rate (% of free users converting)
- ARPU (average revenue per user; free users = $0)
- Payback period (when does CLV exceed cost of free users?)

**Conditions for freemium success:**
1. Free tier must deliver real value (users feel product is genuinely useful)
2. Upgrade moment must be natural (user hits limit, desires premium features)
3. Upgrade not required for core use case (can solve main problem on free)
4. Pricing accessible (upgrade feels worth it at that point)

**Examples:**
- **Slack:** Free (1:1 messages, no history) → Pro ($8/user/month)
- **Figma:** Free (3 design files) → Professional ($12/month)
- **Notion:** Free (basic database) → Plus ($10/month for more blocks)

---

#### Model 2: Free Trial + Paywall

**Mechanics:**
- User tries full product for limited time (14, 30 days)
- During trial: Experience full value
- Day N: Trial expires → Choose to subscribe or lose access
- Self-service payment (no sales call)

**Key metrics:**
- Trial signup rate (% of visitors starting trial)
- Trial completion rate (% starting who reach day 30)
- Trial-to-paid conversion (% of trial users upgrading)
- Payback period
- Trial CAC (cost to acquire trial user)

**Trial-to-paid conversion formula:**
```
Trial signups × Trial-to-paid rate = New paid customers
If: 1,000 trial signups × 15% = 150 paid customers
Revenue: 150 × $99/month = $14,850
```

**Conditions for trial success:**
1. Trial duration sufficient to show value (14 days minimum; 30 days if complex)
2. Data preserved after trial (user doesn't lose work)
3. Payment frictionless (1-click, auto-renewal clear)
4. Upgrade messaging clear and non-aggressive

**Examples:**
- **Notion:** 30-day free trial of Plus plan
- **Adobe Creative Cloud:** 7-day free trial of full suite
- **Calendly:** 14-day free trial of Pro plan

---

#### Model 3: Free Forever + Sales Outreach (Reverse Trial)

**Mechanics:**
- User stays on free tier indefinitely
- Product usage signals trigger outreach
- Sales rep contacts high-value free users
- Rep explains upgrade path and value

**Key metrics:**
- Free user activation (% reaching core action)
- Sales outreach response rate (% responding to sales message)
- Sales conversion (% of outreach leading to purchase)
- CAC from outreach
- Deal size (ACV from free tier upgrade)

**Reverse trial advantages:**
- Lower friction (no time limit pressure)
- High intent (user already experienced value)
- Better economics (CAC can be higher; CLV already established)

**Conditions for reverse trial success:**
1. Clear signals of high-value users (usage patterns, invitations sent)
2. Sales team trained on product (can articulate upgrade value)
3. Enterprise/higher-tier offering (justifies sales effort)
4. Target ICPs reachable (not too early-stage/broke companies)

**Examples:**
- **Figma:** Free user creates designs, invites team → Sales reaches out about Team plan
- **Notion:** Power user with 1000+ pages → Sales contacts about Business plan
- **Slack:** Free tier team growing → Sales suggests Pro/Enterprise plans

---

### Conversion Tactics & Value Metrics

#### Tactic 1: Free Tier Design

**Question:** How much should you give away free?

**Framework: The 80/20 Rule**
```
Give away 80% of value in free tier
Keep 20% as premium:
- Scale/collaboration features (teams, seats)
- Advanced capabilities (custom domains, workflows, integrations)
- Support/SLA
- Analytics/admin features
```

**Example — Figma:**
```
Free (80%):
- Create and edit designs ✓
- Comment and collaborate (1 team) ✓
- Export designs ✓
- Use components ✓

Premium (20%):
- Unlimited files (currently 3)
- Team files/administration
- Advanced permissions
- Priority support
```

**Why 80/20?**
- Free tier valuable → User adoption high
- Premium tier necessary → Willingness to pay for upgrade
- Creates natural upgrade motivation (not arbitrary lock-out)

---

#### Tactic 2: Upgrade Triggers

**How to prompt upgrade at right moment**

**Best triggers:**
- **Hit limit moment:** "You've hit your 3-file limit. Upgrade to create more."
- **Feature lock:** "Invite more than 1 person to view? Upgrade to Team plan."
- **Savings moment:** "Add your team of 5 for $9/month. Save 10 hours/week."
- **Social proof:** "500+ team leads are using Figma Teams. Join them."

**Worst triggers:**
- **Time-based nag:** "It's been 30 days. Consider upgrading." (User may not be ready)
- **Aggressive nag:** Constant popups (annoying, reduces trust)
- **Irrelevant feature:** "Upgrade to unlock integrations!" (If user doesn't use integrations)

---

#### Tactic 3: Value Metrics for Pricing

**What do you charge for?** Align pricing with value metric.

| Product | Value Metric | Reasoning |
|---------|--------------|-----------|
| **Slack** | Users (seats) | More people = more communication = more value |
| **Figma** | Files or Editors | More design work = more value |
| **Notion** | Blocks or Database items | More content = more value |
| **Dropbox** | Storage | More storage = more value |
| **GitHub** | Private repos or CI/CD minutes | More automation = more value |

**How to choose:**
1. **Correlates with value:** Metric should reflect how much customer benefits
2. **Easy to measure:** No ambiguity in how much user is using
3. **Aligns incentives:** User willing to pay more for more
4. **Hard to game:** User can't artificially reduce metric to avoid payment

---

### Overcoming Escalation Blockers

**Challenge:** Free tier users hit limits; don't always upgrade. Why?

**Common blockers:**

| Blocker | Solution |
|---------|----------|
| **Price shock** | Publish pricing early; show total cost; monthly + annual options |
| **No clear value** | Show ROI ("Save 5 hours/week = $2,500 value vs. $99 cost") |
| **Approval friction** | Self-service purchase; purchase order templates; no approval needed for <$500 |
| **Alternative exists** | Show unique value vs. alternatives; feature comparison |
| **Not urgent** | Remind about blocked action; show social proof of other teams paying |
| **Data lock-in fear** | Transparent export; no vendor lock-in; ease of switching |

**Escalation messaging:**

**Bad escalation messaging:**
```
"Upgrade now to unlock Team plan!"
(What's in it for me? What does it cost? Why should I care?)
```

**Good escalation messaging:**
```
"Collaborate with your 4-person team on real-time designs
Team plan: $9/user/month ($36 total for your team)
Save 10 hours/week in feedback loops
Start free trial (no credit card)"
```

---

## PLG Content Strategies

### Three Content-Driven Acquisition Loops

#### Loop 1: User-Generated Content + Content Discovery (UGC-CD)
**Mechanism:** Users create content → Indexed by search → New users discover → Signup

**Example:** Stack Overflow
- User asks technical question
- Expert answers
- Google indexes answer
- New developer searches; finds answer
- Visits Stack Overflow; explores community
- Joins and starts answering questions

**Implementation:**
- Enable users to create public content (Q&A, posts, portfolios)
- Tag/categorize for discoverability
- Ensure Google can crawl (public URLs, sitemap)
- Internal linking (related content)

**Metrics:**
- Content volume (pieces created per month)
- Organic search traffic
- Search-to-signup conversion rate
- Long-tail revenue (cumulative small traffic sources)

---

#### Loop 2: Company-Generated Content + Content Discovery (CG-CD)
**Mechanism:** Company publishes content → Ranks in search → Attracts leads → Signup

**Example:** HubSpot blog
- HubSpot publishes articles on inbound marketing
- Articles rank for "inbound marketing", "email marketing", etc.
- Searchers land on blog
- Impressed by content; click offer for more resources
- Email signup; eventually convert to trial

**Implementation:**
- Publish evergreen content (timeless, high search volume keywords)
- Optimize for SEO (title, meta, internal links, backlinks)
- Offer gated resource (whitepaper, template, tool) to capture email
- Email nurture sequence → free trial

**Metrics:**
- Keyword rankings
- Blog traffic
- CTR to signup/offer
- Content-to-trial conversion rate
- CAC from content

---

#### Loop 3: Product Accessibility + Content Discovery (PA-CD)
**Mechanism:** Product itself is content → Shared/discovered → New users signup

**Example:** Figma public design files
- Designer creates design file
- Shares link publicly
- Link discovered (Reddit, Twitter, etc.)
- Non-designer views; impressed with design quality
- Wants to learn Figma
- Signup to create their own

**Implementation:**
- Shareable public links (no login required to view)
- Embeddable (iframe-able for blogs, portfolios)
- Social sharing (preview images, descriptions)
- Community gallery showcasing best work

**Metrics:**
- Public shared files
- Views per file
- Social shares
- View-to-signup conversion
- Profile views

---

### PLG Content Best Practices

**Content types that drive acquisition:**

1. **Templates & Resources**
   - Spreadsheet templates, design templates, workflows
   - Often ranked highly in Google
   - Drive signups when used
   - Example: Figma design system templates; Notion database templates

2. **Educational Content (Tutorials, Guides)**
   - Show how to do something with your product
   - Rank for educational keywords ("How to X")
   - Drive product discovery and interest
   - Example: Figma design tutorials; Slack productivity guides

3. **Community Content (Forums, UGC)**
   - User-generated Q&A, tips, showcases
   - Build community moat (hard to replicate)
   - Drive peer-to-peer recommendations
   - Example: Slack Community, Figma Community

4. **Case Studies & Results**
   - Show real results from real customers
   - Build credibility and social proof
   - Target ICPs (case studies featuring them)
   - Example: "How Company X shipped products 40% faster with Figma"

---

## PLG Payback Periods & Growth Timelines

### Healthy Payback Period Targets

| Go-to-Market Model | Payback Period Target |
|-----------------|-------------------|
| **Product-Led (Free → Paid)** | < 8 months |
| **Product-Led Sales Hybrid** | < 12 months |
| **Sales-Led** | < 24 months |

**Why payback period matters:**
- Determines how quickly you can reinvest revenue into growth
- Short payback = Faster growth, compound effect
- Long payback = Cash flow challenges, slower scaling

**Formula:**
```
Payback Period (months) = CAC / (Monthly ARPU × Gross Margin)

Example:
CAC = $50 (low for PLG)
Monthly ARPU = $25
Gross Margin = 80%
Payback = $50 / ($25 × 0.80) = 2.5 months (excellent)

vs.
CAC = $500 (higher for sales-assisted)
Monthly ARPU = $50
Gross Margin = 80%
Payback = $500 / ($50 × 0.80) = 12.5 months (acceptable for sales-led)
```

---

## Key Takeaways

1. **PLG requires product-market fit first:** Tighten onboarding, retention, and value before investing in growth
2. **Three fits to validate:** Model-Market, Model-Product, Model-Channel, Pricing Strategy
3. **Activation = Three moments:** Setup (friction) → Aha (value) → Habit (return)
4. **Personalize onboarding:** Different users need different paths
5. **Multiple acquisition flows:** Viral, new teams, buyers all matter
6. **Monetization follows retention:** Don't optimize pricing until retention is strong
7. **Content drives long-tail acquisition:** Templates, guides, community all valuable

---

## Cross-References
- [[growth-models]] — Quantifying PLG acquisition metrics
- [[acquisition-loops]] — Viral and organic loops specific to PLG
- [[monetization-strategy]] — Pricing models for PLG products
- [[activation-framework]] — Deep dive on activation moments
- [[engagement-strategies]] — Keeping users active and engaged

## Related
→ [[knowledge/graph/product-craft/_moc-product-craft|Product Craft]]
