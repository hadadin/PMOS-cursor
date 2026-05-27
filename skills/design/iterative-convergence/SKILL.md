---
name: iterative-convergence
description: |
  Narrow many solution ideas to the right one through iterative testing and evaluation. Use a convergence funnel with cluster assessment, exploration prototyping, and validation testing to de-risk design decisions.
  TRIGGERS: Narrowing solutions after brainstorming, planning user tests for prototypes, evaluating design options, deciding which solution to build, exploration vs validation prototyping
topic: design
subtopic: convergence
output: Evaluation scorecards, prototype testing plans, synthesis reports with recommendations
kb-source: PM-Knowledge-Base/03-Design/iterative-convergence.md
---

# Iterative Convergence

> **One-liner**: Convergence narrows many solutions to the right one through testing, learning, and refining until the approach balances desirability, viability, and feasibility.

---

## When to Use

- After [[constrained-divergence]] to narrow 15-20 ideas to 1-2 finalists
- Planning exploratory prototyping to test which of 2-3 ideas users prefer
- Planning validation prototyping to confirm the design solves the problem
- Deciding which feature direction to commit engineering resources to

---

## Required Inputs

- **Clustered solutions** (from divergence phase)
- **Design principles** (from divergence phase)
- **Access to target users** (for testing)
- **Timeline** (weeks available for convergence)
- **Testing method preference** (remote, in-person, guerrilla, lab-based)

---

## The Framework: Convergence Funnel

```
Start: 15-20 solutions
       ↓
Level 1: Cluster Assessment
Eliminate non-viable → 5-8 remain
       ↓
Level 2: Intra-Cluster Assessment
Eliminate poor fit → 2-3 remain
       ↓
Exploration Prototype Testing
Test with users → 1-2 semifinalists
       ↓
Validation Prototype Testing
High-fidelity testing → 1 finalist
       ↓
Design Approval
Final refinement and stakeholder buy-in
```

---

## Level 1: Cluster Assessment (30 min)

Evaluate each cluster as a whole using cross-functional input.

### Assessment Criteria

For each cluster, score 1-5:

| Criterion | Question | Score |
|-----------|----------|-------|
| **Viability** | Does this cluster create business value? Solve the core problem? | 1-5 |
| **Desirability** | Would target users actually want this? Fit mental models? | 1-5 |
| **Feasibility** | Buildable in timeline? Major tech debt? | 1-5 |
| **Differentiation** | Does this differentiate from competitors? | 1-5 |
| **Risk** | What's the risk if this doesn't work? | High/Med/Low |

### Process

1. **Gather input** — PM, Designer, Engineer discuss each criterion
2. **Score independently** — Then discuss disagreements
3. **Note killer concerns** — Any red flags that eliminate the cluster?

### Example Assessment

```
CLUSTER A: In-context Help

Viability: 3/5
- Helps some users but doesn't fundamentally solve the problem
- Assumes users will read and apply hints
- Doesn't reduce complexity, just adds guidance

Desirability: 4/5
- Users mentioned wanting "hints" not full tutorial
- Fits mental model of "learn as I go"
- Risk: Users might ignore tooltips

Feasibility: 5/5
- Uses existing components
- Low technical complexity
- Could ship in 2 weeks

Differentiation: 2/5
- Every product has contextual help
- Not a differentiator
- Table stakes feature

Risk: Low
- If it doesn't work, we haven't invested much
- Can combine with other cluster

---

CLUSTER B: Guided Wizard

Viability: 4/5
- Directly addresses problem: Users don't know first steps
- Could increase activation rate significantly
- May improve retention by reducing overwhelming feeling

Desirability: 4/5
- Research showed users want "hand-holding" in first experience
- Mental model aligns with guided flow
- Risk: Could feel patronizing after first use

Feasibility: 3/5
- Requires new UI pattern (Wizard framework)
- Some technical work, 3-4 weeks
- Requires content (Copy for all steps)

Differentiation: 3/5
- Competitors have onboarding flows
- Could differentiate by quality/depth
- Not unique approach but execution matters

Risk: Medium
- Significant investment if it doesn't resonate
- Content creation is ongoing work
```

### Eliminating Clusters

Eliminate clusters that:
- Score consistently low across desirability/viability
- Have high feasibility cost relative to benefit
- Don't align with strategy
- Have "killer concerns" team can't accept

**Keep:** Clusters that score well or offer compelling tradeoff (High viability + feasible, for example)

---

## Level 2: Intra-Cluster Assessment (20 min)

For remaining clusters, evaluate individual solutions within the cluster.

### Assessment Process

For each solution, score:

| Criterion | Question | Notes |
|-----------|----------|-------|
| **Problem fit** | Does this solve the core problem? Or just part of it? | Some solutions partial |
| **User confidence** | Do we have evidence users want this? | From research or assumption? |
| **Comparative advantage** | Why this over other solution in cluster? | Speed? Quality? Appeal? |
| **Resource cost** | How much effort to prototype and test? | Estimate in hours/days |
| **Iteration potential** | If wrong, can we iterate? | Or dead end? |

### Ranking

Score each solution 1-5 on problem fit and user confidence. Rank by combined score + feasibility.

**Example:**
```
CLUSTER A Solutions (In-context help):

Solution A1 - Tooltips
- Problem fit: 3/5 (Helps but doesn't address overwhelm)
- User confidence: 3/5 (Users mentioned "hints" vaguely)
- Feasibility: 5/5 (2 days to prototype)
- Iteration potential: High (Easy to add/modify)
- Score: 3.5 | Risk: Low

Solution A2 - Sticky Help Panel
- Problem fit: 4/5 (Persistent, reduces overwhelm)
- User confidence: 4/5 (Users wanted guidance visible)
- Feasibility: 4/5 (3 days to prototype)
- Iteration potential: High (Easy to change content)
- Score: 4.0 | Risk: Low ← RECOMMEND

Solution A3 - Embedded Video
- Problem fit: 4/5 (Shows steps in context)
- User confidence: 3/5 (Assumed, not directly asked)
- Feasibility: 3/5 (5-7 days including video)
- Iteration potential: Medium (Can only iterate post-release)
- Score: 3.5 | Risk: Medium

RECOMMENDATION: Test Solution A2 (sticky panel)
```

---

## Exploration Prototype Testing

For 2-3 finalist solutions, build lightweight prototypes and test with users.

### Purpose

Answer: "Do users engage with this approach? Which resonates most?"

### Prototype Fidelity

**Exploration prototypes should be:**
- Low to medium fidelity (Sketch, Figma, simple HTML)
- NOT fully interactive (Just enough to convey idea)
- NOT polished (Rough is fine, focus is on concept)
- Testable (Users can interact with key flows)

**Examples:** Clickable Figma, HTML mockups, interactive wizard flow, video walkthrough

### Testing Setup

**Recruit:**
- 6-10 participants per solution
- Representative of target user
- Mix of power users and novices if applicable

**Timing:** 45-60 minute sessions, distributed over 3-5 days

### Testing Protocol

#### Part 1: Setup (5 min)
- Welcome; "This is very early, not final design"
- "There are no right or wrong answers"

#### Part 2: Introduce Concept (5-10 min)
- Show prototype
- Explain problem: "New users often don't know where to start"
- Show solution: "We're considering [approach]"
- Don't oversell

#### Part 3: Interaction (15-20 min)
- "Try using this. Walk me through what you'd do"
- Don't guide; let them figure it out
- If stuck after 30 seconds: "What would you do next?"
- Note where they struggle
- Pay attention to emotional reactions

#### Part 4: Guided Q&A (10-15 min)
- "What was your first impression?"
- "What worked well?"
- "What was confusing?"
- "Would you use something like this? Why/why not?"
- "Compared to [alternative], which appeals more?"
- "What would make this better?"

#### Part 5: Wrap-up (5 min)
- Thank them
- Reassure that rough prototype is intentional

---

### Synthesis: Exploration Testing

After 6-10 sessions, analyze what you learned.

**Output: One page per solution**

```
SOLUTION A2: Sticky Help Panel

What worked:
- Users immediately saw the help content
- 7/10 users clicked through all help sections
- Users appreciated "here when I need it" approach

What didn't work:
- 3/10 users initially didn't notice the panel (Visibility issue)
- Some felt it took up too much screen space
- One user thought it was an error message (Visual treatment unclear)

User quotes:
- "This helps me understand what I'm doing" (Positive)
- "I almost missed this thing on the side" (Visibility concern)
- "Better than asking for help" (Positive)

Iteration needed:
- Make panel more discoverable (Color? Animation?)
- Clarify that it's helpful, not an error
- Consider if panel should only show for new users

Recommendation:
✓ Move to validation prototype - strong user response
- Adjust visibility and visual treatment
- Test if always-visible or only-for-new-users
```

### Deciding: Which Solution to Advance?

**Advance if:**
- 60%+ of users engaged positively with approach
- No "killer concerns" that fundamentally break the concept
- Clear path to iteration
- Differentiates from current experience

**Test multiple if:**
- Two solutions had similar positive response
- Want high confidence in final choice
- Solutions have different tradeoff (speed vs comprehensiveness)

**Pivot if:**
- All solutions had weak response
- Users had consistent "killer concern"
- Better ideas emerged during testing

---

## Validation Prototype Testing

After exploration testing narrows to 1-2 finalists, build higher-fidelity prototype.

### Purpose

Confirm: "Does this actually solve the problem? Can users successfully navigate it? Are there usability issues?"

### Prototype Fidelity

**Validation prototypes should be:**
- Medium to high fidelity (Nearly final design)
- Fully interactive for primary flow
- Polished enough to feel real
- Cover primary path + 1-2 key alternatives

### Testing Setup

**Recruit:**
- 8-12 participants
- Specifically target user segment
- Recruit users who have experienced the problem
- Mix of tech comfort levels

**Timing:** 60-75 minute sessions, distributed over 1-2 weeks

### Testing Protocol

#### Part 1: Context & Briefing (5 min)
- "We're testing a feature we're close to shipping"
- "I'll ask you to try using it and think out loud"
- "This is nearly final but we'll iterate based on your feedback"

#### Part 2: Problem Reconfirmation (5 min)
- "Tell me about the last time you [experienced the problem]"
- "What did you do?"
- "How painful was it?"
- (Ensures they still have the problem being solved)

#### Part 3: Goal-Oriented Task (20-25 min)
- "I want you to [primary task related to solution]"
- Example: "Your goal is to complete your first project setup"
- Observe: Do they succeed? Where do they struggle?
- Think-aloud: "Talk me through what you're doing and why"
- Don't help unless completely stuck (After 30 sec, ask "What would you do next?")

#### Part 4: Observation of Design Issues (10-15 min)
- Ask about specific interactions that looked problematic
- "I noticed you hovered over this button. What were you expecting?"
- "Tell me about this error message - did it make sense?"

#### Part 5: Closing Q&A (5-10 min)
- "Compared to your current way, is this better?"
- "What would you change?"
- "Would you use this? How often?"
- "Any concerns?"

#### Part 6: Wrap-up (2-3 min)
- Thank them
- Assure feedback is valuable

---

### Synthesis: Validation Testing

After 8-12 sessions, create detailed synthesis report.

**Key outputs:**

1. **Task completion rate:** Did users successfully complete primary goal?
   - Target: 80%+ completion without significant help

2. **Design issues vs usability risks:**
   - **Design issues:** Problem with your implementation (Can be fixed)
   - **Usability risks:** Fundamental problem with approach (May require pivot)

3. **Quotes and observations:** Capture unexpected learnings

4. **Recommendation:** Go / Iterate / Pivot

**Example:**
```
VALIDATION TEST RESULTS: Sticky Help Panel

Task: Complete first project setup

Completion rate: 10/12 (83%)
- 2 users got stuck at "invite team members" step

Design issues (Fixable):
1. "Invite team" button unclear what it does
   - 7/12 users asked for clarification
   - Solution: Rename to "Add team members" or add tooltip

2. Help panel content too long
   - 4/12 users said "too much to read"
   - Solution: Condense to 3-4 bullet points, add "Learn more" link

3. Panel visibility initially low
   - 2/12 didn't notice panel until prompted
   - Solution: Add subtle animation on entry

Usability risks (Major):
1. New users can't distinguish help from main content
   - Users assumed panel was part of form
   - Might indicate fundamental issue with interaction model

Recommendation:
✓ Move to full implementation
- Fix top 2 design issues above
- Add toggle to hide help for power users
- Monitor usage: Are users engaging with help content?
```

---

### Deciding: Ready to Build?

**Go to full implementation if:**
- 75%+ task completion rate
- No major usability risks
- Users would actually use this
- Team confident in direction

**Return to testing if:**
- Multiple design issues need fixing
- Unclear if approach is right
- Want to compare to another solution

**Iterate before full build if:**
- Design issues exist but fixable
- Want to validate fixes work

---

## Output Template

```markdown
# Iterative Convergence: [Feature Name]

## Level 1: Cluster Assessment

| Cluster | Viability | Desirability | Feasibility | Risk | Keep? |
|---------|-----------|--------------|-------------|------|-------|
| Cluster A | [score] | [score] | [score] | [H/M/L] | [Yes/No] |
| Cluster B | [score] | [score] | [score] | [H/M/L] | [Yes/No] |
| Cluster C | [score] | [score] | [score] | [H/M/L] | [Yes/No] |

**Eliminated clusters:**
- [Cluster Z] - Why: [...]

**Kept clusters:** Cluster A, B

---

## Level 2: Intra-Cluster Assessment

### Cluster A Solutions

| Solution | Problem Fit | User Confidence | Feasibility | Iteration | Score | Recommend? |
|----------|-------------|-----------------|-------------|-----------|-------|------------|
| A1 | [score] | [score] | [score] | [High/Med/Low] | [avg] | [Yes/No] |
| A2 | [score] | [score] | [score] | [High/Med/Low] | [avg] | [Yes/No] |
| A3 | [score] | [score] | [score] | [High/Med/Low] | [avg] | [Yes/No] |

**Recommendation:** Test A2 (sticky panel)
- Best problem fit + user confidence
- Feasible to prototype quickly

### Cluster B Solutions
[Same structure]

---

## Exploration Prototype Testing Plan

**Solutions to test:** 2-3 finalist solutions
**Participants:** 6-10 per solution
**Timing:** 3-5 days
**Fidelity:** Low-medium (Figma clickable, simple HTML)

### Synthesis Results

#### Solution A2: Sticky Help Panel
✓ Advance to validation
- 70% positive engagement
- Clear path to fix visibility issue
- Users like "always there" approach

#### Solution B1: Guided Wizard
✗ Consider alternatives
- 50% positive, high risk perception
- Users worried about feeling patronized
- Content cost is high

---

## Validation Prototype Testing Plan

**Solution to validate:** A2 (Sticky Help Panel)
**Participants:** 8-12
**Timing:** 1-2 weeks
**Fidelity:** Medium-high (Nearly final design, fully interactive)

### Synthesis Results

**Task completion rate:** 83% (10/12)
- Target was 75%+, achieved

**Design issues (fixable):**
1. Button label unclear → Rename
2. Panel content too long → Condense
3. Panel visibility low → Add animation

**Usability risks (major):** None detected

**Recommendation:** ✓ GO TO IMPLEMENTATION
- Fix 3 design issues above
- Monitor engagement post-launch

---

## Next Steps

1. Address design issues (Designer, 2-3 days)
2. Schedule design approval review (All, this week)
3. Begin engineering kick-off (PM + Eng, next week)
```

---

## Visual Output

- **Cluster assessment scorecard** — Grid showing all 3 dimensions
- **Solution rankings** — Bar chart of problem fit vs user confidence
- **Exploration testing synthesis** — 1-page per solution with quotes
- **Validation testing report** — Task completion rate, design issues, recommendations

---

## Output Conventions

- Mark assumptions with ▲
- Mark risks with ⚠
- Include participant feedback as direct quotes (not paraphrased)
- Link to test recordings/notes
- End with: Next 2 Actions + Open Questions
- Include confidence level (High / Medium / Low) for recommendations
- Be specific about "design issues" vs "usability risks"

---

## Tips

- Exploration testing is learning, not validation
- Validation testing is confirming, not exploring
- 60%+ user engagement is good threshold for exploration
- 75%+ task completion is good threshold for validation
- "Killer concerns" (fundamental issues) might require returning to divergence
- Don't let nice-to-haves block shipping (Fix post-launch)

---

## Related Skills

→ [[constrained-divergence]] — Convergence starts after divergence
→ [[design-approval]] — After convergence, get stakeholder sign-off
