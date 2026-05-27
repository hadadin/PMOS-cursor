---
name: constrained-divergence
description: |
  Brainstorm feature ideas using Reforge constrained divergence framework. Define desirability, viability, and feasibility constraints upfront, then generate "How Might We" questions and solution clusters to explore only viable ideas.
  TRIGGERS: Brainstorming sessions, HMW prompts, ideation workshops, constraining the solution space, feature brainstorms, design workshops
topic: design
subtopic: ideation
output: Design principles, constraint set, HMW prompts, idea clusters with scoring
kb-source: PM-Knowledge-Base/03-Design/constrained-divergence.md
---

# Constrained Divergence

> **One-liner**: Divergence without constraints is chaos; with constraints, you channel creativity toward viable solutions.

---

## When to Use

- Kicking off ideation for a feature to ensure creative thinking stays grounded in reality
- Running a brainstorming workshop with cross-functional team
- Trying to reduce brainstorming waste (too many impossible ideas consuming time)

---

## Required Inputs

- **Problem statement**: What user pain are we addressing? Current state?
- **Constraint sources**: Strategy (OKRs), user research, technical capacity, timeline
- **Participants**: Who's in the room? Roles?
- **Success metric(s)**: What are we trying to move? (retention %, activation rate, revenue, etc.)
- **Timeline**: How much time do we have to brainstorm and decide?

---

## The Framework

### Step 1: Gather Constraints (30 min)

With research, strategy, and engineering leads, define constraints across three categories:

#### Desirability Constraints (User Value)
- What do users actually need? Does it fit their mental model?
- Questions to answer:
  - Is this core to our product or differentiation?
  - Does it solve the real problem users have? (From research)
  - Does it match how users think about the problem?
  - Is it for the right user segment?

**Output**: 3-5 desirability constraints in plain language
- Example: "Feature must work for non-technical users without training"

#### Viability Constraints (Business Value)
- Does this align with strategy and create measurable business value?
- Questions to answer:
  - Does this ladder to strategic goals?
  - What's the business impact? (Who benefits? How much?)
  - Is this a monetization opportunity?
  - Is the market ready for this?

**Output**: 3-5 viability constraints
- Example: "Feature must increase retention by at least 5%"

#### Feasibility Constraints (Build Ability)
- Can we actually build this with available resources?
- Questions to answer:
  - Can we build this in our target timeframe?
  - Do we have engineers with the right skills?
  - Does our architecture support this or add debt?
  - What infrastructure or third-party dependencies are needed?

**Output**: 3-5 feasibility constraints
- Example: "Feature must build with existing team (no hiring)"

---

### Step 2: Synthesize into Design Principles (15 min)

Before brainstorming, translate constraints into 2-3 memorable design principles.

**Process:**
1. Identify overlap (Do constraints point the same direction?)
2. Synthesize into clear statements (Not academic, memorable)
3. Share with team (Ensure everyone has same frame)

**Example:**
```
Constraints:
- Users overwhelmed by feature set; don't know where to start
- Goal is increase activation (new users completing first workflow)
- Must build in 4 weeks with current team

Design Principles:
1. "Guide, don't overwhelm"
   (User sees only what they need at the right time)
2. "One happy path for new users"
   (Linear, guided, no optionality)
3. "Reuse existing components"
   (No new frontend patterns)
```

---

### Step 3: Frame "How Might We" Questions (15 min)

Structure brainstorming around the opportunity and constraints.

**Format:**
"How might we [opportunity] while [constraint 1] and [constraint 2]?"

**Examples:**
- "How might we help new users complete their first workflow while only requiring 2 minutes of setup and without overwhelming them with options?"
- "How might we reduce manual data entry while working with all major systems and not adding operational burden?"

---

### Step 4: Generate Solution Ideas (45-60 min)

Use one or more ideation techniques:

#### Technique 1: Crazy Eights
- Quick ideation for high volume
- 8 sections of paper, 1 minute per section, 8 different solutions
- Sketches, not writing
- Goal: Divergence, not refinement

#### Technique 2: Competitive Inspiration
- How do 3-4 competitors solve this within similar constraints?
- Adapt their approach for your constraints
- Combine/remix ideas
- Identify where you differentiate

#### Technique 3: Customer Request Mining
- Review support tickets, interviews, feedback
- Extract solution ideas customers mentioned
- Expand on customer ideas with your constraints
- Validate if customer needs match constraint criteria

#### Technique 4: Design Pattern Reuse
- Identify constraint categories
- Look for design patterns that address similar constraints
- Apply pattern in your context

**Target output:** 15-20 solution ideas distributed across the team

---

### Step 5: Cluster Solutions by Surface Area (30 min)

Group ideas by how much they change the product:

**Clustering dimensions:**
- **By user type affected**: New users vs existing vs power users
- **By interaction/flow**: Main workflow vs settings; single feature vs system-wide
- **By information architecture**: Adds new section vs modifies existing; changes nav vs views
- **By scope**: Small UI tweak vs major redesign; incremental vs foundational

**Output:** 3-5 clusters with solutions grouped

**Example:**
```
Opportunity: Help new users complete first workflow

Cluster A: In-context help
- Contextual tooltips, sticky panel, embedded video
- Main workflow, small scope, low risk

Cluster B: Guided flow
- Walkthrough modal, interactive wizard
- New user flow, medium-large scope, medium risk

Cluster C: Simplified UI
- Task templates, smart defaults, learning mode
- Main workflow, small-medium scope, low risk
```

---

### Step 6: Feasibility Check with Engineering (20 min)

After clustering, validate with engineering. Don't wait until detailed design.

**What to ask:**
- "Which of these clusters is simplest?"
- "Are there hidden infrastructure costs?"
- "What would we need to refactor to support X?"
- "Any approaches that are obviously impossible?"

**Document:**
- Time estimates per cluster
- Technical concerns
- Dependencies
- Technical debt risks

---

## Output Template

```markdown
# Constrained Divergence: [Feature Name]

## Design Principles (from constraints)

1. [Principle 1] (desirability focus)
   - Why: [...]

2. [Principle 2] (viability focus)
   - Why: [...]

3. [Principle 3] (feasibility focus)
   - Why: [...]

---

## Constraint Set

### Desirability
- [Constraint 1]
- [Constraint 2]
- [Constraint 3]

### Viability
- [Constraint 1]
- [Constraint 2]
- [Constraint 3]

### Feasibility
- [Constraint 1]
- [Constraint 2]
- [Constraint 3]

---

## "How Might We" Questions

- How might we [opportunity] while [constraint 1] and [constraint 2]?
- How might we [opportunity] while [constraint 1] and [constraint 3]?

---

## Idea Clusters & Scoring

| Cluster | Solutions | Viability | Desirability | Feasibility | Risk | Front-runner? |
|---------|-----------|-----------|--------------|-------------|------|---------------|
| Cluster A | List 1-3 solutions | 1-5 | 1-5 | 1-5 | High/Med/Low | Yes/No |
| Cluster B | List 1-3 solutions | 1-5 | 1-5 | 1-5 | High/Med/Low | Yes/No |
| Cluster C | List 1-3 solutions | 1-5 | 1-5 | 1-5 | High/Med/Low | Yes/No |

---

## Feasibility Assessment

### Cluster A Assessment
- Time estimate: [X days/weeks]
- Technical concerns: [None / Minor / Significant]
- Dependencies: [List]
- Technical debt: [Low / Medium / High]

### Cluster B Assessment
- [Same structure]

### Cluster C Assessment
- [Same structure]

---

## Recommendations for Convergence

**Front-runners for prototyping:**
1. [Cluster X, specific solution]
   - Why: Highest viability + feasibility balance
   - Next step: Build low-fidelity prototype

2. [Cluster Y, specific solution]
   - Why: [...]
   - Next step: [...]

**Clusters to eliminate:**
- [Cluster Z] - Why: Low viability + high feasibility cost

---

## Next Steps

1. [Design decision required]: [Owner, Due date]
2. [Prototype cluster X]: [Designer/Owner, Due date]
3. [Schedule convergence workshop]: [All, Due date]
```

---

## Visual Output

- **Design principles poster** — 1 page, share in Slack/Confluence
- **Constraint matrix** — 3x5 grid showing all constraints
- **Idea cluster diagram** — Visual grouping of 15-20 solutions
- **Feasibility scorecard** — Side-by-side scoring of top clusters

---

## Output Conventions

- Mark assumptions with ▲
- Mark risks with ⚠
- Include participant names and dates
- Link to user research that informed constraints
- End with: Next 2 Actions + Open Questions
- Include confidence level (High / Medium / Low) for feasibility assessments

---

## Tips

- Don't involve engineering during pure brainstorming (kills creativity)
- DO involve engineering after clustering (before diving deep)
- Use constraints to say "no" to ideas, not to constrain thinking
- If constraints feel too tight, challenge them with team
- If brainstorming yields few ideas, constraints might be too tight
- If brainstorming yields 100+ ideas, constraints might be too loose

---

## Related Skills

→ [[iterative-convergence]] — Next step after divergence: narrow to 1-2 finalists through testing
→ [[pm-designer-partnership]] — Involve designer early in divergence phase
