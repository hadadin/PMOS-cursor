---
name: retention-pnip-pyramid
description: |
  PNIP re-engagement ladder (Product, Notifications, Incentives, People). Four layers of escalating force to activate and retain users.
  TRIGGERS: When designing activation flows, building re-engagement campaigns, choosing between gentle vs. forceful retention tactics, or building multi-channel engagement systems.
topic: retention
subtopic: activation
output: PNIP strategy with product foundation, notification plan, incentive structure, and people/support approach
kb-source: PM-Knowledge-Base/07-Retention-Engagement/activation-framework.md
---

# PNIP Pyramid: Four Layers of User Activation

> **One-liner**: A four-layer escalating framework (Product → Notifications → Incentives → People) that progressively increases force and personalization to activate users, from foundational product design to hands-on support.

---
## When to Use
- Designing activation flow with multiple touchpoints
- Choosing between gentle (product-first) vs. aggressive (incentive-first) tactics
- Building multi-channel re-engagement campaign
- Deciding when to escalate from automation to people-based outreach
- Optimizing cost-to-activate across channels

---
## Required Inputs
- **Product value prop:** What creates activation (core action)?
- **User segments:** Who are we activating? (new, returning, at-risk)
- **Channels available:** Email, push, in-app, SMS, support, sales
- **Budget constraints:** How much can we spend per user?
- **Activation metrics:** Current completion rates at each layer
- **Urgency:** How fast do we need to activate?

---
## The Framework

```
                People (Highest force/personalization)
           ▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲
          (Sales, Support, Community)

       Incentives (Rewards for action)
       ▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲
      (Credits, offers, status)

   Notifications (Reminders + links)
  ▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲
 (Email, push, in-app)

Product (Foundational - zero force)
▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲
(Clear UI, smart defaults, aha moment)
```

---

## Layer 1: Product (Foundation)

**Definition:** Product design enables action. No manipulation or external force.

**Goal:** Make activation obvious and easy through product design alone

**Cost:** Low (design + engineering)
**Power:** High (if product is intuitive)
**Forcefulness:** Zero

#### Tactics

**1. Clear Value Prop**
- Headline tells user what product does
- Subheading explains benefit
- CTA is specific: "Create your first [item]" not "Get started"

**2. Smart Defaults**
- Pre-fill what you know (email, timezone, language)
- Reduce signup fields to 2-3 max
- Progressive profiling (collect more data later)

**3. Obvious Core Action**
- Single primary button dominates screen
- Secondary actions are subtle
- No competing CTAs

**4. Aha Moment Clarity**
- User does core action
- Immediately sees personal result (their name, their data)
- Celebration: "Great! You created [Name]. Now try [next step]."

**5. Progressive Disclosure**
- Day 0: Core action + 1-2 supporting elements
- Week 1: When ready, introduce related features
- Month 1: Advanced features available but not required

#### Measurement

| Metric | Definition | Target |
|--------|-----------|--------|
| **Setup completion** | % of signups finishing onboarding | > 70% |
| **Time-to-core-action** | Minutes from signup to first action | < 10 min |
| **Aha rate** | % completing core action | > 60% by day 1 |
| **Product-only activation** | % reaching aha via product alone (no notifications) | > 40% |

#### Success Indicator
**If product layer is strong:** > 40% of new users reach aha without any external messaging

**If product layer is weak:** < 20% reach aha; notifications will struggle to fix (bad product can't be saved by notifications)

---

## Layer 2: Notifications (Light Push)

**Definition:** Remind user of action via external trigger (email, push, in-app)

**Goal:** Guide users who are stuck or didn't return naturally

**Cost:** Medium (engineering + ops)
**Power:** Medium (easy to ignore)
**Forcefulness:** Light push

#### When to Use Notifications

**Good fit:**
- User signed up but hasn't attempted core action (unaware)
- User attempted once but didn't return (forgot, not sticky)
- User is at risk (no activity in 7+ days)

**Bad fit:**
- User already active (don't interrupt power users)
- Product is broken/unclear (notification won't fix)
- User explicitly opted out

#### Notification Anatomy

```
[Trigger] → [Message] → [Action] → [Destination]
   ↓            ↓            ↓           ↓
What happened? Hook user?   CTA?      Where to?
```

**Example: Slack**
```
Trigger: User signed up but never posted message
Message: "Sarah, your team is waiting for your first message"
Action: Click notification
Destination: Draft message ready to send to #general
```

#### Notification Types

**1. Behavioral Triggers** (based on user action)
```
Trigger: User uploaded file but didn't share
Message: "You uploaded [FileName]. Share with team?"
Destination: Share dialog for that file
```

**2. Time-based Triggers** (at optimal time)
```
Trigger: Day 1 post-signup (morning of day 2)
Message: "[User name], here's how to get started in 5 minutes"
Destination: Onboarding guide
```

**3. Inactivity Triggers** (detect dormancy)
```
Trigger: No activity in 7 days
Message: "We miss you! Here's what you missed"
Destination: Activity feed + prompt to return
```

#### Notification Channel Strategy

| Channel | Reach | Speed | Engagement | Cost | Best For |
|---------|-------|-------|-----------|------|----------|
| **In-app** | High if logged in | Instant | High (in-context) | Low | Active users, timely |
| **Push** | High (mobile app) | Instant | Medium (easy to ignore) | Low | Mobile-first products |
| **Email** | High | Delayed (async) | Medium (20-40% open) | Low | Async reminders, digests |
| **SMS** | High | Instant | Very high (90% open) | High | Urgent, time-sensitive |

#### Implementation Best Practices

**1. Smart Batching**
- Don't send 1 notification per event
- Batch into daily/weekly digest
- Reduce notification fatigue

**2. User Control**
- Opt-in for different notification types
- Allow frequency adjustment
- Quiet hours (no 10pm-8am notifications)
- Easy unsubscribe

**3. Message Quality**
- Personalized (use user's data, not generic)
- Specific action (not vague)
- Direct link (not forcing re-navigation)
- Hook (why should they care?)

**4. Progressive Escalation**
- Attempt 1: Gentle in-app nudge
- Attempt 2: Email reminder (if still inactive)
- Attempt 3: SMS or people outreach (if high-value user)

#### Notification Sequence Example

**For newly signed up but inactive user:**

```
Day 1 (Post-signup):
In-app: "Here's your first task: [Core action]" [Show me how]

Day 2 (Still inactive):
Email: "[Name], your team is waiting for [benefit from core action]"

Day 5 (Still inactive):
Email: "Quick 5-minute guide to getting started"
If user is high-value: SMS or Slack message

Day 7 (Still inactive):
Email: "Last chance: [special offer or last attempt]"
```

#### Measurement

| Metric | Definition | Target |
|--------|-----------|--------|
| **Open rate** | % of notifications opened | > 20% (email), > 60% (push) |
| **Click-through rate** | % of opens that click through | > 30% |
| **Action completion** | % completing desired action after notification | > 15% |
| **Opt-out rate** | % unsubscribing | < 5% |
| **Engagement lift** | % of notified users who return vs. control | +10-20% |

---

## Layer 3: Incentives (Moderate Push)

**Definition:** Reward user for action with monetary or status-based incentive

**Goal:** For hard-to-activate users, provide external motivation

**Cost:** High (real money or value)
**Power:** Medium (attracts wrong users)
**Forcefulness:** Moderate push

**Caution:** Incentives can attract users motivated by reward, not product. They may not retain.

#### Types of Incentives

**1. Monetary Incentives**
- Sign-up bonus ($5 credit)
- Referral reward ($10 for inviting friend)
- Feature unlock ($1 discount for trying feature)

**Example:**
```
"Invite 3 teammates and get $25 credit"
- Pro: Clear, quantifiable
- Con: Attracts deal-seekers, not product lovers
```

**2. Status Incentives**
- Badges ("Early adopter" badge for first 100 users)
- Streaks ("4-day streak! Keep it going")
- Leaderboards ("You're #3 this week")
- Titles ("Power user" badge on profile)

**Example:**
```
"Complete onboarding and unlock the 'Getting Started' badge"
- Pro: Free; appeals to psychological drive for status
- Con: Can feel cheap if not tied to real achievement
```

**3. Access Incentives**
- Beta access ("Be first to try new features")
- Early pricing ("Lock in founding rate before price goes up")
- VIP support ("Invite-only: Priority support")

**Example:**
```
"Activate by Friday and get lifetime 20% discount"
- Pro: Creates urgency; appeals to early adopters
- Con: Artificial scarcity can feel manipulative
```

#### When to Use Each Layer

| Segment | Situation | Incentive Type |
|---------|-----------|-----------------|
| **New, engaged** | Product is compelling; just needs nudge | Status (free badge) |
| **New, stalled** | Product unclear; needs external motivation | Monetary (trial credit) |
| **High-value** | Acquired through paid channel; need ROI | Monetary (discount) |
| **Returner** | Inactive but high-LTV; worth re-acquiring | Monetary (personalized offer) |

#### Incentive Strategy

**1. Test Incrementally**
- Start with status incentives (free, easy)
- If not working, add monetary incentives (escalate)
- If still not working, problem is product, not incentive

**2. Measure ROI**
- Cost per activated user (incentive cost / # activated)
- LTV of incentivized users (do they stay?)
- Blended ROI (incentive cost vs. lifetime value)

**3. Avoid Dark Patterns**
- ❌ Hidden terms (incentive expires after 1 day)
- ❌ Misleading value (looks bigger than it is)
- ❌ Forcing purchase (can't use incentive without spending)

#### Measurement

| Metric | Definition | Target |
|--------|-----------|--------|
| **Redemption rate** | % of users claiming incentive | > 40% |
| **Incentive conversion** | % of redeemers who take action | > 25% |
| **Cost per activation** | Incentive cost / # activated | < $[budget] |
| **LTV of incentivized users** | Do they retain/spend as much as organic? | > 70% of organic LTV |

---

## Layer 4: People (Maximum Force/Personalization)

**Definition:** Personal outreach from sales, support, or community team

**Goal:** For highest-value users, invest human capital

**Cost:** Very high (labor-intensive)
**Power:** Very high (personal connection)
**Forcefulness:** High force, maximum personalization

#### When to Use People Layer

**Best fit:**
- Enterprise users (high contract value; justify high CAC)
- Stuck power users (worth saving; they can be advocates)
- At-risk high-value users (churn risk high; worth retention effort)

**Not fit:**
- Free tier users (ROI doesn't justify)
- Clearly disinterested (respect their time)
- Product problem (fixing product is better investment)

#### Tactics

**1. Customer Success Check-in**
- Dedicated onboarding specialist for new enterprise users
- Weekly check-in: "How's setup going? Any blockers?"
- Guided tour: Walk through key features
- Result: High onboarding completion, faster time-to-value

**Example:** Slack enterprise onboarding
```
Day 0: Welcome call (30 min) with customer success rep
- Review workspace setup
- Identify key teams to activate
- Answer questions

Week 1: Training session (1 hour) for team leads
- Show best practices
- Answer team-specific questions

Day 30: Adoption review (30 min)
- Check DAU, feature usage
- Recommend next steps based on usage
```

**2. Community Engagement**
- Power user forum (exclusive community)
- User champions program (recognize advocates)
- Community manager greeting (personal welcome)

**Example:** GitHub power users
```
"Welcome to GitHub! I'm [community manager].
I noticed you're interested in [topic].
Check out this [relevant resource]. Let me know if you have questions."
```

**3. Sales/Growth Outreach**
- Personalized email: "Hi [name], I saw you [action].
  Here's [relevant insight/offer]"
- Phone call for at-risk users: "I want to make sure [product] is working for you"
- VIP onboarding: Assign dedicated rep

#### Cost Calculation

**Example: Enterprise activation cost**
```
1 customer success rep (cost: $100K/yr)
Can handle 20 enterprise customers
Cost per customer: $100K / 20 = $5K per year

If average enterprise contract is $50K/yr:
People layer cost: 10% of contract value

ROI: If people layer accelerates onboarding and prevents 20% churn,
net savings = $50K × 20% saved = $10K per customer (pays for itself)
```

#### Escalation Path

**Automatic escalation rules:**
```
If user is:
- New + high-value (> $1K CAC) → Assign CS rep
- Existing + at-risk (no activity 7+ days) + LTV > $5K → CS outreach
- Free tier + highly engaged → Offer sales call (upsell)

If user is:
- New + low-value → Automation only
- Explicitly opted out → Never escalate
```

#### Measurement

| Metric | Definition | Target |
|--------|-----------|--------|
| **Engagement rate** | % of personal outreach resulting in response | > 30% |
| **Conversion rate** | % of responses that complete action | > 40% |
| **Churn prevention** | % of at-risk users saved via intervention | > 20% |
| **ROI** | LTV saved / cost of people layer | > 2x |

---

## PNIP Strategy by User Segment

### New Free User
```
Layer 1 (Product): Strong onboarding, clear aha moment
Layer 2 (Notifications): Day 1 in-app nudge, Day 7 email
Layer 3 (Incentives): No incentive (free tier)
Layer 4 (People): None (would cost more than lifetime value)

Expected activation: 60% via layers 1-2
```

### New Paid User (SMB)
```
Layer 1 (Product): Same as free
Layer 2 (Notifications): Day 1 email, Day 3 email, Day 7 SMS
Layer 3 (Incentives): Free month if activate within 7 days
Layer 4 (People): If SMB (< $10K contract), automation only

Expected activation: 75-80% via layers 1-3
```

### New Enterprise User
```
Layer 1 (Product): Simplified onboarding, feature flags for admin
Layer 2 (Notifications): Assigned CS rep sends day-0 welcome
Layer 3 (Incentives): If needed, offer integration support
Layer 4 (People): Dedicated CS rep, weekly check-in, training

Expected activation: 90%+ via all layers
Cost per activation: ~$5K (justified by $50K+ contract)
```

### At-Risk Existing User (High-Value)
```
Layer 1 (Product): Review if product changes caused churn
Layer 2 (Notifications): Personalized: "We noticed you haven't used [feature]"
Layer 3 (Incentives): Offer: "Free upgrade for 3 months if you return"
Layer 4 (People): CS rep calls: "We'd love to help get you unstuck"

Expected reactivation: 20-30% via layers 2-4
Cost of retention: < cost of new acquisition
```

---

## Output Template

```markdown
# PNIP Strategy: [Product/Use Case]

## Layer 1: Product Foundation
**Current state:** [Setup completion X%, time-to-aha Y min]

**Improvements:**
- Clear value prop: [Headline + subheading]
- Smart defaults: [What to auto-fill]
- Core action: [Specific CTA]
- Aha moment: [What user should see/feel]
- Progressive disclosure: [Timeline for features]

**Expected activation:** X% reach aha via product alone

---

## Layer 2: Notifications
**Target segments:** [Which users to notify]

**Notification sequence:**
Day 0: [Trigger] → [Message] → [CTA] via [Channel]
Day 1: [Trigger] → [Message] → [CTA] via [Channel]
Day 7: [Trigger] → [Message] → [CTA] via [Channel]

**Channels:** [Email, push, in-app, SMS]
**Frequency cap:** [Max X notifications per user per week]
**Opt-out:** [How users can unsubscribe]

**Expected conversion:** X% of notified users take action

---

## Layer 3: Incentives
**Incentive type:** [Monetary, status, access]
**Incentive offer:** [Specific offer]
**Cost per user:** $X
**Expected ROI:** [Cost / expected LTV of incentivized user]

**Segmentation:** [Which users get incentive]
- [Segment 1]: [Offer]
- [Segment 2]: [Offer]

**Expected conversion:** X% of incentivized users take action

---

## Layer 4: People
**High-value segments:** [Who qualifies for people layer]
- [Segment 1 + LTV]: Assign CS rep
- [Segment 2 + LTV]: Community manager greeting
- [Segment 3 + LTV]: Sales outreach

**Tactics:**
- [Tactic 1]: [Description] | Cost: $X | Expected conversion: Y%
- [Tactic 2]: [Description] | Cost: $X | Expected conversion: Y%

**Escalation rules:**
- If [condition], escalate to [person/team]
- If [condition], escalate to [person/team]

**Expected ROI:** [LTV saved / cost]

---

## Forcefulness Spectrum
**Gentle (Product-first):** [% expecting this approach]
**Moderate (Product + Notifications):** [% expecting this approach]
**Aggressive (Notifications + Incentives + People):** [% expecting this approach]

**Balance:** [Justify the mix]

---

## Assumptions ▲
[Key assumptions about cost, conversion, LTV]

## Risks
- If [assumption] is wrong, consequence: [impact]
- If [layer] fails, fallback: [alternative]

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
1. **PNIP pyramid diagram** (showing layers, cost, power)
2. **Segment activation strategy** (which layers for which users)
3. **Escalation decision tree** (when to escalate from product → notifications → incentives → people)

---

## Output Conventions
- Mark assumptions with ▲
- Mark risks with ⚠
- End with: Risks, Open Questions, Next 2 Actions
- Include confidence level: High / Medium / Low

---

## Cross-References
- [[activation-framework]] — Detailed Three Moments design (layers 1-2 product/notification design)
- [[engagement-strategies]] — Using PNIP for ongoing engagement
- [[churn-reduction]] — PNIP applied to win-back and resurrection
