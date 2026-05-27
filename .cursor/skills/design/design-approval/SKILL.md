---
name: design-approval
description: |
  Prepare a design approval presentation and gathering structured stakeholder feedback before engineering commitment. Present design principles, validation evidence, and handle disagreements using testing data as the arbiter.
  TRIGGERS: Getting design sign-off, preparing design review, design stakeholder meeting, design approval, handling design feedback, cross-functional design alignment
topic: design
subtopic: approval
output: Approval presentation slides, feedback categorization, decision documentation
kb-source: PM-Knowledge-Base/03-Design/design-approval.md
---

# Design Approval

> **One-liner**: Design approval validates the approach before engineering commitment and gathers structured feedback for refinement.

---

## When to Use

- After [[iterative-convergence]] testing to get stakeholder sign-off before engineering commits
- Getting buy-in from leadership, design, and engineering on final direction
- Surfacing risks and open questions before full build
- Gathering feedback that can be incorporated during detailed spec phase

---

## Required Inputs

- **Tested designs** (high-fidelity mocks, interactive prototype, or Figma)
- **Test results** (completion rates, user quotes, design issues found)
- **Design principles** (from divergence phase)
- **Approvers list** (Product Lead, Design Lead, Engineering Lead, Data Lead, etc.)
- **Timeline** (when do we need approval?)

---

## The Framework

### Why Design Approval Matters

**Without it:**
- Leadership surprises during final review ("Why didn't we consider X?")
- Misalignment on design direction leads to rework
- Engineering builds version leaders don't want
- Team loses confidence in process

**With it:**
- Leadership aligned before engineering commitment
- Feedback incorporated early (Lower rework cost)
- Design stands up to scrutiny
- Team has executive cover for decisions

---

## Who Needs to Approve?

Different approvers, different interests:

| Approver | Primary Interest | Key Questions |
|----------|-----------------|----------------|
| **Product Lead/VP** | Does it advance strategy? | Does this ladder to goals? Consistent with roadmap? |
| **Design Lead** | Is it well-designed? Consistent? | Does it follow design system? Is UX solid? |
| **Engineering Lead** | Is it buildable? | Do we have capacity? Technical concerns? |
| **Data/Analytics Lead** | Can we measure it? | Can we track success? What data do we need? |
| **Customer/Sales Lead** | Do customers want it? | Will this help sales? Does it address complaints? |

**Meeting structure:**
- Single meeting with all approvers (45-60 min)
- PM leads, Designer presents, others ask questions
- Async approval optional for those who attended

---

## The Approval Presentation (20-25 min)

### Structure

#### Opening (2-3 min): Problem & Opportunity

"Here's what we're proposing and why it matters"

**What to say:**
- Problem statement: "Customers are struggling with X"
- Opportunity: "If we solve X, it would improve Y metric"
- Solution direction: "We're proposing Z approach"
- Why now: "Market timing, strategy alignment, team capacity"

**Example:**
"New customers are overwhelmed during onboarding and 40% abandon before first task. We've validated that a guided setup flow would help 8/10 users complete setup. We're proposing an interactive wizard that walks new users through first 5 steps, which we've tested and refined. This directly supports our activation goal."

---

#### Feature Summary (5-7 min): What It Is

"Here's what the feature is and who it's for"

**What to cover:**

1. **Target user:** Who specifically benefits? (New users? Small teams? Power users?)
2. **Problem solved:** What specific problem? (Be concrete, not vague)
3. **How it works:**
   - Walk through primary user flow (3-4 key screens)
   - Explain core interactions
   - Show how it fits in existing product
4. **Scope:** What's in scope? What's explicitly out?
5. **Phase 1 vs future:** What's this release? What's later?

**Visual approach:**
- Show 3-5 key screens in sequence
- Use live prototype if possible (Interactive > Static)
- Narrate the flow: "User lands here → sees this → clicks here → completes flow"
- Have backup slides for questions

**Example narrative:**
"When a new user signs up and logs in for the first time, instead of landing on blank workspace, they see a welcome card that asks 'What do you want to accomplish?' with 3 options: start a project, create a task, import data. Whichever they pick, we guide them through 5 concrete steps to get to their first success moment. Each step explains what they're doing and why it matters."

---

#### Design Principles (3-5 min): How We Approached This

"Here's how we approached this"

**What to explain:**
- Design principles that guided the solution (From [[constrained-divergence]])
- Why we rejected alternatives
- How we balanced tradeoffs

**Example principles:**
1. "Guide without overwhelming" — One clear path, hide advanced options
2. "Celebrate success" — Show what they accomplished after first 5 steps
3. "Reuse existing components" — Leverage design system, no new patterns

**Why this matters:**
- Shows thinking, not arbitrary decisions
- Gives context for feedback ("Does this align with our principles?")
- Explains rationale (Easier to defend against concerns)

---

#### Validation Evidence (3-5 min): Why We're Confident

"Here's why we're confident this works"

**What to share:**
- Test results: "We tested with X users, Y% successfully completed tasks"
- User feedback: Direct quotes showing demand
- Competitive perspective: How do others solve this?
- Metrics impact: "This should improve activation by X%"

**Example evidence:**
- "We tested with 10 new users. 8/10 completed their first task without help. Users said: 'I knew exactly what to do' and 'This saved me from giving up'"
- "Competitors have similar flows. We differentiate on X"
- "We estimate this will move 30% of users from 'abandoned' to 'activated' in first 7 days"

**Be honest about limitations:**
- "We tested with English-language users, need to validate localization"
- "Sample size was small, but clear pattern emerged"
- "This solves onboarding problem but retention requires different work"

---

#### Approval Ask (1-2 min): What We're Asking For

"Here's what we're asking for"

**What to ask:**
1. "Can we move forward with full implementation?"
2. "Any concerns or design feedback?"
3. "What success looks like: We'll measure X. If we see Y improvement, we'll expand to Z"

**Acknowledge possible tweaks:**
- "We expect refinements based on your feedback. This is 80% final, not 100%."
- "Post-launch, we'll iterate based on real usage data"

---

## Gathering Structured Feedback (20-35 min)

Don't just ask "Do you have feedback?" — guide the feedback discussion.

### Three Categories of Feedback

#### 1. Problem-Solution Fit (5 min)
"Does this actually solve the identified problem?"

**Questions to ask:**
- "Do you think this solves the problem we identified?"
- "Is there a part of the problem we're missing?"
- "Would you prioritize this differently if you were the customer?"
- "Are we solving this for the right user or should we focus elsewhere?"

**What you want to hear:**
- "Yes, this addresses the core issue"
- "I'd test if this improves the metric we care about"
- "This is aligned with what customers told us"

**Red flags:**
- "I don't think this solves the real problem"
- "Customers need X, not this"
- "We should wait for Y before doing this"

---

#### 2. Solution-Product Fit (5 min)
"Does this design work within our product and consistent with our brand?"

**Questions to ask:**
- "Does this feel consistent with the rest of the product?"
- "Does this follow our design system and principles?"
- "Are there patterns we've established that we should apply here?"
- "Does this feel aligned with our brand/voice?"
- "Could we simplify this further?"

**What you want to hear:**
- "This feels like it belongs in the product"
- "Design is clean and follows our principles"
- "Good use of existing patterns"

**Red flags:**
- "This feels like it was designed for a different product"
- "We've solved similar problems differently, inconsistent"
- "Too complex for the problem"
- "Doesn't match our brand voice/visual style"

---

#### 3. Subjective / Gut Reactions (5 min)
"What's your instinctive reaction?"

**Questions to ask:**
- "What's your gut reaction to this approach?"
- "Is there anything that doesn't feel right?"
- "If you saw this in the wild, would you be impressed?"
- "Any concerns about how customers will react?"

**What you want to hear:**
- "I'm excited about this"
- "This feels like a strong direction"
- "I think customers will love this"

**Red flags:**
- "Feels safe but not exciting"
- "Something doesn't feel right, but I can't put my finger on it"
- "This seems incremental"

**How to respond to gut concerns:**
- Don't dismiss: "Tell me more about that concern"
- Dig deeper: "What would feel right instead?"
- Note for iteration: "Let's think about that and come back"

---

## Categorizing Feedback

As you gather feedback, categorize by urgency:

### Urgent Feedback
Must fix before shipping. Indicates fundamental issue.

**Examples:**
- "This doesn't solve the problem we're trying to solve"
- "This violates our design system"
- "Customers told us they want X and we're not doing it"
- "This will break existing workflows"

**Response:**
- Pause launch if possible
- Return to design
- Address and bring back to approvers

### Important Feedback
Should address but doesn't block shipping. Improves solution.

**Examples:**
- "Should we also consider Y for completeness?"
- "This seems complex, can we simplify?"
- "Have we thought about accessibility?"
- "What about mobile experience?"

**Response:**
- Document in PRD as "future phase"
- Or iterate quickly and bring back
- Or track for post-launch improvement

### Nice-to-Have Feedback
Helpful but not required. Polish and refinement.

**Examples:**
- "Could the copy be friendlier?"
- "Love the direction, just small wording suggestion"
- "Consider animation when revealing the next step"

**Response:**
- Incorporate if time allows
- Otherwise, track for post-launch iteration
- Don't let these block approval

---

## Handling Disagreement

When approvers disagree on feedback:

### If Disagreement is About Execution
"Should the button say 'Start' or 'Begin'?"

**How to handle:**
- Designer makes judgment call (It's their job)
- Document decision, move on
- Can iterate post-launch

### If Disagreement is About Direction
"Should we build a wizard or tooltips?"

**How to handle:**
- Note that you tested (And had results)
- "We tested wizard approach with 10 users, 8/10 completed task"
- If approver wants different direction: "What data would convince you?"
- If testing says one thing but leader wants other: Escalate to highest level

**Example conversation:**
```
Leader: "I don't think a wizard is the right approach. Users know our product, they'll find ways to use it."

PM: "We tested with new users and 8/10 abandoned before trying anything. The wizard got 80% to complete first task."

Leader: "But your testers might not be representative."

PM: "Fair point. What would convince you the wizard is right? More test participants? Different user type? We could run another test."

Leader: "Let's validate with power users too. If power users also have better completion, I'm convinced."
```

---

## Approval Meeting Template

### Pre-Meeting (1-2 days before)
- Share design deck (10 slides: Context, Problem, Solution, Testing, Design Principles, 3 key screens, Metrics, Competitive Context, FAQ, Ask)
- Invite approvers to review async if they want pre-meeting familiarity
- "Let's discuss this tomorrow at 10am"

### Meeting Agenda (45 minutes)

| Time | Activity | Owner |
|------|----------|-------|
| 0-5 min | Opening: Problem + Solution thesis | PM |
| 5-15 min | Feature walkthrough (live prototype or screens) | Designer |
| 15-20 min | Design principles + testing evidence | PM |
| 20-35 min | Q&A and feedback (3 feedback categories) | All |
| 35-45 min | Address concerns, get final buy-in, document next steps | PM |

### Post-Meeting (same day)
- Send summary email:
  - Decision: Approved / Approved with changes / Not approved
  - Key feedback addressed / Incorporated
  - Next steps and timeline
  - "Any additional thoughts, reply here"

---

## Iteration After Approval

Approval doesn't mean "ship as-is". It means "approved direction, expect minor refinement".

### Typical Iteration Loop

1. **Get approval** (Design direction approved)
2. **Detailed spec** (PM + Designer build detailed spec/PRD)
3. **Design refinement** (Address "important" feedback in specs)
4. **Kick-off review** (Brief engineering on design)
5. **Build**
6. **QA/Design review** (Catch discrepancies)
7. **Launch**

### What Requires Re-approval?

**If you find during detailed spec:**
- "We need to reduce scope significantly" → Brief approvers
- "We should add a major feature we discussed" → Brief approvers
- "We're discovering this is much harder than expected" → Brief approvers

**If you notice during build:**
- Small copy changes → No re-approval needed
- Button placement adjusted slightly → No re-approval needed
- Rethinking core interaction flow → Back to design review

---

## Output Template

```markdown
# Design Approval: [Feature Name]

## Approval Decision
- **Status**: Approved / Approved with changes / Not approved
- **Date**: [YYYY-MM-DD]
- **Approvers**: [Product Lead, Design Lead, Engineering Lead, Data Lead]

---

## Feedback Summary

### Urgent Feedback
None

### Important Feedback (Address in next iteration)
1. [Feedback 1]
   - Approver: [Name]
   - Status: Will address in PRD by [date]

2. [Feedback 2]
   - Approver: [Name]
   - Status: Will address in detailed spec by [date]

### Nice-to-Have Feedback (Post-launch)
1. [Feedback 1]
   - Approver: [Name]
   - Status: Tracked for post-launch iteration

---

## Validation Evidence Referenced
- Test results: 8/10 users completed primary task
- User quote: "I knew exactly what to do"
- Metric impact: 30% improvement in activation estimated
- Competitive context: [Competitors] have similar approaches

---

## Design Principles Endorsed
1. "Guide without overwhelming"
2. "Celebrate success"
3. "Reuse existing components"

---

## Next Steps
1. Address important feedback in detailed spec (PM + Designer, by [date])
2. Engineering kick-off review (All, by [date])
3. Begin development phase 1 (Eng, by [date])

---

## Open Questions
- [List any unanswered items from feedback discussion]

---

## Sign-off
- **Product Lead**: [Name] ✓ Approved
- **Design Lead**: [Name] ✓ Approved
- **Engineering Lead**: [Name] ✓ Approved
- **Data Lead**: [Name] ✓ Approved
```

---

## Visual Output

- **Approval presentation deck** — 10 slides (Context, Problem, Solution, Testing, Principles, Screens, Metrics, Competitors, FAQ, Ask)
- **Feedback summary** — Categorized by urgent/important/nice-to-have
- **Approval sign-off** — Document with all approvers and dates

---

## Output Conventions

- Mark assumptions with ▲
- Mark risks with ⚠
- Include direct user quotes from testing (not paraphrased)
- Be honest about limitations and gaps
- Use testing data as the arbiter in disagreements
- End with: Next 2 Actions + Open Questions
- Document all feedback and how it was addressed

---

## Tips

- Use testing data to defend design choices
- If leadership wants something data contradicts, ask: "What would convince you?" and offer to test
- Don't let "nice-to-have" feedback block approval
- Acknowledge all feedback; document it even if you don't implement immediately
- Approval is for direction, not pixel-perfection
- Plan for iteration; this is 80% final, not 100%

---

## Related Skills

→ [[iterative-convergence]] — Test before approval presentation
→ [[prd]] — After approval, write full PRD for engineering
