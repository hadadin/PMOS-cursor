---
name: friction-audit
description: |
  Psychologically-informed friction and motivation audit of a user flow. Uses "Fuel Tank" metaphor to diagnose where users drop off.
  Scores each step for physical and cognitive friction, motivation, and motivation balance to find optimization targets.
  TRIGGERS: When users are dropping off in a flow, redesigning critical paths, or need to identify bottlenecks.
topic: psychology
subtopic: friction
output: Flow Friction Audit artifact with step-by-step scoring, bottleneck diagnosis, and quick wins
kb-source:
  - PM-Knowledge-Base/09-User-Psychology/psych-framework.md
---

# Flow Friction Audit: The Psychology Fuel Tank

> **One-liner**: Map physical and cognitive friction plus motivation at every step to diagnose where users drop off, then prioritize friction removal.

---

## When to Use

- **Users are dropping off** at a specific step in a critical flow (signup, onboarding, purchase)
- **You need to understand why**, not just the conversion rate
- **A/B testing isn't revealing enough**—you need a diagnostic lens
- **Redesigning a flow** and want to ensure you're removing actual barriers, not guessing
- **Comparing optimization options** (reduce friction vs increase motivation)

---

## Required Inputs

- **Flow description** (what is the user trying to achieve?)
- **Screenshots or wireframes** of each step
- **Conversion data by step** (where do users drop off?)
- **User research** (what have users said about this flow? pain points? confusion?)
- **Target segment** (who are you optimizing for? new users? power users? enterprise?)

---

## The Framework

### Core Mental Model: Psychology as a Fuel Tank

Think of user motivation like a fuel tank filling and draining as they move through a flow.

```
Motivation Tank (empty to full)
[████░░░░░░] 40% full

Friction drains the tank.
Motivation fills the tank.
If empty before reaching value, user drops off.
If full when reaching value, user converts.
```

**Example journey:**
```
1. User lands on page
   Tank: 60% (some initial curiosity)
2. See complex form
   Tank: 40% (friction drains 20%)
3. See social proof "50K+ users"
   Tank: 55% (motivation fills 15%)
4. See required account creation
   Tank: 35% (friction drains 20%)
5. Account created, see welcome reward
   Tank: 70% (motivation fills 35%)
6. First feature shows immediate value
   Tank: 95% (motivation fills 25%)
7. Returns next day (converted!)
```

### Step 1: Define the Flow

**Map each step** the user must take from goal to value.

**Example**: "Complete first purchase"
- Step 1: Land on product page
- Step 2: Click "Get Started"
- Step 3: Enter email
- Step 4: Enter password
- Step 5: Verify email (check inbox, click link)
- Step 6: Create profile
- Step 7: Choose plan
- Step 8: Enter payment info
- Step 9: Make purchase
- Success: First purchase complete

**For each step, capture:**
- What must the user do?
- What's the current drop-off rate? (% who move to next step)
- Any user research about this step?

### Step 2: Audit Friction (The Drains)

**Two types of friction:**

#### Physical Friction
Tangible, measurable barriers.

**Scoring guide:**
- **1 form field** = ~5-10% tank drain
- **Each additional step** = ~10-15% drain
- **Each additional click** = ~3-5% drain
- **Email verification required** = ~15-20% drain
- **1 second slower load time** = ~7% drain

**Examples to audit at each step:**
- Form fields (how many? are they all required?)
- Steps to complete action (can you combine steps?)
- Clicks needed (can you reduce?)
- Load time
- Required actions (can any be optional or deferred?)

#### Cognitive Friction
Mental effort required.

**Scoring guide:**
- **Unclear instructions** = ~10-20% tank drain
- **Confusing form labels or jargon** = ~10-20% drain
- **Too many choices (10+)** = ~30-50% drain
- **Need to read docs or tutorials to understand** = ~50%+ drain
- **Non-obvious next step** = ~10-15% drain

**Examples to audit at each step:**
- Is it clear what the user should do?
- Are field labels obvious? (or jargon-heavy?)
- Is there guidance on why we're asking?
- Are there too many options?
- Is the path to the next step obvious?

### Step 3: Audit Motivation (The Fills)

**Three types of motivation:**

#### 1. Specific Benefit or Value
What's the user gaining at this moment?

**Scoring guide:**
- **Clear, specific outcome** ("Save 5 hours/week") = ~20% tank fill
- **Vague benefit** ("Better workflow") = ~5% fill
- **Social proof** ("50K+ users") = ~15% fill
- **Achievement/milestone** ("You're 50% done") = ~20% fill

#### 2. Emotional Appeal
Does this feel good right now?

**Scoring guide:**
- **Urgency/scarcity** ("Only 3 spots left") = ~20% fill
- **Achievement language** ("You're almost there!") = ~15% fill
- **Visual design quality** (premium vs cheap-looking) = ~10% fill
- **Trust signals** (testimonials, logos, awards) = ~15% fill
- **Aspirational messaging** ("Join successful teams") = ~15% fill

#### 3. Progress Visibility
Can the user see they're making progress?

**Scoring guide:**
- **Progress bar** (visual of completion) = ~15% fill
- **Milestone celebration** (checkmark, "Next step") = ~10% fill
- **Clear next step** ("You're 50% done. Next: verify email") = ~15% fill

### Step 4: Score Each Step

For each step, create a scorecard:

```
Step 1: Enter Email

PHYSICAL FRICTION
- 1 form field (small): -5%
- Clear label ("Email"): 0%
- Quick to complete: 0%
Subtotal: -5% (low friction)

COGNITIVE FRICTION
- Clear label: 0%
- Purpose obvious: 0%
- Guidance on why: +5% (we explained it helps)
Subtotal: -5% (low friction)

MOTIVATION FILL
- Benefit unclear ("Set up your account"): +5%
- Social proof: +10% ("Join 50K+ users")
- Urgency: 0%
- Progress visibility: 0%
Subtotal: +15% (moderate motivation)

FRICTION SCORE: Low (-10%)
MOTIVATION SCORE: Medium (+15%)
NET BALANCE: +5% (motivation > friction)
COMPLETION RATE: 80% (2 out of 10 drop here)

DIAGNOSIS:
This step is OK—net balance is positive.
But 20% drop suggests some friction remains.
Possible issue: Users might not understand why we need email.
Or: Friction of entering data + thinking about password next step.
```

### Step 5: Identify Bottlenecks

A bottleneck is a step where **friction > motivation** (net balance is negative).

**Example:**
```
Step 5: Verify Email

FRICTION
- Physical: Must leave app, find email, click link: -25%
- Cognitive: Users unsure if verification happened: -10%
Subtotal: -35%

MOTIVATION
- Progress: Can't see next step until done: 0%
- Value: Still haven't seen the product: 0%
- Urgency: None (can do later): 0%
Subtotal: 0%

FRICTION SCORE: High (-35%)
MOTIVATION SCORE: None (0%)
NET BALANCE: -35% (friction > motivation)
COMPLETION RATE: 30% (7 out of 10 drop here)

→ BOTTLENECK IDENTIFIED
This is where users quit. High friction + no motivation = guaranteed drop-off.
```

### Step 6: Diagnose Root Causes

For each bottleneck, ask:

1. **Why is friction so high?**
   - Physical: Too many steps? Confusing flow?
   - Cognitive: Jargon? Unclear why we're asking?

2. **Why is motivation so low?**
   - No value shown yet
   - No progress visibility
   - No emotional appeal

3. **How much does this step impact conversion?**
   - If 70% of people drop here, this is critical
   - If 5% drop here, lower priority

### Step 7: Design Prioritized Interventions

**Principle: Remove highest-friction steps first. Then add motivation.**

**By impact level:**

#### Quick Wins (High impact, low effort)
Examples:
- Skip email verification (move to optional step later)
- Remove 1-2 unnecessary form fields
- Simplify language (remove jargon)
- Add one-word explanation ("Why: Helps us personalize your experience")
- Add progress bar ("Step 2 of 5")

Expected lift: ~5-15 percentage points per intervention

#### Medium Effort
Examples:
- Combine two steps into one
- Add guided workflow (highlight next button)
- Add specific outcome ("You'll save 5 hours/week")
- Simplify password requirements

Expected lift: ~10-25 percentage points

#### Larger Redesigns
Examples:
- Fundamentally change flow (e.g., signup → activation → onboarding)
- Build new feature (e.g., OAuth login to eliminate form)
- Add progressive profiling (ask for data over time, not upfront)

Expected lift: ~20-50 percentage points (but requires more work)

---

## Output Template

```markdown
# Flow Friction Audit: [Flow Name]

## 1. Flow Overview
**User Goal**: [What is the user trying to achieve?]
**Key Steps**: [Step 1] → [Step 2] → [Step 3] → Success
**Current Conversion**: X% (baseline)
**Baseline Drop-off**: Biggest drop at Step Y (Z% drop)

## 2. Step-by-Step Analysis

### Step 1: [Step Name, e.g., "Enter Email"]
**User Mindset**: [What is user thinking/feeling at this point?]

**Physical Friction**:
- [Barrier type]: [Description] (Severity: High/Med/Low, Drain: X%)
- [Barrier type]: [Description]

**Cognitive Friction**:
- [Barrier type]: [Description] (Severity: High/Med/Low, Drain: X%)
- [Barrier type]: [Description]

**Motivation Factors**:
- [Factor]: [Description] (Fill: X%)
- [Factor]: [Description]

**Scores**:
- Friction Score: X/10 (0=none, 10=extreme)
- Motivation Score: X/10 (0=none, 10=strong)
- Net Psychology Balance: Motivation - Friction = Y
- Completion Rate: Z% (% who move to next step)

**Diagnosis**: [Why do they drop off? What's missing?]

### Step 2: [Step Name, e.g., "Verify Email"]
[Same structure as above]

### Step 3: [Step Name]
[Same structure as above]

[Continue for all steps]

## 3. Friction Inventory (Ranked by Impact)
1. [Friction type and step] - Severity: High/Med/Low - Impact on conversion: X%
2. [Friction type and step] - Severity: High/Med/Low - Impact on conversion: X%
3. [Friction type and step] - Severity: High/Med/Low - Impact on conversion: X%

## 4. Motivation Inventory (Ranked by Strength)
1. [Motivation and step] - Strength: Strong/Medium/Weak - Current effectiveness: Doing well/Neutral/Not working
2. [Motivation and step] - Strength: Strong/Medium/Weak - Current effectiveness: Doing well/Neutral/Not working

## 5. Bottleneck Analysis
**Lowest net balance step**: Step X ([Step Name])
- Friction: -Y% (too high)
- Motivation: +Z% (too low)
- Net: -W% (friction > motivation)
- Drop-off rate: Q%
- **This is the priority target for optimization**

## 6. Prioritized Interventions

### Quick Wins (Implement first)
- [Friction to remove] at [Step] → Expected lift: X%
- [Motivation to enhance] at [Step] → Expected lift: X%

### Medium Effort (Implement second)
- [Friction to remove] at [Step] → Expected lift: X%
- [Motivation to enhance] at [Step] → Expected lift: X%

### Larger Redesigns (Implement third)
- [Fundamental change] → Expected impact: Significant

## 7. Recommended Copy & UX Patterns
- At [Step], say/show [psychological element] to address [friction/boost motivation]
- Example: "Show [user benefit] before asking for [friction action]"

## 8. Expected Impact & Success Metrics
- **Baseline conversion**: X%
- **After quick wins**: Expected Y% (lift: +Z%)
- **After all interventions**: Expected A% (lift: +B%)
- **Success metric**: Conversion rate at each step; average time per step; drop-off rate

## Risks & Open Questions
- ▲ [Assumption or unknown]
- [Risk 1]: Mitigation?

## Next 2 Actions
1. [Action]: Implement one quick win (easiest friction removal) and measure impact
2. [Action]: Validate assumptions with user research (interviews or usability testing)
```

---

## Visual Output

Create a visualization showing friction and motivation at each step:

```
Step 1: Email      [████░░░] 40% | [████████░] 80% | Net: +40%
Step 2: Password   [████░░░] 40% | [███░░░░░░] 30% | Net: -10%
Step 3: Verify     [████████] 80% | [░░░░░░░░░] 0%  | Net: -80% ← BOTTLENECK
Step 4: Profile    [███░░░░] 30% | [██████░░░] 60% | Net: +30%
Step 5: Payment    [██░░░░░] 20% | [████░░░░░] 40% | Net: +20%

Legend: [Friction] | [Motivation] | Net Balance
Red/Bottom = Priority target
```

---

## Output Conventions

- **Mark assumptions with ▲** (e.g., "▲ Assuming users value time savings over effort")
- **Be specific about interventions** (not "reduce friction," but "remove email verification, move to optional step")
- **Connect to user research** (what did users actually say about this step?)
- **Estimate impact clearly** (e.g., "Removing email verification estimated to add +15% completion")
- **End with**: Open Questions + Next 2 Actions
- **Confidence level**: High / Medium / Low

---

## Common Patterns

**Pattern 1: High friction, low motivation**
- **Root cause**: User hasn't seen value yet
- **Solution**: Show value BEFORE asking for friction (reorder steps or add messaging)

**Pattern 2: Low friction, low motivation**
- **Root cause**: Value proposition is weak
- **Solution**: Strengthen benefit or show progress

**Pattern 3: High friction, high motivation**
- **Root cause**: User wants it but barrier is too tall
- **Solution**: Reduce friction (users are willing to try)

---

## Related Skills
- [[elmr-analysis]] — ELMR force audit (emotion, logic, motivation, reward)
- [[decision-hill]] — Visualizing friction vs pull as hill-climbing
- [[psych-framework]] — Deeper psychological framework overview

