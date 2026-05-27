---
tags: [design, feature-design, divergence, brainstorming]
sources: [PM Foundations - Feature Design Module]
created: 2026-03-28
aliases: ["constrained divergence channels creativity toward viable solutions"]
---

# Constrained Divergence

Feature design begins with divergence - exploring many possible solutions. But divergence without constraints is chaos. By defining clear constraints upfront, you channel creativity toward solutions that are actually viable.

## Understanding Constraints

### Why Constraints Matter

Constraints focus brainstorming and eliminate obvious dead-ends before they waste time.

**Without constraints:**
- Team generates 100 ideas, many impossible
- Brainstorming feels unfocused and exhausting
- Hard to compare ideas (Some are moonshots, others are incremental)

**With constraints:**
- Team generates 20 ideas, all viable
- Ideas are comparable
- Discussion focuses on tradeoffs, not feasibility questions

---

## The Three Constraint Categories

### Constraint 1: Desirability (User Value)

What do users actually need? What fits their mental model?

**Desirability framework:**

| Dimension | Question | Examples |
|-----------|----------|----------|
| **Core vs. Differentiation** | Is this core to our product? Or a differentiator? | Core: Real-time collaboration (everyone needs it)<br>Differentiation: AI-powered insights (your unique value) |
| **Problem fit** | Does it solve the real problem users have? | Problem: "Manual data entry takes too long"<br>Solution: Auto-populate from other systems |
| **Mental models** | Does it match how users think about the problem? | Don't: "Command-line interface for project creation"<br>Do: "Dropdown selector with familiar categories" |
| **User segment fit** | Is this for your target users? | Don't build for power users if target is casual users |

**Examples of desirability constraints:**

- "Feature must work for non-technical users without training"
- "Feature must fit into existing user workflow, not disrupt it"
- "Feature must address the #1 user problem identified in research"
- "Feature should appeal to users with limited time/attention"

---

### Constraint 2: Viability (Business Value)

Does this align with strategy and create business value?

**Viability framework:**

| Dimension | Question | Examples |
|-----------|----------|----------|
| **Strategic fit** | Does this ladder to strategic goals? | Does it increase adoption? Retention? Revenue? |
| **Business value** | What's the impact? | Affects X% of users, improves metric by Y% |
| **Monetization** | Can we charge for this? Is it premium? Free? | Feature might warrant higher tier or increase retention |
| **Market relevance** | Is market ready for this? | Don't build feature if market doesn't know they need it yet |

**Examples of viability constraints:**

- "Feature must increase retention by at least 5%"
- "Feature must address top customer churn reason"
- "Feature must support enterprise tier pricing"
- "Feature must be completable within our current market window"

---

### Constraint 3: Feasibility (Build Ability)

Can we actually build this with available resources?

**Feasibility framework:**

| Dimension | Question | Examples |
|-----------|----------|----------|
| **Timeline** | Can we build this in the target timeframe? | 4 weeks? 12 weeks? |
| **Engineering resources** | Do we have engineers with right skills? | Do we need new hiring? New tooling? |
| **Technical debt** | Does our architecture support this? Or add debt? | Can we use existing patterns? Must we refactor? |
| **Infrastructure** | What infrastructure do we need? | Database changes? New services? |
| **Third-party dependencies** | Are we dependent on external services? | APIs, partners, integrations |

**Examples of feasibility constraints:**

- "Feature must build with existing team (no hiring)"
- "Feature must launch within 6 weeks"
- "Feature must not require major infrastructure refactoring"
- "Feature must not add operational overhead"

---

## Synthesizing Constraints into Principles

Before brainstorming, synthesize constraints into 2-3 clear design principles.

### Process

1. **Gather constraints** from all three categories
2. **Identify overlap** (Do multiple constraints point same direction?)
3. **Synthesize into principles** (Clear, memorable statements)
4. **Share with team** (Everyone has same frame)

### Examples

**Example 1: Activation Feature**
```
Constraints:
- Desirability: Users are overwhelmed by feature set, don't know where to start
- Viability: Goal is increase activation (new users completing first workflow)
- Feasibility: Must build in 4 weeks with current team

Principles:
1. "Guide, don't overwhelm"
   (User sees only what they need at right time)
2. "One happy path for new users"
   (Linear, guided, no optionality)
3. "Reuse existing components"
   (No new frontend patterns)
```

**Example 2: Analytics Feature**
```
Constraints:
- Desirability: Small teams can't hire dedicated analyst
- Viability: Features that retain customers worth premium pricing
- Feasibility: Data warehouse ready, analytics team available

Principles:
1. "Out-of-the-box insights"
   (Pre-built dashboards, not blank canvas)
2. "No SQL required"
   (Simple UI, not for data engineers)
3. "Surface top insights automatically"
   (Proactive, not reactive)
```

---

## Defining Constraints Before Divergence

### Step 1: Desirability Constraints

With research team and user input:

1. **Review problem statement** (From [[customer-conversations]] and [[interview-synthesis]])
2. **Identify user segment** (Who are we designing for?)
3. **Articulate core vs. differentiation** (Is this table-stakes or unique?)
4. **Define mental models** (How do target users currently think about this?)

**Output:**
3-5 desirability constraints that ensure solutions appeal to target users.

---

### Step 2: Viability Constraints

With leadership and strategy:

1. **Connect to OKR** (Which goal does this serve?)
2. **Estimate business impact** (How does it move the needle?)
3. **Identify success metrics** (What evidence proves value?)
4. **Consider monetization** (What tier? Which customers pay?)

**Output:**
3-5 viability constraints that ensure solutions create business value.

---

### Step 3: Feasibility Constraints

With engineering and product:

1. **Assess timeline** (How much time do we have?)
2. **Inventory team capacity** (Who? How much time?)
3. **Evaluate technical architecture** (Can we build on existing stack?)
4. **Identify dependencies** (What external factors matter?)

**Output:**
3-5 feasibility constraints that ensure solutions are realistic.

---

## Brainstorming with Constraints

### The "How Might We" Format

Structure brainstorming questions around the opportunity and constraints.

**Format:**
"How might we [opportunity] while [constraint 1] and [constraint 2]?"

**Examples:**

"How might we help new users complete their first workflow while **only requiring 2 minutes of setup** and **without overwhelming them with options**?"

"How might we give small teams visibility into their work while **not requiring SQL knowledge** and **working with existing data infrastructure**?"

"How might we reduce manual data entry while **working with all major systems** and **not adding operational burden**?"

---

### Techniques for Divergence

#### Crazy Eights
Quick ideation technique for high volume.

**Process:**
1. Team member folds paper in 8 sections
2. Spend 8 minutes (1 minute per section)
3. Sketch 8 different solutions to the "How Might We" question
4. Don't censor - speed > quality at this stage
5. Each person generates solutions, team shares and discusses

**Why this works:**
- Forces divergence (Can't overthink one idea)
- Generates many ideas quickly
- Makes ideas tangible (Sketches are clearer than words)

#### Competitive Inspiration
How do competitors solve this within similar constraints?

**Process:**
1. Review how 3-4 competitors approached similar problem
2. Adapt their approach for your constraints
3. Combine/remix ideas
4. Identify where you can differentiate

**Why this works:**
- Anchors brainstorming in feasible solutions
- Prevents "reinventing the wheel"
- Generates variants you might not think of

#### Customer Request Mining
What solutions have customers actually suggested?

**Process:**
1. Review customer feedback, support tickets, interviews
2. Extract solution ideas customers mentioned
3. Expand on customer ideas with your constraints
4. Validate if customer needs match constraint criteria

**Why this works:**
- Solutions grounded in real user need
- Customers already convinced of value
- Higher confidence in appeal

#### Design Pattern Reuse
What solution patterns have worked in other contexts?

**Process:**
1. Identify your constraint categories
2. Look for design patterns that address similar constraints
3. Apply pattern in your context
4. Adapt to your specific problem

**Why this works:**
- Builds on proven approaches
- Reduces design risk
- Saves time

---

## Clustering Solutions by Surface Area

Once you have 15-20 solution ideas, cluster them by how they change the product.

### Clustering Dimensions

**By user type affected:**
- Changes for new users vs. existing users vs. power users
- Different solutions might serve different segments

**By interaction/flow:**
- Changes to main workflow vs. settings/admin area
- Changes to single feature vs. system-wide implications

**By information architecture:**
- Adds new section vs. modifies existing section
- Changes navigation vs. changes views

**By scope:**
- Small UI tweak vs. major redesign
- Incremental vs. foundational change

### Example Clustering

**Opportunity:** "Help new users complete first workflow"

**Solution ideas:**
1. Interactive walkthrough modal (New user flow, small scope)
2. Contextual help tooltips (Main workflow area, small scope)
3. Pre-filled template tasks (Main workflow, medium scope)
4. Guided wizard replacing main interface (New user flow, large scope)
5. Sticky help panel on the side (New user flow, small scope)
6. Video embedded in onboarding (New user flow, small scope)
7. Task-based UI hiding advanced options (Main workflow, medium scope)
8. Smart defaults reducing required fields (Main workflow, small scope)
9. Learning mode with copy/paste hints (Main workflow, medium scope)

**Clustering:**

| Cluster | Solutions | Surface Area |
|---------|-----------|--------------|
| **In-context help** | Contextual tooltips, sticky panel, video | Main workflow, small |
| **Guided flow** | Walkthrough modal, wizard | New user flow, medium-large |
| **Simplified UI** | Task templates, smart defaults, learning mode | Main workflow, small-medium |

**Interpretation:**
- Cluster A: Minimally disruptive (Safe bet)
- Cluster B: More immersive (Higher risk, potentially higher value)
- Cluster C: Balance between simplification and guidance

---

## Involving Engineering for Feasibility Checks

### When to Involve Engineering

**Timing:**
- Don't involve engineering during blue-sky ideation (Stifles creativity)
- DO involve after clustering (Before diving deep on one solution)

**Why ask now:**
- Some solutions have unknown technical costs
- Early signal on what's actually buildable
- Prevents spending weeks designing unbuildable solution

### How to Run a Feasibility Discussion

**Process:**

1. **Present clustered solutions** (Visuals, not detailed specs)
2. **Ask engineering:**
   - "Which of these clusters is simplest?"
   - "Are there hidden infrastructure costs?"
   - "What would we need to refactor to support X?"
   - "Any approaches that are obviously impossible?"
3. **Listen for:** Time estimates, dependencies, concerns
4. **Note:** "Technical debt risks" if any solution adds significant debt
5. **Document:** Feasibility assessment for each cluster

**Example conversation:**

```
PM: "We're thinking about either adding contextual tooltips throughout the main workflow, or creating an interactive walkthrough wizard for new users. Which seems more feasible?"

Engineer: "Tooltips are small, we have existing tooltip component. Wizard would require building new UI pattern, probably 2 weeks of work. Tooltips could be 3 days."

PM: "Are there any gotchas? Does adding tooltips create any technical debt?"

Engineer: "Tooltips are good. We've done them before. Main question: Do you have copy for all 20 points where you'd add them? Content is the constraint, not code."

PM: "Good point. Let me validate that before we commit."
```

---

## Success Criteria for Divergence Phase

By end of divergence, you should have:

- [ ] 3-5 clear design principles from constraints
- [ ] 15-20 solution ideas distributed across clusters
- [ ] Solutions grouped by scope/risk/surface area
- [ ] Feasibility assessment from engineering team
- [ ] Clear front-runner(s) for prototyping
- [ ] Team alignment on direction
- [ ] Next step clear: Move to [[iterative-convergence]] for prototyping

---

**Last updated**: 2026-03-28
**Related documents**:
- [[opportunity-solution-tree]] - Solutions come from here
- [[iterative-convergence]] - Next: Prototype and test solutions
- [[design-approval]] - Final: Get stakeholder buy-in
- [[pm-designer-partnership]] - Involve designer in this phase

## Related

→ [[knowledge/graph/product-craft/_moc-product-craft|Product Craft]]
