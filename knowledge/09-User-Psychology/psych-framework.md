---
tags: [user-psychology, friction, motivation, behavioral-design, growth]
sources: [Reforge Growth Series]
aliases: ["perceived value must exceed perceived price plus friction for users to act"]
---

# The Psychology Framework: Friction vs Motivation Balance

## Overview
The core insight: **Perceived Value > (Perceived Price + Friction)**

Users will take action when they believe the benefit exceeds the cost—both financial and psychological. Your job is to maximize perceived value and minimize friction and price.

**Core Purpose**: Diagnose which flow steps have too much friction or too little motivation, then design targeted interventions.

---

## The Mental Model: Psychology as a Fuel Tank

Think of user motivation like a fuel tank:

```
Motivation Tank (empty to full)
[████░░░░░░] 40% full

Friction drains the tank.
Positive psychology fills the tank.
If empty before reaching value, user drops off.
If full when reaching value, user converts.
```

**Example journey:**
```
1. User lands on page (tank: 60% - some initial curiosity)
2. See complex form (tank: 40% - friction drains 20%)
3. See social proof "50K+ users" (tank: 55% - refills 15%)
4. See required account creation (tank: 35% - friction drains 20%)
5. Account created, see welcome reward (tank: 70% - refills 35%)
6. First feature shows immediate value (tank: 95% - refills 25%)
7. Returns next day (converted!)
```

---

## Friction: Things That Drain the Tank

Friction is anything between the user and value.

### Two Types of Friction

#### 1. Physical Friction
Tangible, measurable barriers. The more, the worse.

**Examples:**
- Form fields (1 field ≈ 5-10% drop; 8 fields ≈ 30-40% drop)
- Setup steps (each step you add: -10-15% completion)
- Clicks (each additional click: -3-5%)
- Load time (1 second slower: -7% conversions)
- Sign-ups required (ask for email: -20-30% drop)

**Physical friction audit:**
```
Signup flow:
- Landing page → Click "Sign up" (1 click)
- Email + password form (2 fields)
- Verify email (1 click)
- Create profile (6 fields)
- Invite team members (optional)
- First feature access

Total friction: 5 clicks + 8 form fields + email verification
Estimated drop-off: ~40%
```

#### 2. Cognitive Friction
Mental effort required. The more, the worse.

**Examples:**
- Complex interface ("Where do I start?")
- Too many choices (paradox of choice; 10 options: -30-50% engagement vs 3 options)
- Unclear instructions ("What should I do now?")
- Jargon or domain-specific language (users unfamiliar with it: -40% engagement)
- Non-obvious flows (user has to figure out the path)
- Learning curve (need to read docs/tutorials: -50% adoption)

**Cognitive friction audit:**
```
Onboarding flow:
- User sees dashboard with 15 buttons (unclear: "Where do I start?")
- Settings page has 30 options (overwhelming)
- Feature names are internal jargon ("Trigger?", "Condition?", "Action?")
- No guidance on next steps

Estimated drop-off: ~50%
```

---

## Positive Psychology: Things That Fill the Tank

These increase motivation without removing friction.

### 1. Emotions
Non-rational, gut-level drivers.

**Subtype: Visual Design**
- **Color psychology**: Red/orange = urgency; blue = trust; green = growth
- **Imagery**: Human faces increase trust 20-40%; achievement imagery increases motivation
- **Quality signals**: Polish, whitespace, typography signal premium/trustworthy
- **Brand identity**: Consistent design feels safe and familiar

**Tactic examples:**
- Duolingo's cute owl mascot → reduces anxiety about learning
- Stripe's minimalist design → signals premium, trustworthy, serious
- Patreon's community imagery → builds sense of belonging

**Subtype: Urgency & Scarcity**
- "Only 2 spots left" (scarcity)
- "Offer expires in 3 hours" (urgency)
- "Limited to 100 beta users" (exclusivity)

**Mechanism:** FOMO (Fear of Missing Out) overrides rational hesitation.

**Subtype: Achievement Language**
- "Join 500K+ learners" (social proof + aspiration)
- "Master [skill] in 30 days" (achievable milestone)
- "Level up your career" (identity transformation)

**Mechanism:** Users want to see themselves as capable and successful.

### 2. Rewards
Tangible and intangible payoffs.

**Subtype: Public Recognition**
- Your name on leaderboard
- "User of the month" badge
- Achievement shared to social media

**Mechanism:** Status and social identity are powerful. Public wins are better than private ones.

**Subtype: Personal Achievement**
- Progress bar (visual progress)
- Unlock/achievement badges
- Milestones and certificates

**Mechanism:** Seeing progress is motivating. Completion triggers dopamine.

**Subtype: Social Celebration**
- "Your friends are using this"
- Group achievements ("Your team reached goal!")
- Invite-only/community feeling

**Mechanism:** Belonging and connection drive behavior.

**Subtype: Immediate Rewards**
- Instant gratification (not delayed)
- Progress visualized in seconds, not days
- Confetti animation or celebration

**Mechanism:** Immediate feedback is more motivating than delayed payoff.

### 3. Motivational Boosts
Specific tactics that increase motivation in a moment.

**Trust Signals**
- Testimonials from credible users
- Case studies showing real results
- Third-party validation (awards, certifications, analyst reports)
- Security badges ("SSL certified", "Data encrypted")

**Value Indicators**
- Specific outcomes ("Save 5 hours/week")
- ROI calculator ("This feature saved $50K for Acme")
- Comparison to alternatives ("Better than Competitor A, B, C")

**Credibility Boosters**
- Founder story
- User count ("100K+ companies use us")
- Press mentions ("Featured in TechCrunch")
- Expert backing ("Harvard-approved curriculum")

---

## The Balance Formula

```
Conversion = f(Perceived Value, Perceived Price, Friction)

User converts when:
Perceived Value > Perceived Price + Friction

Examples:

1. High value, low friction, low price = EASY CONVERSION
   Value: "Save 10 hours/week", "Make $1K/month"
   Price: Free
   Friction: 1 click, no signup
   → High conversion (70%+)

2. High value, high friction, low price = POSSIBLE
   Value: "Make $1K/month"
   Price: Free
   Friction: 8-step signup, email verification, 20-min onboarding
   → Medium conversion (20-40%)
   → Optimize by reducing friction (simplify signup)

3. Medium value, low friction, high price = POSSIBLE
   Value: "Nice to have", "2x productivity"
   Price: $99/month
   Friction: 1 click
   → Low conversion (5-10%)
   → Optimize by increasing perceived value (ROI calc, testimonials, trial)

4. Low value, low friction, low price = LOW CONVERSION
   Value: "Cute interface"
   Price: Free
   Friction: 1 click
   → Very low conversion (1-2%)
   → Problem: value is too weak; rethink the product
```

---

## Applying Psych Framework: Diagnosis & Intervention

### Step 1: Identify the Problem
Is the user not converting because:
- **Low perceived value?** (don't understand the benefit)
- **High perceived price?** (too expensive; monthly cost vs annual benefit)
- **High friction?** (too much work to try)

**Diagnosis method:** Watch users (video session recordings).

**Observation patterns:**
- "User doesn't click the button" → Low perceived value or no clear CTA
- "User fills form halfway, abandons" → Too much friction
- "User says 'Why would I pay for this?'" → Low value or high price perception
- "User tries feature, doesn't use it again" → Didn't deliver promised value

### Step 2: Design Targeted Interventions

#### If Low Perceived Value
**Goal:** Show users what they'll gain.

**Tactics:**
- Add testimonials ("Saved me 20 hours/week!")
- ROI calculator ("For your company, this saves $50K/year")
- Demo video (5-min walkthrough of benefit)
- Free trial (let them experience value)
- Specific outcomes ("Reduce churn 15%", not "Improve retention")

**Example:**
```
Before: "Try our analytics dashboard" (vague)
After: "See your churn drivers in minutes. One customer found 40% of churn
came from a 2-click issue. Fixed it. Problem solved." (concrete benefit)
```

#### If High Friction
**Goal:** Remove or reduce barriers.

**Tactics for physical friction:**
- Reduce form fields (ask for essentials only)
- Reduce steps (combine steps, use progressive profiling)
- Reduce clicks (larger buttons, one-click signup with Google)
- Reduce load time (optimize images, server-side code)

**Tactics for cognitive friction:**
- Simplify language (remove jargon; use plain English)
- Clear instructions ("Your next step: Click Invite")
- Guided workflows (hand-hold users through first time)
- Progressive disclosure (hide advanced options; reveal as needed)

**Example (Signup Form):**
```
Before:
- Email field
- Password field (with requirements: 8 chars, 1 uppercase, 1 number)
- Confirm password
- Full name
- Company
- Role
- Phone
- 8 form fields total

→ 50-60% drop-off

After:
- Email field
- Password field (no requirements shown; we'll enforce)
- 2 form fields + "Sign up with Google" button

→ 15-20% drop-off (+40 points!)
```

#### If High Price Perception
**Goal:** Change how users perceive the cost.

**Tactics:**
- Free trial (lower barrier to try)
- Money-back guarantee ("30 days, full refund, no questions")
- Usage-based pricing (pay for what you use)
- Freemium model (free core, pay for premium)
- Financing/payment plans ("$10/month instead of $99 upfront")

---

## The Psych Framework: Detailed Application

### Positive Psychology = Motivation Levers

Rank these by impact on your key metric:

| Lever | Effort | Impact | Sequence |
|-------|--------|--------|----------|
| Remove highest-friction step | Medium | Very High | 1st |
| Simplify language/instructions | Low | High | 2nd |
| Add specific outcome example | Low | Medium | 3rd |
| Add social proof | Low | Medium | 3rd |
| Add visual progress indicator | Medium | Medium | 4th |
| Add achievement/reward | Medium | Low-Medium | 5th |

**Decision rule:** Address the biggest friction point first, then add motivation.

### Negative Psychology = Friction Audit

For each step in a user flow:

| Step | Physical Friction | Cognitive Friction | Motivation | Status |
|------|-------------------|-------------------|-----------|--------|
| See landing page | None | None | High (big benefit shown) | Good |
| Click "Get Started" | Low (big button) | None | High | Good |
| Email signup form | Low (1 field) | Low (clear) | Medium (no urgency) | OK |
| Email verification | High (requires email click) | Medium (must leave app) | Low | **Problem** |
| Create password | Medium (password rules) | Medium (requirements unclear) | Low | **Problem** |
| Complete profile | High (6 fields) | Medium (not all required?) | Low | **Problem** |
| First action | Low | Medium (unclear what to do) | Medium | OK |

**Findings:** Steps 2, 3, 4 have high friction. Optimization targets:
1. Skip email verification (or make it optional)
2. Simplify password requirements
3. Reduce profile fields to 2-3 essentials; progressive profiling later

---

## Flow-Level Psych Analysis Template

### For any user flow (signup, onboarding, feature adoption):

**1. Step-by-step friction & motivation audit**

```
Step 1: User lands on page
- Physical friction: None (just viewing)
- Cognitive friction: Is the value clear? (Yes/No)
- Motivation elements: Is benefit obvious? (Yes/No)
- Drop-off risk: Low/Medium/High

Step 2: User enters email
- Physical friction: 1 form field
- Cognitive friction: Clear label? (Yes/No)
- Motivation elements: Why are we asking? (Yes/No)
- Drop-off risk: Low/Medium/High

[Repeat for each step]
```

**2. Identify bottlenecks**
Which steps have friction > motivation? Those are drop-off points.

**3. Prioritize interventions**
- Highest-impact friction fixes first
- Then add motivation elements

**4. Design A/B test**
Test friction reduction before/after.

---

## Psych Framework for Different User Types

### New Users
**Goal:** Get to core value quickly.

**Focus:** Reduce friction, show specific benefit
- Physical friction: Minimize signup/onboarding steps
- Cognitive friction: Clear, simple paths; no jargon
- Motivation: Specific outcomes ("Save 5 hours", not "Better workflow")
- Reward: Quick win in first 5 minutes

### Power Users
**Goal:** Provide mastery and social recognition.

**Focus:** Enable advanced features, enable status
- Physical friction: Advanced options available (but hidden)
- Cognitive friction: Power users want control; don't baby them
- Motivation: Mastery ("Unlock advanced features"), status ("Top 1% user")
- Reward: Leaderboard, public recognition, exclusive features

### Churned Users
**Goal:** Win-back with simplified value.

**Focus:** Lower bar for return, address original friction point
- Physical friction: Minimal friction to return (one click)
- Cognitive friction: Remind them of specific value
- Motivation: Specific improvement ("We fixed X that was bothering you")
- Reward: Welcome-back incentive (discount, free month)

---

## Common Psych Framework Mistakes

> [!warning] Psych Mistakes
> - **Motivation without friction reduction**: Adding badges when signup is 10-step; friction kills it
> - **Friction reduction without motivation**: Simplifying form without showing value; confuses users
> - **Wrong motivation type**: Using extrinsic rewards (money) for intrinsically motivated users (learners)
> - **Delayed reward**: "Unlock achievement after 30 days" when user leaves after 5 minutes
> - **Unmeasurable value**: "Easier" and "Better UX" are too vague
> - **Over-designing friction removal**: Spending 4 weeks reducing friction from 5% to 3% when value is the real problem

---

## Psych Framework Audit Template

```
# Psych Framework Audit: [Flow Name]

## Current State
**Baseline conversion rate:** X%
**Baseline drop-off point:** [Which step?]

## Friction Audit
[Table: Step, Physical Friction, Cognitive Friction, Friction Score]

## Motivation Audit
[Table: Step, Value Perception, Emotional Appeal, Reward, Motivation Score]

## Bottleneck Analysis
[Which steps have friction > motivation?]

## Root Cause Analysis
[Why is friction high? Why is motivation low?]

## Intervention Design
[Prioritized list: which friction to remove, which motivation to add]

## Expected Impact
[Current conversion vs post-intervention conversion]

## Success Metrics
[How to measure if interventions work]
```

---

## Cross-References
[[elmr-model]] — Four-factor ELMR framework for motivation
[[decision-hill]] — Visualizing friction vs motivation as a hill to climb
[[activation-framework]] — Applying psych framework to onboarding specifically
[[experimentation]] — A/B testing friction and motivation interventions

## Related
→ [[knowledge/graph/product-craft/_moc-product-craft|Product Craft]]

