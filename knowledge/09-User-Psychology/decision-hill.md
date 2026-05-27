---
tags: [user-psychology, friction, decision-making, behavioral-design, user-flows]
sources: [Reforge Growth Series]
aliases: ["every user action is a hill where friction is the height and value is the pull"]
---

# Decision Hill: Visualizing Friction vs Motivation

## Overview
The Decision Hill metaphor makes visible what's usually invisible: the psychological weight of user decisions.

**Core Concept:** Every user action is a hill they must climb. The height of the hill = friction. The pull from the other side = perceived value + motivation. Users only climb hills where the pull is stronger than the height.

**Core Purpose**: Identify which hills are too tall, then lower them or increase the pull.

---

## The Metaphor

### The Hill Structure

```
                        ↗ PULL FROM OTHER SIDE
                       /  (Value + Motivation)
                      /
         FRICTION    /     ← To reach goal,
        (Height)    /       user must climb
                   /        this tall a hill
                  /
           ___/

Goal is on     ← Value
other side
```

**In practice:**
```
High-friction, low-value hill:

         TALL   /        User sees the climb
                /         and the destination
         HILL  /          doesn't seem worth it.
              /
          __/     ← Value = small benefit

Result: User doesn't climb. Conversion: 10%

---

Low-friction, high-value hill:

          SHORT  /        User sees easy climb
              /           and big reward.
           /              No brainer.
         /
      __/         ← Value = huge benefit

Result: User climbs easily. Conversion: 70%
```

---

## How to Lower the Hill (Reduce Friction)

### 1. Remove Steps
Each step adds height.

**Example:**
```
Original flow:
1. Click "Sign up"
2. Enter email
3. Enter password
4. Verify email (check inbox, click link)
5. Create profile
6. Invite team

Friction: 6 major steps
Height: ████████████ (tall)

Reduced flow:
1. Click "Sign up with Google"
2. Accept permissions
3. Start using product

Friction: 2 major steps
Height: ███ (much shorter)

Impact: +40% conversion (from 30% to 50%)
```

**Tactic:** Ask: "Is this step essential to get value?" If no, remove it. If yes, can we defer it?

### 2. Simplify Choices
Each choice adds cognitive friction.

**Example:**
```
Original pricing page:
"Choose plan: Starter, Professional, Business, Enterprise"
(4 options; 30% don't choose)

Recommended layout:
"Recommended ← Professional →  Enterprise"
(3 options; Professional highlighted; 50% choose)

Impact: +20% conversion
```

**Tactic:** Default to 1 option. If showing 2-3, highlight the recommended. Hide rare options behind "More options."

### 3. Progressive Disclosure
Show only what's needed now. Hide complexity.

**Example:**
```
Original form:
[8 form fields on one page]
Cognitive load: High
Abandonment: 40%

Progressive form:
Page 1: [Email, Password] (2 fields)
Page 2: [Name, Company] (2 fields after they commit to email)
Page 3: [Role, Industry] (after they commit further)

Cognitive load: Low at each step
Abandonment: 15%

Impact: +25 percentage points
```

**Tactic:** Ask for essentials first. Ask for details after commitment. Use "progressive profiling" to collect data over time.

### 4. Make the Path Obvious
Non-obvious flows add friction.

**Example:**
```
Original dashboard:
[15 buttons, no guidance on what to do next]
User thinks: "Where do I start?"
Friction: High (cognitive)

Improved dashboard:
1. Highlighted "First step: Import data" button
2. After import: "Next: Create workflow" button
3. After workflow: "Next: Run test" button

Path is obvious at each step.
Friction: Low (cognitive)

Impact: +30% activation rate
```

**Tactic:** Make next step obvious at each decision point. Use highlighting, tooltips, or guided tours.

### 5. Reduce Prerequisite Knowledge
Jargon and domain-specific language add friction.

**Example:**
```
Original: "Connect your API endpoint to trigger events"
User: "What's an endpoint? What does trigger mean?"
Friction: High (don't understand)

Improved: "Copy this code and paste it into your website"
Friction: Low (concrete, actionable)

Impact: +40% adoption
```

**Tactic:** Use plain language. Show concrete examples. Avoid jargon unless users are experts.

---

## How to Increase Pull (Increase Motivation)

### 1. Social Proof
"Other people did this. It must be good."

**Example:**
```
Original CTA:
"Start free trial"

Improved CTA:
"Join 50K+ teams. Start free trial"

Psychology: Social proof reduces risk perception.
Impact: +20% click-through rate
```

**Tactic:** Show user count, testimonials, or case studies before asking for commitment.

### 2. Urgency
"This won't last forever."

**Example:**
```
Original: "Sign up for our newsletter"
Click rate: 5%

Improved: "Get exclusive access (24 hours only) to the advanced guide"
Click rate: 18%

Impact: +13 percentage points (3.6x improvement)
```

**Tactic:** Limited time offers, waitlist scarcity, early-bird pricing.

**Warning:** Only use if genuine. Fake urgency erodes trust.

### 3. Clear Value Statement
"Here's exactly what you'll get."

**Example:**
```
Original: "Try our platform"
(User: "Why would I?")

Improved: "Save 5 hours per week and get your dashboard in 3 minutes"
(User: "OK, I see the benefit. Worth trying.")

Impact: +30% conversion
```

**Tactic:** Specific outcomes, not generic benefits. Use numbers.

### 4. Personalization
"This is made for people like me."

**Example:**
```
Original: "Product for teams"
(Generic; unclear if it's for my company)

Improved: "For Ecommerce teams. Import 1M+ SKUs. Sync inventory in real-time."
(Specific; I'm in ecommerce; this is for me)

Impact: +25% conversion from ecommerce segment
```

**Tactic:** Segment message by audience (role, industry, company size). Show relevant value.

### 5. Risk Reversal
"No risk to try."

**Example:**
```
Original: "Buy our $499 software"
(High perceived risk; what if it's bad?)

Improved: "Buy our $499 software. 30-day money-back guarantee.
No questions asked. We're confident you'll love it."
(Reduced risk; money-back takes the fear away)

Impact: +40% conversion
```

**Tactic:** Free trial, money-back guarantee, freemium model.

---

## Decision Hill Analysis: Step-by-Step

### For any critical user action (signup, feature adoption, purchase):

**Step 1: Map the journey**
```
User arrives → Sees value? → Clicks button → Fills form → Verifies email → Uses feature → Becomes customer

At each point, is there friction or pull?
```

**Step 2: Estimate the hill at each step**

| Step | Friction | Value/Pull | Net | Conversion |
|------|----------|-----------|-----|------------|
| Lands on page | None | "Saves 5 hrs/week" = High | Strong pull | 80% |
| Clicks "Try" | None | Motivation high | Strong pull | 75% |
| Enters email | Low (1 field) | Commitment low | Slight friction | 70% |
| Enters password | Medium (rules?) | Still low | Friction > pull | 50% |
| Verify email | High (leave app) | Still low | Big friction | 30% |
| Onboarding | High (5 steps) | Starting to see value | Friction high | 15% |
| First feature use | Medium (unclear) | Value unlocked | Pull increasing | 12% |
| Returns day 2 | Low (memory) | Strong value | Pull strong | 9% |

**Findings:** Biggest drop-offs at email verification and onboarding. These are the priority targets.

**Step 3: Prioritize fixes**

**High-impact, low-effort:**
- Skip email verification (move to optional verification later)
- Reduce onboarding from 5 steps to 2 steps

**High-impact, medium-effort:**
- Show value earlier (progress bar, quick win)
- Simplify password requirements

**Lower priority:**
- Add social proof (nice, but not the main issue)
- Add achievement badges (better after fixing onboarding)

**Step 4: Design interventions and measure**

```
Baseline: 9% day-2 retention

Intervention 1 (low effort): Skip email verification
Expected: +3% (to 12% retention)

Intervention 2 (low effort): Reduce onboarding steps
Expected: +5% (to 17% retention)

Intervention 3 (medium effort): Show progress/value earlier
Expected: +4% (to 21% retention)

Total expected improvement: +12 percentage points (133% lift)
Effort: Low-medium
Priority: Run all three in parallel
```

---

## Decision Hill Patterns

### Pattern 1: High Friction, Insufficient Pull
```
PROBLEM: Tall hill, weak pull
           |
         |/  ← Pull too weak
        /|   to climb
       / |
      /__|   ← Hill too tall
```

**Solution:** Remove friction (lower the hill) OR increase pull (stronger motivation).

**Example:** Complex enterprise sales process (high friction) without clear ROI (weak pull).
- Tactic 1: Simplify process (less friction)
- Tactic 2: Add ROI calculator (stronger pull)
- Best: Do both

### Pattern 2: Low Friction, Strong Pull
```
IDEAL: Short hill, strong pull
      /|
     / |← Easy climb,
    /  |  strong pull
  _/   |
```

**Solution:** Keep as-is. This is your benchmark for all flows.

**Example:** "Sign up with Google" + free trial (low friction) + "Join 100K+ users" (strong pull).
- Conversion: 60%+

### Pattern 3: Low Friction, Weak Pull
```
PROBLEM: Easy climb, but why bother?
        /|
       / |← Pull weak
      /  |
    _/   |
```

**Solution:** Increase pull (stronger motivation). Friction is already low, so not the issue.

**Example:** "Import your data" button (easy to click) but users don't see why they should (weak motivation).
- Solution: Add outcome ("Import 1M+ SKUs in 2 minutes")

### Pattern 4: High Friction, Strong Pull
```
POSSIBLE: Tall hill, but strong motivation to climb

          | ← Strong pull
         /|
        / |
       /  |
    __/   |
```

**Solution:** You can get conversions by reducing friction. The motivation is already there.

**Example:** Enterprise purchase (high friction, long process) but buyer is motivated (strong pull = clear ROI).
- Solution: Simplify the process (reduce friction). They're coming anyway, but faster conversion = better.

---

## Decision Hill Audit Template

```
# Decision Hill Analysis: [User Action]

## The Hill (Friction)
**Step-by-step friction mapping:**
[Table: Step, Friction Type (Physical/Cognitive), Height, Obstacle]

**Total friction assessment:** Low/Medium/High

## The Pull (Motivation)
**Value perception:** [How clear is the benefit?]
**Emotional appeal:** [Is there urgency/aspiration/social proof?]
**Risk perception:** [How safe does it feel?]

**Total pull assessment:** Weak/Medium/Strong

## Net Assessment
**Is pull > friction?** Yes/No
**Conversion prediction:** X%
**Actual baseline:** Y%
**Gap:** X - Y

## Intervention Priorities
[Ranked list: Which friction to remove? Which pull to strengthen?]

## Expected Impact
[After intervention: what's new conversion prediction?]

## A/B Test Plan
[How to validate that lowering the hill or increasing pull actually moves conversion?]
```

---

## Real-World Example: Email Signup

### Current Flow

```
User lands on page
         ↓
Sees "Join our newsletter"
         ↓
Enters email [1 field - low friction]
         ↓
Sees "Check your email" [high friction - must leave and verify]
         ↓
Clicks verification link
         ↓
Subscribed

Friction: Low → Medium → High (at verification)
Pull: Weak (just "newsletter") → Weak (still waiting)
Result: 20% conversion
```

### Analysis

**Where's the drop-off?** Email verification step (40% don't verify).

**Why?**
- Friction: High (must leave app, find email, click link)
- Pull: Weak (not motivated; "newsletter" is generic)

### Solutions (Prioritized)

**Priority 1 (Low effort, high impact): Skip verification**
- Don't verify immediately
- Add verification as optional step later
- Expected impact: +15% (to 35% conversion)

**Priority 2 (Low effort, high impact): Strengthen pull**
- Change copy: "Join 100K+ marketers. Get weekly growth tips."
- Add specific benefit: "Reduce CAC by 30%. Learn how."
- Expected impact: +10% (to 45% conversion)

**Priority 3 (Medium effort): Reduce friction further**
- Auto-fill email (if logged into Gmail)
- Single-click subscribe (one button instead of form)
- Expected impact: +5% (to 50% conversion)

**Prediction after all interventions: 50% conversion (2.5x improvement)**

---

## Decision Hill for Feature Adoption

### Adopting a New Feature

```
User sees feature available
         ↓
Friction 1: "What is this?" [cognitive - unfamiliar]
         ↓
Friction 2: "Where do I use it?" [cognitive - unclear context]
         ↓
Friction 3: "How do I use it?" [cognitive - no tutorial]
         ↓
Pull 1: "Other users adopted it" [social proof]
         ↓
Friction 4: Uses feature [effort required]
         ↓
Pull 2: "This saved me time!" [value delivered]
         ↓
Adopts permanently
```

**Intervention opportunities:**
- Friction 1: Add tooltip "Feature X: Saves 10 minutes per task"
- Friction 2: Add in-app prompt "Try Feature X here"
- Friction 3: Add interactive tutorial (2-minute walkthrough)
- Pull 1: Show "50% of power users adopted Feature X"
- Friction 4: Make first use super easy (prefill default, just click)
- Pull 2: Show impact immediately ("You saved 8 minutes!")

**Expected improvement:** Day-7 adoption from 15% to 40% (+25 points)

---

## Cross-References
[[psych-framework]] — Detailed framework for friction and motivation balance
[[elmr-model]] — Four-factor motivation model (Emotion, Logic, Motivation, Reward)
[[activation-framework]] — Applying decision hill to onboarding optimization
[[experimentation]] — A/B testing changes to hill height and pull strength

## Related
→ [[knowledge/graph/product-craft/_moc-product-craft|Product Craft]]

