---
name: decision-hill
description: |
  Visualize the "hill" users must climb to take action. Height = friction. Pull = motivation.
  Helps PMs and stakeholders understand why conversion is stuck and which levers to pull.
  TRIGGERS: When explaining to stakeholders why conversion is low, comparing multiple solutions, or redesigning a critical decision point.
topic: psychology
subtopic: decisions
output: Decision Hill Analysis artifact with visual metaphor, friction/pull inventory, and solution options
kb-source:
  - PM-Knowledge-Base/09-User-Psychology/decision-hill.md
---

# Decision Hill: Visualizing Friction vs Motivation

> **One-liner**: Map friction (hill height) and pull (motivation) to diagnose why users aren't converting, then decide whether to lower the hill or increase the pull.

---

## When to Use

- **You need to explain to stakeholders** why conversion is stuck (visual metaphor is more intuitive than spreadsheets)
- **Comparing multiple solution options** (reduce friction vs increase motivation vs both)
- **Designing a key user decision** (free → paid, adopt feature, complete signup)
- **Stuck on a single metric** and need to drill into root causes
- **Want a mental model that's easy to present** to engineering and design teams

---

## Required Inputs

- **Key user decision** (what pivotal moment are you optimizing?)
- **Current conversion rate** (what % complete this action?)
- **User research** (what have users said about this decision? objections? fears?)
- **Competitive context** (what alternatives do they have?)
- **Time frame** (how long do they have to decide?)

---

## The Framework

### The Metaphor: The Hill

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

**What this means:**
- **Height of the hill** = friction (how much effort/friction is required?)
- **Pull from the other side** = perceived value + motivation (why should they climb?)
- **User climbs when**: Pull > Height (motivation > friction)
- **User doesn't climb when**: Pull < Height (motivation < friction)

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

### Step 1: Map the Decision

Define the exact moment users decide.

**Questions to answer:**
- What is the user deciding? (Free → Paid? Adopt feature? Complete signup?)
- What % currently complete this action? (baseline)
- What % should complete it? (target)
- How much time do they have to decide?

**Example:** "Free user deciding whether to upgrade to Pro plan"
- Current conversion: 5% of free users upgrade within 6 months
- Target: 15% within 6 months
- Time frame: User has 6 months from signup to decide

### Step 2: Inventory the Friction (Height of the Hill)

**Physical Friction** (tangible barriers):

| Friction Type | Example | Height Contribution |
|---|---|---|
| Steps required | 5-step signup flow | ++++ (tall) |
| Form fields | Asking for credit card, address, phone | ++ to +++  |
| Account creation required | Must create account before trying | ++ |
| Payment information | Must enter payment method | +++ |
| Commitment | Yearly subscription vs monthly | ++ |
| Complexity | Complex onboarding, steep learning curve | +++ |

**Cognitive Friction** (mental effort):

| Friction Type | Example | Height Contribution |
|---|---|---|
| Unclear value | "Better features" vs "Save 5 hours/week" | +++ |
| Too many options | 10 pricing tiers to choose from | ++ |
| Jargon | Feature names user doesn't understand | + to ++ |
| Risk perception | "Will this actually work for my team?" | ++ |
| Switching cost | "Will it disrupt our current workflow?" | ++ |

**Scoring the hill:**
- Calculate total friction from all barriers
- Low friction hill: Minimal steps, clear value, low risk
- Medium friction hill: Some barriers, moderate complexity
- High friction hill: Many barriers, unclear value, high perceived risk

**User quote to validate:**
- "It seems like a lot of work..."
- "I don't understand what this does..."
- "What if it doesn't work for us?"

### Step 3: Inventory the Pull (Motivation)

**What's pulling users toward the action?**

#### 1. Perceived Value
How clear is the benefit?

| Pull Type | Example | Strength |
|---|---|---|
| Specific outcome | "Save 5 hours/week" | Strong |
| Relative to cost | "ROI: $500/month" | Strong |
| Social proof | "50K+ teams use this" | Medium |
| Proof points | Case study, testimonial | Medium |
| Vague benefit | "Better workflow" | Weak |
| Hidden benefit | Value not shown | Weak |

#### 2. Emotional Appeal
Does it feel good?

| Pull Type | Example | Strength |
|---|---|---|
| Urgency/scarcity | "Only 3 spots left" | Strong |
| Achievement language | "Join successful teams" | Medium |
| Identity/aspiration | "Level up your career" | Medium |
| Social proof | "Join 10,000+ users" | Medium |
| Status | "Exclusive Pro membership" | Medium |
| No urgency | "Try whenever you're ready" | Weak |

#### 3. Risk Reversal
How safe does it feel?

| Pull Type | Example | Strength |
|---|---|---|
| Money-back guarantee | "30 days, full refund, no questions" | Strong |
| Free trial | "Try 14 days, no credit card" | Strong |
| Easy cancelation | "Cancel anytime, no penalty" | Medium |
| No trial | "You must buy before trying" | Weak |
| Risky | "Non-refundable annual commitment" | Weak |

**Scoring the pull:**
- Strong pull: Clear value, emotional appeal, low perceived risk
- Medium pull: Some value, some emotional appeal, some risk
- Weak pull: Unclear value, no urgency, high perceived risk

**User quote to validate:**
- "I see the value, but..."
- "Seems interesting, but I'm not sure..."
- "I would never pay that much..."

### Step 4: Compare Current Hill to Target

**Current hill analysis:**

```
Baseline: "Free user deciding to upgrade"

FRICTION (hill height):
- 5 steps to upgrade: 20 points
- Must enter credit card: 15 points
- Annual commitment feels risky: 10 points
- Feature names are confusing: 5 points
Total friction: 50 points (TALL HILL)

PULL (motivation):
- ROI is clear ("Save 5 hrs/week"): 20 points
- Social proof ("50K users"): 15 points
- No free trial to reduce risk: 0 points (friction!)
- No urgency messaging: 0 points
Total pull: 35 points (WEAK PULL)

NET: Friction (50) > Pull (35) = -15 point gap
User doesn't climb. Conversion: 5%
```

### Step 5: Design Solutions

**Three options to move the hill:**

#### Option A: Reduce Friction (Lower the Hill)

**How**: Remove or simplify barriers

**Tactics:**
1. Simplify signup (2 steps instead of 5)
2. Offer free trial (removes payment friction)
3. Monthly option (reduces commitment friction)
4. Simplify language (reduce cognitive friction)
5. Make clear value prop (addresses unclear value)

**Example changes:**
```
Before: 5-step signup → After: 2-step signup (Sign up → Payment)
Before: Annual only → After: Monthly + Annual options
Before: "Advanced workflows" → After: "Save 5 hours/week on integrations"
Before: No trial → After: "Try free for 14 days"
```

**Expected impact**: Reduce friction from 50 to 25 points. Conversion: 15%

#### Option B: Increase Pull (Strengthen Motivation)

**How**: Enhance value, add urgency, reduce risk perception

**Tactics:**
1. Add specific ROI ("Save $50K/year")
2. Add urgency ("50 spots left")
3. Add social proof ("Used by Acme, Zendesk, Slack")
4. Add guarantee ("30-day money-back guarantee")
5. Add testimonial ("Saved us 20 hours/week — CEO, TechCorp")

**Example changes:**
```
Before: "Save time" → After: "Save 5 hours/week = $250/month in team time"
Before: "Try now" → After: "Join 50K+ teams. 30-day free trial, no card required"
Before: No proof → After: "Acme Corp increased productivity 23% in month 1"
```

**Expected impact**: Increase pull from 35 to 60 points. Conversion: 20%

#### Option C: Integrated Approach (Do Both)

**How**: Lower the hill AND increase the pull

**Tactics:**
- Reduce friction: Free trial (removes payment barrier), 2-step signup, monthly option
- Increase pull: Specific ROI, social proof, urgency, guarantee

**Example changes:**
```
Reduce friction from 50 → 25 points
Increase pull from 35 → 60 points
Net: Friction (25) < Pull (60) = +35 point advantage
Expected conversion: 40%
```

### Step 6: Estimate Impact

For each option, estimate the conversion lift:

```
Baseline: 5% conversion
Target: 15% conversion (3x improvement)

Option A (Reduce friction):
- Remove 5-step signup: -15 points
- Offer free trial: -15 points
- Monthly option: -5 points
- Total reduction: -35 points (from 50 to 15)
- New friction score: 15/35 pull ratio = Slightly positive
- Expected conversion: 12% (2.4x improvement) ← Good but not quite there

Option B (Increase pull):
- Specific ROI: +15 points
- Social proof: +15 points
- Urgency: +10 points
- Total increase: +40 points (from 35 to 75)
- But friction still at 50 (tall hill)
- New 50/75 ratio = Pull stronger, but hill still tall
- Expected conversion: 18% (3.6x improvement) ← Good!

Option C (Do both):
- Reduce friction to 25 (from 50)
- Increase pull to 70 (from 35)
- New ratio: 25/70 = Much easier climb with strong motivation
- Expected conversion: 35-40% (7-8x improvement) ← Best!
```

### Step 7: Recommend Path Forward

**Decision framework:**

| Situation | Recommendation | Why |
|---|---|---|
| **Tall hill, weak pull** | Do both (A+B) | User sees climb AND destination worth it |
| **Short hill, strong pull** | Maintain | You're winning. Iterate to keep improving |
| **Tall hill, strong pull** | Reduce friction (A) | User wants it, but barrier too high |
| **Short hill, weak pull** | Increase pull (B) | Friction isn't the problem; motivation is |

**For this example:**
```
Current state: Tall hill (50 friction), weak pull (35 motivation)
Recommendation: Do both (Option C)
Rationale:
- Users want the value, but barriers prevent them
- Free trial alone won't work (still confusing, still 5 steps)
- Social proof alone won't work (still have to overcome friction)
- But combining: simpler flow + urgency + proof = 3x improvement possible

Quick wins (implement first):
1. Offer 14-day free trial (removes payment friction)
2. Add "Join 50K+ teams" social proof (adds pull)
→ Expected lift: +4% (from 5% to 9%)

Medium effort (implement second):
3. Reduce signup to 2 steps
4. Add specific ROI ("Save 5 hours/week")
→ Expected lift: +6% (from 9% to 15%)

Longer term:
5. Add testimonials and case studies
→ Expected lift: +15% (from 15% to 30%+)
```

---

## Output Template

```markdown
# Decision Hill Analysis: [Decision]

## 1. Decision Context
**The Decision**: [What is the user deciding?]
**Current conversion**: X%
**Target conversion**: Y%
**Time frame**: [How long do they have to decide?]
**User research findings**: [Key objections, fears, hopes from user interviews]

## 2. Friction Inventory (What's stopping them?)
- Friction 1: [Type and description] - Severity: High/Med/Low
  - Example user quote: "[What did users say about this?]"
  - Psychological barrier: [What psych principle is this tapping into?]
  - Impact on decision: [How much does this affect conversion? X%]

- Friction 2: [Type and description] - Severity: High/Med/Low
  - Example user quote: "[What did users say about this?]"
  - Psychological barrier: [What psych principle?]
  - Impact on decision: [X%]

- Friction 3: [Type and description] - Severity: High/Med/Low
  - Example user quote: "[What did users say about this?]"
  - Psychological barrier: [What psych principle?]
  - Impact on decision: [X%]

**Total Friction Score**: [Sum of severity scores, or scoring system you used]

## 3. Pull/Motivation Inventory (What's drawing them in?)
- Pull 1: [Type and description] - Strength: Strong/Medium/Weak
  - Example user quote: "[What did users say about this?]"
  - Psychological driver: [What psych principle is this tapping into?]
  - Effectiveness: [How much does this actually drive conversion? X%]

- Pull 2: [Type and description] - Strength: Strong/Medium/Weak
  - Example user quote: "[What did users say about this?]"
  - Psychological driver: [What psych principle?]
  - Effectiveness: [X%]

- Pull 3: [Type and description] - Strength: Strong/Medium/Weak
  - Example user quote: "[What did users say about this?]"
  - Psychological driver: [What psych principle?]
  - Effectiveness: [X%]

**Total Pull Score**: [Sum of strength scores]

## 4. Decision Hill Visual Description

Current State (Hill too tall, pull too weak):
```
         TALL HILL /        User sees climb
               /            and destination
             /              not worth it
           /
         __/    ← Weak pull
```

With Pull Increase:
```
        TALL /         Stronger pull helps,
             /          but hill still tall
           /
         __/   ← Stronger pull
```

With Friction Reduction:
```
       SHORT /         Easier climb,
           /           weak motivation
         /
       __/   ← Still weak pull
```

With Both:
```
      SHORT /    Easy climb +
           /     strong pull
         /       = Easy win!
       __/   ← Strong pull
```

## 5. Solution Strategy

### Option A: Reduce Friction (Remove Barriers)
- Action 1: [Remove friction 1] → Expected impact: X%
- Action 2: [Remove friction 2] → Expected impact: X%
- Combined impact: [Total estimated lift]

### Option B: Increase Pull (Strengthen Motivation)
- Action 1: [Strengthen pull 1] → Expected impact: X%
- Action 2: [Strengthen pull 2] → Expected impact: X%
- Combined impact: [Total estimated lift]

### Option C: Integrated Approach (Do Both)
- Reduce: [Top friction to remove]
- Increase: [Top pull to strengthen]
- Combined impact: [Total estimated lift, likely 2-3x better than A or B alone]

## 6. Recommended Path Forward
**Focus on**: Option A / B / C and why
**Rationale**: [Why is this the best approach given your constraints?]

**Quick wins** (Implement immediately):
- [What can you do in 1-2 weeks?]

**Longer term** (Implement in 1-2 months):
- [What takes more work but has bigger impact?]

## 7. Success Metrics & Measurement
- **Primary metric**: Conversion rate at this decision point
- **Decision hill indicators**:
  - Friction signals: Drop-off rate, form abandonment rate, support tickets
  - Pull signals: Click-through on value prop, testimonial engagement, time spent reviewing
- **A/B test plan**: Which intervention to test first? What's the success threshold?

## Risks & Open Questions
- ▲ [Assumption about friction or pull]
- [Risk]: Mitigation?

## Next 2 Actions
1. [Action]: Test one quick win (friction reduction or pull increase) and measure conversion lift
2. [Action]: Gather additional user research to validate assumptions about major friction/pull points
```

---

## Visual Output

Create a simple visualization of the decision hill:

```
Current Hill (Baseline: 5% conversion)
         _____ ← Peak = Conversion
        /      \
       / 50pts  \ 35pts pull ← Can't climb
      /friction  \
     /__________\

↓ With friction reduction (Option A)
         _____ ← Peak = Conversion
        /      \
       / 15pts  \ 35pts pull ← Getting easier
      /friction  \
     /__________\

↓ With pull increase (Option B)
         _____ ← Peak = Conversion
        /      \
       / 50pts  \ 70pts pull ← Worth it, but tall
      /friction  \
     /__________\

↓ With both (Option C): RECOMMENDED
       __  ← Peak = Conversion
      /  \
     / 25 \ 70pts pull ← Easy climb!
    /pts   \
   /______ \
```

---

## Output Conventions

- **Mark assumptions with ▲** (e.g., "▲ Assuming payment friction is the main barrier")
- **Ground in user research** (use actual quotes, not assumptions)
- **Be specific about friction and pull** (not "improve value," but "add ROI calculator showing $50K/year savings")
- **Estimate impact ranges** (not 7% exactly, but "5-10% lift")
- **End with**: Open Questions + Next 2 Actions
- **Confidence level**: High / Medium / Low

---

## Related Skills
- [[elmr-analysis]] — ELMR force audit (emotion, logic, motivation, reward)
- [[friction-audit]] — Step-by-step friction and motivation scoring
- [[psych-framework]] — Deeper psychological framework overview

