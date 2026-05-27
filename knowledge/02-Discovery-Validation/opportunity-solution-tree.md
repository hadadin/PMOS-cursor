---
tags: [discovery, strategy, frameworks, prioritization]
sources: [Frameworks - Teresa Torres: Opportunity Solution Trees]
created: 2026-03-28
aliases: ["the opportunity solution tree separates outcomes from opportunities from solutions"]
---

# Opportunity Solution Tree (OST)

The Opportunity Solution Tree is a structured approach to discovering solutions to business problems. It keeps teams customer-focused by forcing explicit separation between desired outcomes, opportunities, and solutions.

## Core Structure

An OST has four levels, each building on the previous:

```
                    Desired Outcome
                           |
                    (What do we want?)
                           |
        Opportunities (What could enable this?)
         |          |              |
         O1         O2             O3
         |          |              |
      Solutions  Solutions      Solutions
      |  |  |    |  |  |        |  |  |
      S1 S2 S3   S4 S5 S6       S7 S8 S9
         |
    Experiments
    (How do we test?)
```

### Level 1: Desired Outcome
**The business goal you're trying to achieve**

A clearly defined business metric or outcome that the team wants to improve.

**Characteristics:**
- Specific and measurable
- Time-bound (Quarter, year, etc.)
- Focused on business impact, not features
- Usually expressed as: "[Increase/Decrease] X by Y% in Z timeframe"

**Examples:**
- "Increase user retention by 10% in Q2"
- "Reduce churn rate for customers under $500 ARR from 5% to 2% in 6 months"
- "Increase feature adoption from 30% to 60% in 8 weeks"
- "Reduce time to first value for new users from 5 days to 2 days"

**Bad examples (too vague):**
- "Improve user experience"
- "Build better features"
- "Increase engagement"

**Why this matters:**
- Forces alignment on what success looks like
- Prevents solution-driven thinking ("Let's build X")
- Ensures all downstream work ladders to business goal

---

### Level 2: Opportunities
**Possible customer problems or behaviors that could enable the desired outcome**

Opportunities are NOT solutions. They are customer-centric statements about what could change.

**Characteristics:**
- Customer-focused (about user needs/problems, not features)
- Distinct from other opportunities
- Actionable (within your product's domain)
- Not prescribing a solution

**Examples (for outcome: "Reduce churn for small teams"):**
- "Users don't understand how to run their first workflow"
- "Users lack visibility into how teammates are using the product"
- "Small teams can't collaborate effectively on shared projects"
- "Users don't see ROI from their first week of usage"
- "Users find setup too complicated and give up"

**Bad examples (prescribing solutions):**
- "Add a collaboration feature" (This is a solution)
- "Build better onboarding" (This is a solution, not an opportunity)
- "Create team dashboards" (This is a solution)

**Good examples (describing customer reality):**
- "Teams lack visibility into shared work"
- "New users don't understand key concepts"
- "Individuals in teams work in isolation"

**Why this matters:**
- Separates problem-finding from solution-inventing
- Prevents groupthink around one solution
- Opens space for multiple solution approaches to same problem
- Keeps focus on user needs

---

### Level 3: Solutions
**Specific features, changes, or approaches to address an opportunity**

Solutions are the "what we build" level. For each opportunity, you generate multiple solution possibilities.

**Characteristics:**
- Specific feature or change
- Addresses one or more opportunities
- Distinct from other solutions
- Feasible to build

**Examples (for opportunity: "Teams lack visibility into shared work"):**
- Solution 1: "Activity feed showing all team member actions in real-time"
- Solution 2: "Shared dashboard showing status of all projects"
- Solution 3: "Weekly digest email summarizing team activity"
- Solution 4: "In-context comments showing who's working on what"

**Why multiple solutions matter:**
- Different solutions appeal to different user types
- Cost/benefit varies by solution
- Multiple options increase chance of finding winner
- Helps you avoid "tunnel vision" on one approach

---

### Level 4: Experiments
**Small tests to validate that a solution actually solves the opportunity**

Once you've prioritized a solution, you design small experiments to test if it works before committing to full build.

**Characteristics:**
- Minimal viable test (not full implementation)
- Clear success criteria
- Time-boxed (Usually 1-2 week build + test)
- Informs go/no-go decision

**Examples:**
- Prototype + user testing (Does feature appeal to users?)
- Landing page + email + conversion tracking (Would users adopt?)
- Minimal feature version + measurement (Do users engage?)
- A/B test (Which variant performs better?)

**Why this matters:**
- Validates assumption before large investment
- Reduces risk of building wrong thing
- Enables learning loop before committing

---

## Building Your OST: Step-by-Step Process

### Phase 1: Define Desired Outcome

Start with what success looks like.

**Process:**
1. Identify business goal (usually from strategy/OKRs)
2. Make it specific and measurable
3. Set timeframe
4. Align stakeholders on the goal

**Output:**
One clear desired outcome statement at the top of tree.

**Example:**
"Increase weekly active usage by 25% among existing customers by end of Q2"

---

### Phase 2: Discover Opportunities

Identify all possible customer-centric problems that could enable the outcome.

**Process:**
1. Conduct customer research (See [[customer-conversations]])
2. Synthesize problems users are experiencing (See [[interview-synthesis]])
3. List all problems that, if solved, would help achieve outcome
4. Don't filter yet - get comprehensive list
5. Translate to opportunity statements (customer-centric phrasing)

**Key discipline:**
- Focus on "What are users experiencing?" not "What should we build?"
- Opportunity = customer problem/behavior
- Separate from solution entirely

**Output:**
5-10 opportunities under desired outcome.

**Example opportunities (for "Increase weekly active usage"):**
- "Users don't know what to do when they open the app"
- "Features they need are hard to discover"
- "Power users monopolize certain workflows"
- "Data is 2 days stale, making insights less useful"
- "Users don't see results from their work"

---

### Phase 3: Brainstorm Solutions for Top Opportunities

For each opportunity, generate multiple solution approaches.

**Process:**
1. Take top 3-5 opportunities (by user feedback, potential impact)
2. For each opportunity, brainstorm 3-4 different solution approaches
3. Solutions can range from small feature to major redesign
4. Don't evaluate yet - just generate options
5. Ensure solutions are distinct (Not just variations on one idea)

**Techniques:**
- "How might we..." questions
- Competitive analysis (How do others solve this?)
- User feedback (What did users suggest?)
- Divergent brainstorming (Crazy Eights method)

**Output:**
15-20 potential solutions across all opportunities.

**Example solutions (for opportunity: "Users don't know what to do"):**
- Solution A: "Interactive onboarding flow with in-app guidance"
- Solution B: "Video tutorials linked from help menu"
- Solution C: "Contextual tooltips at point of need"
- Solution D: "Task-based templates that walk users through workflows"

---

### Phase 4: Prioritize Solutions

Not all solutions are equally valuable. Prioritize which to test first.

**Prioritization criteria:**

| Criterion | What to evaluate |
|-----------|------------------|
| User impact | How many users affected? How severe is the problem? |
| Business impact | How much would fixing this move the needle on outcome? |
| Feasibility | How much effort to test/build? Is it technically possible? |
| User confidence | How confident are we users want this? (Based on research) |
| Strategic fit | Does it align with product strategy? |

**Prioritization process:**
1. For each solution, score 1-10 on each criterion
2. Weight criteria (If business impact matters more, weight higher)
3. Rank by weighted score
4. Discuss as team - does ranking feel right?

**Example scoring:**

| Solution | Impact | Feasibility | Confidence | Score |
|----------|--------|-------------|-----------|-------|
| Interactive onboarding | 8 | 7 | 9 | 8.0 |
| Video tutorials | 6 | 8 | 7 | 7.0 |
| Contextual tooltips | 5 | 9 | 6 | 6.7 |
| Task templates | 7 | 5 | 8 | 6.7 |

**Result:** Test interactive onboarding first.

---

### Phase 5: Design & Run Experiments

Once you've prioritized a solution, design a small experiment.

**Process:**
1. Define clear hypothesis: "If we [implement solution], then [user behavior changes], because [theory]"
2. Design minimal test (Prototype + user testing, or MVP feature with measurement)
3. Define success criteria (What result proves hypothesis?)
4. Run 1-2 week test
5. Measure and synthesize results
6. Decide: Keep exploring? Build full version? Test different solution?

**Example experiment design:**

```
Hypothesis:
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

### Phase 6: Iterate

Based on experiment results, you'll:
- **Validate**: If successful, move to full build
- **Pivot**: If partially successful, test different variant
- **Abandon**: If unsuccessful, move to next solution on priority list

**Key principle:** Each experiment informs next cycle, gradually reducing risk.

---

## Maintaining Your OST Over Time

### Living Document

An OST isn't static. Update it as you learn.

**When to update:**
- After each round of experiments
- When desired outcome changes
- When new customer research reveals new opportunities
- Quarterly as part of strategy refresh

**What to track:**
- Mark solutions tested + results
- Archive solutions that didn't work (but keep for reference)
- Add new opportunities as they emerge from research
- Update outcome if goal shifts

**Example evolution:**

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

---

## Benefits of OST Approach

### 1. Alignment
Forces entire team to agree on what you're trying to achieve before discussing solutions.

### 2. Customer-Centric Thinking
Opportunity level keeps focus on user needs, not your pet features.

### 3. Structured Discovery
Systematic way to move from problem to solution, ensuring nothing is missed.

### 4. Reduced Risk
Testing solutions before full build saves time and resources.

### 5. Clear Prioritization
Explicit framework for which problems to solve first.

### 6. Reduced Scope Creep
By separating outcome → opportunities → solutions, easier to say no to unrelated requests.

---

## Common Mistakes

### Mistake 1: Confusing Opportunity with Solution
"Build onboarding flow" is not an opportunity (it's a solution).
"Users struggle with first workflow" is an opportunity.

**How to catch it:** Ask "Is this describing a customer problem or describing what we build?"

### Mistake 2: Creating Too Many Opportunities
More than 8-10 opportunities at top level becomes unmanageable.

**How to handle it:** Group related opportunities. If you have 15 opportunities, you probably have 4-5 core clusters.

### Mistake 3: Jumping to Solutions Before Understanding Opportunities
You already know the solution you want to build.

**How to avoid it:** Commit to discovering opportunities first, with zero solutions in mind.

### Mistake 4: Not Actually Running Experiments
Building full features without testing first.

**How to avoid it:** Mandate that experiments happen before greenlight for full build.

### Mistake 5: Abandoning After One Test
One failed experiment doesn't mean the opportunity isn't real.

**How to handle it:** Test different solutions for same opportunity before moving on.

---

## Template: OST Summary

```
DESIRED OUTCOME
===============
[Specific, measurable, time-bound outcome]

TOP OPPORTUNITIES
=================
1. [Opportunity A] - [Affects X% of users, high severity]
2. [Opportunity B] - [Affects Y% of users, medium severity]
3. [Opportunity C] - [Affects Z% of users, lower severity]

PRIORITIZED SOLUTIONS (By opportunity)
======================================
Opportunity A:
- Solution A1 (Priority: High - Score 8.2)
- Solution A2 (Priority: Medium - Score 7.1)

Opportunity B:
- Solution B1 (Priority: High - Score 7.8)

EXPERIMENTS IN PROGRESS
=======================
1. Test Solution A1 (Interactive onboarding) - Week 1-2 of March
   Success criteria: 70% complete first workflow by day 2

RESULTS & LEARNING
==================
- Tested: [Solution] - Result: [Outcome]
- Learning: [What we learned]
- Next: [What we're testing next]
```

---

## Visual OST Example

```
        Increase Weekly Active Usage 25%
                      |
        ______________|______________
       |              |              |
    Users don't    Features hard    Power users
    know what      to discover      monopolize
    to do                           workflows
       |              |              |
   INT    Video    Search   Smart    Share/
   Onb    Tut      Filter   Sort     Collab

       Results: Onboarding +15%,
                Video +8%,
                Search TBD
```

---

**Last updated**: 2026-03-28
**Related documents**:
- [[opportunity-validation]] - Validation framework
- [[customer-conversations]] - How to discover opportunities
- [[interview-synthesis]] - How to synthesize customer research
- [[constrained-divergence]] - Taking top solutions to design phase

## Related

→ [[knowledge/graph/product-craft/_moc-product-craft|Product Craft]]
