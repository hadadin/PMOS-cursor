---
name: discovery-opportunity-solution-tree
description: |
  Teresa Torres' Opportunity Solution Tree framework. Maps from desired outcomes to opportunities to solutions to experiments. Structured discovery method that keeps teams customer-focused and reduces risk through hypothesis testing.

  TRIGGERS: Use when structuring discovery for a validated opportunity, prioritizing solution candidates, designing experiments before full build, or maintaining living discovery trees across quarters.
topic: discovery
subtopic: validation
output: OST document, solution prioritization matrix, experiment designs, governance plan
kb-source: PM-Knowledge-Base/02-Discovery-Validation/opportunity-solution-tree.md
---

# Opportunity Solution Tree (Teresa Torres Framework)

> **One-liner**: Map from desired business/customer outcomes to opportunities to solutions to experiments using a visual tree structure that separates problems from solutions and enables rapid hypothesis testing.

---

## When to Use

- You have a validated opportunity and need to structure solution discovery
- Need to prioritize between multiple solution ideas
- Want to design small experiments before committing to full build
- Managing discovery continuously across product roadmap
- Align team on outcome before solution brainstorming
- Generate multiple solution approaches to same problem (avoid tunnel vision)

---

## Required Inputs

- **Desired business outcome**: Specific, measurable, time-bound (E.g., "Increase user retention by 10% in Q2")
- **Desired customer outcome**: Who benefits and how their life improves (E.g., "New users understand how to run their first workflow")
- **Target persona(s)/segment(s)**: Which user segments will benefit?
- **Known user opportunities/problems**: From customer research or interviews
- **Existing solutions/ideas**: What have you considered so far?
- **Constraints**: Tech, legal, brand, capacity limitations
- **Evidence/research links**: Where did learning come from?

---

## The Framework Structure

### Level 1: Desired Outcome

**Purpose**: Define the business goal you're trying to achieve.

**Characteristics**:
- Specific and measurable
- Time-bound (Quarter, year, etc.)
- Focused on business impact, not features
- Usually expressed as: "[Increase/Decrease] X by Y% in Z timeframe"

**Strong examples**:
- "Increase user retention by 10% in Q2"
- "Reduce churn for customers under $500 ARR from 5% to 2% in 6 months"
- "Increase feature adoption from 30% to 60% in 8 weeks"
- "Reduce time to first value for new users from 5 days to 2 days"

**Bad examples** (too vague):
- "Improve user experience"
- "Build better features"
- "Increase engagement"

**Why this matters**:
- Forces alignment on what success looks like
- Prevents solution-driven thinking ("Let's build X")
- Ensures all downstream work ladders to business goal

---

### Level 2: Opportunities

**Purpose**: Identify possible customer problems or behaviors that could enable the outcome.

**Characteristics**:
- Customer-focused (about user needs/problems, not features)
- Distinct from other opportunities
- Actionable (within your product's domain)
- **Never prescribing a solution**

**Strong examples** (for outcome: "Reduce churn for small teams"):
- "Users don't understand how to run their first workflow"
- "Users lack visibility into how teammates are using the product"
- "Small teams can't collaborate effectively on shared projects"
- "Users don't see ROI from their first week of usage"
- "Users find setup too complicated and give up"

**Bad examples** (prescribing solutions):
- "Add a collaboration feature" ← This is a solution
- "Build better onboarding" ← This is a solution
- "Create team dashboards" ← This is a solution

**The discipline**:
- Focus on "What are users experiencing?" not "What should we build?"
- Opportunity = customer problem/behavior, not feature
- Separate from solution entirely

**Process**:
1. Conduct customer research (Use [[customer-conversation]])
2. Synthesize problems users are experiencing (Use [[interview-synthesis]])
3. List all problems that, if solved, would help achieve outcome
4. Don't filter yet — get comprehensive list
5. Translate to opportunity statements (customer-centric phrasing)

**Output**: 5–10 opportunities under desired outcome

---

### Level 3: Solutions

**Purpose**: Specific features, changes, or approaches to address an opportunity.

**Characteristics**:
- Specific feature or change
- Addresses one or more opportunities
- Distinct from other solutions
- Feasible to build

**Examples** (for opportunity: "Teams lack visibility into shared work"):
- Solution 1: "Activity feed showing all team member actions in real-time"
- Solution 2: "Shared dashboard showing status of all projects"
- Solution 3: "Weekly digest email summarizing team activity"
- Solution 4: "In-context comments showing who's working on what"

**Why multiple solutions matter**:
- Different solutions appeal to different user types
- Cost/benefit varies by solution
- Multiple options increase chance of finding winner
- Helps avoid "tunnel vision" on one approach

**Process for each opportunity**:
1. Take top 3–5 opportunities (by user feedback, potential impact)
2. Brainstorm 3–4 different solution approaches per opportunity
3. Solutions can range from small feature to major redesign
4. Don't evaluate yet — just generate options
5. Ensure solutions are distinct (not just variations)

**Techniques**:
- "How might we..." questions
- Competitive analysis (How do others solve this?)
- User feedback (What did users suggest?)
- Divergent brainstorming (Crazy Eights method)

**Output**: 15–20 potential solutions across all opportunities

---

### Level 4: Experiments

**Purpose**: Small tests to validate that a solution actually solves the opportunity.

**Characteristics**:
- Minimal viable test (not full implementation)
- Clear success criteria
- Time-boxed (Usually 1–2 week build + test)
- Informs go/no-go decision

**Examples**:
- Prototype + user testing (Does feature appeal to users?)
- Landing page + email + conversion tracking (Would users adopt?)
- Minimal feature version + measurement (Do users engage?)
- A/B test (Which variant performs better?)

**Why this matters**:
- Validates assumption before large investment
- Reduces risk of building wrong thing
- Enables learning loop before committing

**Experiment design template**:
```
Hypothesis:
If we [implement solution], then [user behavior changes], because [theory]

Example:
If we show an interactive onboarding flow that walks new users through their first workflow,
then they will complete that workflow within first 2 days of signup,
because they'll understand the core steps and gain immediate value.

Test approach:
- Build interactive prototype (5 days)
- Recruit 20 new users (randomly assign 10 to control, 10 to test)
- Measure: % completing first workflow by day 2
- Success criteria: 70% of test group completes vs 40% of control

Timeline: 2 weeks total
```

---

## Building Your OST: 6-Phase Process

### Phase 1: Define Desired Outcome

**Process**:
1. Identify business goal (usually from strategy/OKRs)
2. Make it specific and measurable
3. Set timeframe
4. Align stakeholders on the goal

**Output**: One clear desired outcome statement at the top of tree

**Example**: "Increase weekly active usage by 25% among existing customers by end of Q2"

---

### Phase 2: Discover Opportunities

**Process**:
1. Conduct customer research (See [[customer-conversation]])
2. Synthesize problems users are experiencing (See [[interview-synthesis]])
3. List all problems that, if solved, would help achieve outcome
4. Don't filter yet — get comprehensive list
5. Translate to opportunity statements (customer-centric phrasing)

**Key discipline**:
- Focus on "What are users experiencing?" not "What should we build?"
- Opportunity = customer problem/behavior
- Separate from solution entirely

**Output**: 5–10 opportunities under desired outcome

**Example opportunities** (for "Increase weekly active usage"):
- "Users don't know what to do when they open the app"
- "Features they need are hard to discover"
- "Power users monopolize certain workflows"
- "Data is 2 days stale, making insights less useful"
- "Users don't see results from their work"

---

### Phase 3: Brainstorm Solutions for Top Opportunities

**Process**:
1. Take top 3–5 opportunities (by user feedback, potential impact)
2. For each opportunity, brainstorm 3–4 different solution approaches
3. Solutions can range from small feature to major redesign
4. Don't evaluate yet — just generate options
5. Ensure solutions are distinct (not just variations)

**Output**: 15–20 potential solutions across all opportunities

**Example solutions** (for opportunity: "Users don't know what to do"):
- Solution A: "Interactive onboarding flow with in-app guidance"
- Solution B: "Video tutorials linked from help menu"
- Solution C: "Contextual tooltips at point of need"
- Solution D: "Task-based templates that walk users through workflows"

---

### Phase 4: Prioritize Solutions

**Purpose**: Determine which solutions to test first.

**Prioritization criteria**:

| Criterion | What to evaluate |
|-----------|------------------|
| User impact | How many users affected? How severe is the problem? |
| Business impact | How much would fixing this move the needle on outcome? |
| Feasibility | How much effort to test/build? Is it technically possible? |
| User confidence | How confident are we users want this? (Based on research) |
| Strategic fit | Does it align with product strategy? |

**Process**:
1. For each solution, score 1–10 on each criterion
2. Weight criteria (If business impact matters more, weight higher)
3. Rank by weighted score
4. Discuss as team — does ranking feel right?

**Example scoring**:

| Solution | Impact | Feasibility | Confidence | Score |
|----------|--------|-------------|-----------|-------|
| Interactive onboarding | 8 | 7 | 9 | 8.0 |
| Video tutorials | 6 | 8 | 7 | 7.0 |
| Contextual tooltips | 5 | 9 | 6 | 6.7 |
| Task templates | 7 | 5 | 8 | 6.7 |

**Result**: Test interactive onboarding first.

---

### Phase 5: Design & Run Experiments

**Process**:
1. Define clear hypothesis: "If we [implement solution], then [user behavior changes], because [theory]"
2. Design minimal test (Prototype + user testing, or MVP feature with measurement)
3. Define success criteria (What result proves hypothesis?)
4. Run 1–2 week test
5. Measure and synthesize results
6. Decide: Keep exploring? Build full version? Test different solution?

---

### Phase 6: Iterate

Based on experiment results, you'll:
- **Validate**: If successful, move to full build
- **Pivot**: If partially successful, test different variant
- **Abandon**: If unsuccessful, move to next solution on priority list

**Key principle**: Each experiment informs next cycle, gradually reducing risk.

---

## Maintaining Your OST Over Time

### Living Document Approach

An OST isn't static. Update it as you learn.

**When to update**:
- After each round of experiments
- When desired outcome changes
- When new customer research reveals new opportunities
- Quarterly as part of strategy refresh

**What to track**:
- Mark solutions tested + results
- Archive solutions that didn't work (keep for reference)
- Add new opportunities as they emerge from research
- Update outcome if goal shifts

**Example evolution**:
```
Q1: Desired outcome = "Increase adoption"
- Tested: Onboarding flow (Success - moved needle 15%)
- Tested: Video tutorials (Moderate - 8% impact)
- In progress: Task templates

Q2: Desired outcome = "Increase activation" (More specific)
- Testing: Contextual tooltips (In progress)
- New opportunity: "Users lack templates for common workflows" (From support data)
- Archived: Video tutorials (Didn't drive usage)
```

### Governance & Cadence

**Discovery sync**: Weekly (15 min) — Share learnings, discuss surprises
**Prioritization review**: Monthly — Re-score opportunities as data emerges
**Experiment readout**: After each test — What did we learn? What's next?
**Tree snapshot**: Quarterly — Full refresh, update archival, capture learning

---

## Output Template

### OST Document (Markdown)

```markdown
# Opportunity Solution Tree
**Feature/Domain**: [What are we discovering?]
**Timeline**: Q[X] 2026
**Owner**: [PM/Team lead]

---

## OUTCOME
[Specific, measurable, time-bound business goal]

**Customer outcome**: [Who benefits and how?]
**Success metrics**: [Leading & lagging indicators]
**Timeline**: [When should we achieve this?]

---

## TOP OPPORTUNITIES

### Opportunity 1: [Problem Statement]
- **Evidence**: [Source, strength, %frequency]
- **User segment**: [Who experiences this?]
- **Impact if solved**: [How does this help outcome?]
- **Current workaround**: [What are users doing instead?]

### Opportunity 2: [Problem Statement]
[Similar structure]

---

## SOLUTION CANDIDATES

### For Opportunity 1:

| Solution | Description | Feasibility | User Confidence | Score |
|----------|-------------|-------------|-----------------|-------|
| Solution A | [Description] | [1-10] | [1-10] | [Weighted] |
| Solution B | [Description] | [1-10] | [1-10] | [Weighted] |
| Solution C | [Description] | [1-10] | [1-10] | [Weighted] |

**Selected for testing**: Solution A

---

## EXPERIMENTS IN PROGRESS

### Experiment 1: [Solution A testing]

**Hypothesis**:
If we [implement solution A], then [user behavior], because [theory]

**Test approach**:
- Design: [Prototype, MVP, A/B test?]
- Scope: [Sample size, duration, who]
- Success criteria: [What % improvement would prove hypothesis?]

**Timeline**: [Start date - End date]
**Owner**: [Who runs the test?]
**Status**: [In progress / Complete / TBD]

---

## RESULTS & LEARNING

### Completed Experiments

**Experiment 1: [Solution X]**
- Result: [Success / Partial / Failed]
- Learning: [What did we learn?]
- Next: [Full build / Pivot / Move to next solution]

---

## TREE SNAPSHOT (Current State)

```
Increase Weekly Active Usage 25%
                    |
        ____________|______________
       |              |              |
    Users don't    Features hard    Power users
    know what      to discover      monopolize
    to do                           workflows
       |              |              |
   INT Onb    Search   Smart    Share/
   Tut       Filter    Sort     Collab

Results: Onboarding +15%,
         Video +8%,
         Search TBD
```

---

## GOVERNANCE

**Discovery sync**: Weekly, Tuesday 10am
**Prioritization review**: 1st of each month
**Experiment readout**: After each test (async)
**Tree snapshot**: EOQ refresh
**Source of truth**: [Miro board / Notion / FigJam link]

---

## Next 2 Actions

1. [Action 1]
2. [Action 2]

## Open Questions

- [What we still need to learn]
- [Ambiguities to resolve]

## Known Assumptions ▲

- [Key assumptions driving the tree]
```

---

## Visual Output

**OST Tree Diagram**:
```
        Increase Weekly Active Usage 25%
                      |
        ______________|______________
       |              |              |
    Users don't    Features hard    Power users
    know what      to discover      monopolize
    to do                           workflows
       |              |              |
    SOL A1        SOL B1          SOL C1
    SOL A2        SOL B2          SOL C2
       |              |              |
    EXP 1         EXP 2           EXP 3
```

---

## Output Conventions

- Mark assumptions with ▲
- Keep opportunities problem-framed (no solution words)
- Cite evidence for each opportunity [source, strength]
- Score solutions with explicit criteria
- Document all experiments with If/Then/Because format
- End with: **Next 2 Actions** + **Open Questions** + **Known Assumptions**

---

## Common Mistakes to Avoid

### 1. Confusing Opportunity with Solution
"Build onboarding flow" is not an opportunity (it's a solution).
"Users struggle with first workflow" is an opportunity.

**How to catch it**: Ask "Is this describing a customer problem or describing what we build?"

### 2. Creating Too Many Opportunities
More than 8–10 opportunities at top level becomes unmanageable.

**How to handle it**: Group related opportunities. If you have 15, you probably have 4–5 core clusters.

### 3. Jumping to Solutions Before Understanding Opportunities
You already know the solution you want to build.

**How to avoid it**: Commit to discovering opportunities first, with zero solutions in mind.

### 4. Not Actually Running Experiments
Building full features without testing first.

**How to avoid it**: Mandate that experiments happen before greenlight for full build.

### 5. Abandoning After One Test
One failed experiment doesn't mean the opportunity isn't real.

**How to handle it**: Test different solutions for same opportunity before moving on.

---

## Related Frameworks

- [[customer-conversation]] — How to discover opportunities
- [[interview-synthesis]] — How to synthesize customer research
- [[opportunity-validation]] — Validation framework that uses OST
- [[rice-scoring]] — Prioritizing across OST solutions

---

**Last Updated**: 2026-03-29
**Status**: Active
