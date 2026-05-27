---
name: free-to-paid
description: |
  Design and optimize free-to-paid conversion funnel with 7-stage model: activation → aha moment → feature discovery → paywall → trial/purchase → paid onboarding → retention. Covers paywall mechanics (hard/soft/trial-based), messaging, A/B testing, and conversion rate optimization.
  TRIGGERS: "Improve free-to-paid conversion", "Design freemium funnel", "Where should we put the paywall?", "Free trial or freemium?", "Optimize trial-to-paid"
topic: growth
subtopic: monetization
output: Free-to-paid conversion plan with 7-stage funnel, paywall mechanics, optimization tactics, A/B test plan, and revenue projections
kb-source: PM-Knowledge-Base/06-Growth/monetization-strategy.md, claude-skills/monetization/references/prompts.md
---

# Free-to-Paid Conversion Strategy

> **One-liner**: Design 7-stage conversion funnel with paywall mechanics and optimization tactics; increase free-to-paid conversion rate by 20-50%.

---

## When to Use
- **Optimizing paywall:** Have free users; unsure about paywall placement or message
- **Testing conversion tactics:** A/B testing paywall, pricing messaging, or trial mechanics
- **Designing freemium funnel:** Building free tier; need to plan upgrade path
- **Diagnosis:** Free-to-paid conversion dropping; need to identify bottleneck

---

## Required Inputs
- Current free user metrics (signups, activation, engagement, churn)
- Existing paywall mechanics (if any) & performance data
- Feature differentiation (free vs. paid)
- Willingness-to-pay research
- A/B testing infrastructure
- Target conversion rate & revenue goals

---

## The Framework

### Seven-Stage Funnel

#### Stage 1: Free User Activated
**Goal:** User completes setup and uses product core functionality

**Metrics:**
- % of signups completing setup
- Time to first action
- Actions per user (frequency)

**Optimization tactics:**
- Smart defaults (pre-filled, suggested templates)
- Guided setup (progressive disclosure, clear next step)
- Incentives (bonus storage, temporary premium access)

**Target:** >70% of signups activated

---

#### Stage 2: User Reaches Aha Moment
**Goal:** User experiences core value and understands product benefit

**Aha moment = Core action completion + visible result**
- Slack: Send first message; see it appear live
- Figma: Create first shape; invite collaborator; see live collaboration
- Notion: Create database; see it display in multiple views

**Metrics:**
- % of activated users reaching aha moment
- Time to aha
- Feature comprehension (can they describe value prop?)

**Optimization tactics:**
- Personalize moment with user data
- Celebrate it (congratulations message, animation)
- Show cascading value (unlock next feature)
- Social proof ("10k designers use Figma to...")

**Target:** >60% reach aha on day 1-3

---

#### Stage 3: User Discovers Premium Features
**Goal:** User learns about features that provide upgrade motivation

**Premium feature discovery paths:**
- Feature locks with "Upgrade to unlock" messaging
- Premium feature tour (in-app guide showing tier differences)
- "Coming soon" on free tier (FOMO)
- Email education (feature email series)

**Metrics:**
- % of users viewing premium features
- Time to discovery
- Feature adoption (% trying premium features)

**Optimization tactics:**
- Highlight premium features at relevant moments (when user needs them)
- In-app education (feature comparison, benefits explanation)
- Social proof (show enterprises using these features)
- Make premium features feel valuable (not arbitrary)

**Target:** >40% discover premium features by day 7

---

#### Stage 4: User Encounters Paywall
**Goal:** User sees upgrade prompt; understands cost/benefit trade-off

**Paywall trigger options:**

**Option A: Feature Trigger**
- User tries to access premium feature
- Timing: When user clearly needs it (high intent)
- Relevance: User knows why they need feature
- Conversion likelihood: HIGH (motivated)
- Example: Slack "You've hit message history limit"

**Option B: Usage Trigger**
- User exceeds quota on free tier
- Timing: After meaningful usage (sunk cost)
- Relevance: User knows they need more
- Conversion likelihood: HIGH (clearly necessary)
- Example: Figma "You've created 3 files; upgrade for unlimited"

**Option C: Time Trigger**
- After X days or X sessions
- Timing: After trial period
- Relevance: User has explored product
- Conversion likelihood: MEDIUM (may not have needed upgrade)
- Example: Day 14 free trial expiration

**Paywall message template:**
```
[Feature name / Benefit]
"Collaborate with your 4-person team in real-time"

[Tier & Price]
"Team plan: $9/user/month ($36 total for your team)"

[Value & Proof]
"Save 10 hours/week in feedback loops"

[CTA]
"Start free trial (no credit card)" or "Upgrade now"
```

**Target:** >50% who see paywall engage with upgrade option

---

#### Stage 5: User Starts Trial or Purchases
**Goal:** User commits to trial or paid plan

**Trial-specific design:**
- Trial duration: 14-30 days (depending on complexity)
- Data preserved: User doesn't lose work after trial
- Payment friction: 1-click upgrade (pre-loaded card optional)
- Messaging: Clear end date + upgrade benefits

**Purchase-specific design:**
- Frictionless payment (multiple card options, quick checkout)
- Plan clarity: What's included in each tier?
- Proof: Security badges, money-back guarantee
- Support: Live chat or email help during signup

**Metrics:**
- % who start trial / click purchase
- Time to completion
- Payment failure rate

**Target:** >20% of paywall viewers convert to trial/purchase

---

#### Stage 6: Paid User Onboards
**Goal:** New paying customer activates and experiences premium value

**Paid onboarding should address:**
- Premium feature tour (what's now available?)
- Settings & customization (how to configure for their use case?)
- Best practices (how to maximize value?)
- Success metric (what should they measure?)
- Support escalation (who to contact if stuck?)

**Tactics:**
- Welcome email (within 1 hour of purchase)
- In-app tutorial (premium features walkthrough)
- Proactive support (check-in email at day 3)
- Quick win setup (help them achieve first premium success)

**Metrics:**
- % of paid users completing onboarding
- Premium feature activation rate
- Time to "premium aha moment"

**Target:** >80% complete paid onboarding; >60% use premium features day 1

---

#### Stage 7: Paid User Retained
**Goal:** Paying customer stays subscribed; expands usage/tier

**Retention tactics:**
- Regular value demonstration (weekly summary of premium value captured)
- Community engagement (help tier customers help each other)
- Expansion opportunities (introduce higher tier, add-ons)
- Churn prevention (exit surveys, win-back offers)

**Metrics:**
- Monthly churn rate
- Customer lifetime value
- Net revenue retention (expansion + retention)

**Target:** <5% monthly churn; NRR >100%

---

## Paywall Mechanics Deep Dive

### Hard Paywall
**Design:** User cannot access premium features unless paying

**Mechanics:**
- Feature is completely blocked (button disabled, content hidden)
- Clear message explaining why ("This feature requires Team plan")
- CTA to upgrade prominently displayed

**Pros:**
- Prevents free value extraction
- Forces conversion decision early
- No ambiguity

**Cons:**
- High friction (user may leave without trying)
- Only works if premium feature is truly needed
- May lose users who aren't ready to convert

**When to use:**
- Premium feature is core to higher-tier value
- Can't prevent free users from needing it

---

### Soft Paywall
**Design:** User can try premium feature with reduced capability; full access requires payment

**Mechanics:**
- User can try feature with limits (time, quality, functionality)
- Nag screen appears ("Upgrade for better X")
- Feature degrades over time (e.g., quality reduction)

**Pros:**
- Low friction (user can explore)
- Demonstrates value before asking for payment
- High conversion if feature is valuable

**Cons:**
- Some users may stick with degraded experience
- Support cost for free users using limited premium

**When to use:**
- Premium feature is novel; users uncertain if they need it
- Want to reduce trial period (feature trial instead)

---

### Trial-Based Paywall
**Design:** User gets full access for limited time (14-30 days); then must pay

**Mechanics:**
- Auto-enrollment: New user automatically in trial
- Clear expiration: Calendar shows when trial ends
- Upgrade prompt: Escalates as expiration approaches
- Card optional: Some trials don't require card upfront

**Pros:**
- User gets full product experience
- High conversion if aha achieved during trial
- Fair to both sides (user, company)

**Cons:**
- Support overhead for trial users
- Long payback period (trial runs before payment)
- Requires strong aha moment during trial window

**When to use:**
- Product complex; needs 2+ weeks to appreciate
- Target customers willing to commit (mid-market+)

---

### Reverse Trial (Free + Outreach)
**Design:** User stays on free tier indefinitely; sales team contacts high-value free users

**Mechanics:**
- No paywall upfront
- Product usage signals high-value accounts
- Sales outreach occurs after value realized
- Offer: Upgrade to higher tier or premium features

**Pros:**
- Zero friction (user can explore indefinitely)
- High conversion intent (user already loves product)
- Self-selection (only high-value users contacted)

**Cons:**
- Requires sales resources (higher CAC)
- Long sales cycle (months to conversion)
- Some free users never convert

**When to use:**
- Free tier can sustain user indefinitely (healthy free community)
- Enterprise tier justifies sales effort (ACV > $50k)

---

## Conversion Optimization Tactics

### Tactic 1: Paywall Message Optimization

**Test variables:**
- Headline (benefit-focused vs. feature-focused)
- Social proof (# of teams using, testimonial)
- Pricing presentation (monthly vs. annual, total cost vs. per-user)
- CTA copy ("Upgrade now" vs. "Try for free" vs. "Get started")

**A/B test structure:**
```
Control: "Upgrade to Team plan - $9/user/month"
[Standard CTA: "Upgrade"]

Variant 1: "Collaborate with your team - See what's possible with Team plan"
[Benefit-focused, added social proof: "Join 10k teams"]

Variant 2: "Team plan - Save 10 hours/week in feedback. $9/user/month ($36/month for your team)"
[Value quantification, total cost shown]
```

**Expected impact:** 10-30% conversion lift from optimization

---

### Tactic 2: Paywall Placement Optimization

**Test variables:**
- Trigger timing (day 3 vs. day 7 vs. day 14)
- Trigger event (feature use vs. quota hit vs. calendar)
- Paywall location (modal vs. in-page vs. email)
- Frequency (show once vs. re-show after X days)

**A/B test structure:**
```
Control: Show feature paywall on first feature lock attempt
Variant 1: Show paywall only after 3 feature lock attempts (reduce friction)
Variant 2: Send email paywall + in-app (multi-touch approach)
```

**Expected impact:** 5-20% conversion lift from placement optimization

---

### Tactic 3: Upgrade Trigger Optimization

**Test variables:**
- Quota levels (2 files vs. 3 vs. 5)
- Feature combinations (encourage team upgrade early by pairing with collaboration feature)
- Comparative messaging (show what team plan enables vs. just cost)

**A/B test structure:**
```
Control: 3-file limit on free tier; "Upgrade for unlimited files"
Variant 1: 5-file limit on free tier; lower friction, fewer conversions
Variant 2: 3-file limit + "Unlock real-time collaboration with Team plan"
```

**Expected impact:** 5-15% conversion lift

---

### Tactic 4: Trial Duration Optimization

**Test variables:**
- Trial length (14 vs. 21 vs. 30 days)
- Escalation messaging (remind user of countdown at day 7, day 10, day 12)
- Offer timing (introduce discount on day 10 to nudge)

**A/B test structure:**
```
Control: 14-day trial, minimal reminders
Variant 1: 30-day trial (more time to realize value)
Variant 2: 14-day trial + daily email showing value captured + day 12 limited-time discount
```

**Expected impact:** 10-25% conversion lift

---

## A/B Testing Framework

**Test structure for any conversion tactic:**

```markdown
## Test 1: [Paywall message headline]

**Hypothesis:** If we emphasize benefit over price, CTR will increase by 15%

**Control:** "[Feature name] - [Price]"
**Variant:** "[Benefit statement] - [Price]"

**Success metric:** Paywall CTA click rate
**Sample size:** 1,000 per variant (adjust based on traffic)
**Duration:** 2 weeks (or until 100 conversions per variant)

**Decision rule:**
- If variant outperforms by >10%: Roll out to 100%
- If within 5%: Keep testing variations
- If underperforms by >5%: Return to control

---

## Test 2: [Paywall placement trigger]

[Same structure]
```

---

## Output Template

```markdown
# Free-to-Paid Conversion Plan: [Product Name]

## Executive Summary
[Current conversion rate: X%. Target: Y%. Primary optimization: [tactic]. Expected uplift: Z%]

---

## Current Funnel Analysis

### Funnel Metrics

| Stage | Users | Conversion | Cumulative % | Commentary |
|-------|-------|-----------|-------------|------------|
| Free users created | X | — | 100% | [Growth trend] |
| Users activated | X | X% | X% | [Bottleneck?] |
| Users reach aha moment | X | X% | X% | [Time to aha?] |
| Users discover premium features | X | X% | X% | [Discovery rate] |
| Users see paywall | X | X% | X% | [Paywall effectiveness] |
| Users start trial/purchase | X | X% | X% | [Conversion rate] |
| Paid users complete onboarding | X | X% | X% | [Engagement] |

### Bottleneck Analysis

**Where do users drop off most?**
- [Stage with biggest drop]: X% drop
  - Root cause: [Why do users leave here?]
  - Impact: [% of total conversion loss]

- [Stage 2]: X% drop
  - Root cause: [...]
  - Impact: [...]

**Priority intervention:** [Which stage to optimize first]

---

## Free-to-Paid Strategy

### Monetization Model

**Model type:** [Freemium / Free Trial / Reverse Trial]

**Free tier design:**
- [Feature 1]: Included (value prop)
- [Feature 2]: Limited to X per month
- [Feature 3]: Excluded (reserve for premium)

**Upgrade trigger:** [Feature / Usage / Time]

**Upgrade CTA:** [Message and button text]

---

### Conversion Mechanics Options

#### Option A: Freemium (Quota-Based Limits)
- How it works: [Describe the free/paid boundary]
- Upgrade trigger: [When user hits limit]
- Expected conversion: [X% of free users]
- Pros: [Advantages]
- Cons: [Disadvantages]

#### Option B: Free Trial (Time-Based)
- How it works: [Full access for X days]
- Trial-to-paid conversion: [Expected X%]
- Pros: [Advantages]
- Cons: [Disadvantages]

#### Option C: Reverse Trial (Free Forever + Sales)
- How it works: [Free tier indefinitely; sales outreach on signals]
- Expected conversion: [X% of high-value free users]
- Pros: [Advantages]
- Cons: [Disadvantages]

**Recommended approach:** [Selected option with rationale]

---

### Paywall Design & Placement

#### Paywall Trigger
- **Type:** [Feature / Usage / Time trigger]
- **Timing:** [When does user encounter this?]
- **Relevance:** [Why does user need upgrade at this moment?]
- **Conversion likelihood:** [High / Medium / Low] - [Reasoning]

#### Paywall Message
```
[Headline with benefit]
"Collaborate with your team in real-time"

[Price & Tier]
"Team plan: $9/user/month ($36 total for 4 people)"

[Value Proof]
"Save 10 hours/week in feedback loops
Join 10k teams using Team plan"

[CTA]
"Start free trial (no credit card)" or "Upgrade now"
```

#### Paywall Frequency
- **Show:** [Once / Multiple times with escalation]
- **Cooldown:** [Re-show after X days if user dismisses]
- **Messaging escalation:** [How does urgency increase?]

---

## Conversion Optimization Roadmap

### Quick Wins (Weeks 1-2)
**Tactic 1:** [Low-effort optimization with high expected impact]
- What: [Description]
- Why: [Expected lift]
- Owner: [?]
- Timeline: [Days]

### Medium-effort (Weeks 3-4)
**Tactic 2:** [Moderate effort, good impact]
[Same structure]

### Strategic Bets (Weeks 5+)
**Tactic 3:** [Higher effort, potential game-changer]
[Same structure]

---

## A/B Test Plan

**Test 1: [Paywall message headline]**
- Control: [Current message]
- Variant: [Proposed change]
- Hypothesis: [If we change X, Y will improve by Z%]
- Success metric: [Paywall CTA CTR / Trial starts / Conversions]
- Sample size: [N users per variant]
- Duration: [X weeks]
- Decision rule: [Win if variant wins by >10%]

**Test 2: [Paywall placement trigger]**
[Same structure]

**Test 3: [Trial duration optimization]**
[Same structure]

---

## Expected Conversion Uplift

### Current State
- Free-to-paid conversion rate: X%
- Monthly free users: Y
- Monthly paid conversions: Z
- Monthly revenue: $[Amount]

### Projected State (after optimizations)
- Free-to-paid conversion rate: +X% (new total: Y%)
- Expected monthly conversions: +Z users
- Expected monthly revenue uplift: +$[Amount]
- Payback period improvement: [X months → Y months]

---

## Implementation Timeline

| Phase | Actions | Owner | Timeline |
|-------|---------|-------|----------|
| Month 1 | [Action 1], [Action 2] | ? | Week 1-4 |
| Month 2 | [Action 3], [Action 4] | ? | Week 5-8 |
| Month 3+ | [Iterate], [Scale wins] | ? | Ongoing |

---

## Assumptions & Risks

▲ Key assumptions:
- [Assumption 1 - validation plan]
- [Assumption 2 - validation plan]

**Risks:**
- Paywall feels too aggressive; conversion may drop instead of rise
- Churn may increase if users feel forced to upgrade
- Trial-to-paid rate lower than projected

**Mitigations:**
- [Mitigation for each]

---

## Open Questions
- How price-sensitive are different segments?
- Will customers upgrade or switch to alternatives?
- What's the optimal trial duration?
- How does paywall placement affect virality?

## Next 2 Actions
1. [Run conversion audit to identify primary bottleneck] (Owner: ?, Timeline: 1 week)
2. [Design and launch Test 1 (paywall message)] (Owner: ?, Timeline: 2 weeks)

**Confidence Level:** [High / Medium / Low]
```

---

## Visual Output
- **Funnel waterfall:** Free → activated → aha → discovery → paywall → trial → paid
- **Stage-by-stage conversion metrics:** Visuals showing drop-off points
- **A/B test result chart:** Control vs. variant performance
- **Revenue impact projection:** Current conversion rate vs. optimized rate

---

## Output Conventions
- Mark assumptions with ▲
- Use actual numbers where available
- Show both % conversion and absolute volume (users)
- Expected uplift ranges (conservative, base, upside)
- End with: Current bottleneck, Optimization roadmap, A/B tests, Next 2 Actions

---

## Vault Integration
**Read before generating:**
- `PM-Knowledge-Base/06-Growth/monetization-strategy.md`
- `claude-skills/monetization/references/prompts.md`

**Save output to:** `papaya/projects/[project]/strategy/` or `knowledge/graph/product-craft/monetization/`

**Required frontmatter:**
```yaml
type: output
skill: free-to-paid
tags: [monetization, conversion, funnel, paywall]
project: [papaya-project-if-applicable]
```

**Link back to:** `[[papaya/_moc-papaya]]`, `[[PM-Knowledge-Base/06-Growth/monetization-strategy]]`
