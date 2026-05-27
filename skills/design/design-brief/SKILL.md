---
name: design-brief
description: |
  Create a design task/brief for your designer using the Design Task template. Document goals, audience, user flows, deliverables, UI states, content hierarchy, tone, constraints, and success criteria.
  TRIGGERS: Creating a design task, briefing a designer, design requirements, design brief, design deliverables specification, design constraints
topic: design
subtopic: specification
output: Design task document with 10 sections, design requirements, success criteria
kb-source: Design Task Template (uploaded source)
---

# Design Brief

> **One-liner**: A design brief is the PM-to-Designer specification that communicates the problem, audience, scope, constraints, and success criteria in clear language.

---

## When to Use

- Handing off a feature to a designer for design execution (After [[design-approval]])
- Creating a design task that's clear enough the designer can work independently
- Documenting design requirements for a user story
- Ensuring designer and PM have aligned expectations
- Tracking design deliverables and success criteria

---

## Required Inputs

- **Feature context** (From [[constrained-divergence]] and [[iterative-convergence]])
- **Design principles** (From approved design direction)
- **Scope boundaries** (What's in/out for this design phase)
- **Design constraints** (Brand, platform, technical, timeline)
- **Success criteria** (How we'll evaluate the design)
- **Approvals needed** (Who reviews this design?)

---

## The Framework: Design Task Template (10 Sections)

### Section 1: Goal

#### Primary Goal
- What is the design trying to achieve?
- Problem it solves
- Outcome it enables
- Example: "Reduce cognitive load for new users during onboarding by guiding them through setup"

#### Secondary Goal(s)
- Supporting objectives
- Nice-to-have outcomes
- Example: "Celebrate user success and build confidence"

---

### Section 2: Audience

#### Target User Group
- Who is this design for?
- Specific segment (New users? Power users? Admins?)
- Characteristics: Technical level, context of use, pain points
- Example: "Non-technical small business owners, first time using [product], on iOS"

#### User's Mindset
- Emotional state when encountering this design
- What they're trying to accomplish
- Constraints they face (Time-pressed? Overwhelmed? Excited?)
- Example: "Overwhelmed by setup, wants quick win to prove value, has 10 minutes"

---

### Section 3: User Flow & Experience

#### User Story
- Formal user story this design fulfills
- Format: "As [user], I want to [action], so that [benefit]"
- Example: "As a new user, I want to be guided through first task creation, so that I feel confident using the product"

#### Trigger
- What causes the user to encounter this design?
- User action? System state? Navigation?
- Example: "User clicks 'Create My First Task' after completing onboarding"

#### Placement
- Where in the product does this appear?
- Navigation path to reach it
- Example: "Main dashboard → 'Create Task' button → Modal opens"

#### Acceptance Criteria
- How do we know the design succeeded?
- Measurable criteria for the design
- Example:
  - User completes task creation without help
  - User feels confident (Rating ≥4/5)
  - Clear next steps visible
  - No more than 3 clicks to complete

---

### Section 4: Deliverables

#### Screen Mockups/Wireframes
- What screens need design?
- Format: Wireframes? High-fi mocks? Interactive prototype?
- Example: "5 screens: modal header, input field, options, confirmation, success state"

#### Reusable Components (Design System)
- Components to create vs reuse from existing design system
- Should this introduce new components?
- Example: "Use existing Button, Input components. Create new 'Progress Indicator' component"

#### Prototype
- Should this be interactive? What level of interactivity?
- High-fi Figma prototype, limited code prototype, or static mocks?
- Example: "Interactive Figma prototype showing primary flow + error states"

---

### Section 5: UI States & Interactions

#### Button States
- Default, hover, active, disabled, loading states
- Example:
  - Default: "Create Task" (Blue, enabled)
  - Disabled: "Create Task" (Gray, when required fields empty)
  - Loading: "Creating…" with spinner
  - Success: Checkmark appears, "Task created"

#### Input Field States
- Empty, focused, filled, error, success states
- Placeholder text, validation messaging
- Example:
  - Empty: Gray "Task name" placeholder
  - Error: Red border, "Task name required" helper text
  - Success: Green checkmark

#### Empty/Zero States
- What shows when no data exists?
- Should be helpful, not just blank
- Example: "No tasks yet. Create one to get started → [Create Task]"

#### Success/Error Messages
- Positive confirmation messages
- Error messages with clear recovery path
- Example:
  - Success: "Task created! You can edit it anytime."
  - Error: "Please enter a task name (2-100 characters)"

---

### Section 6: Content, Hierarchy & CTA

#### Primary Message
- The most important message on this screen
- What should users read first?
- Example: "Headline: Create Your First Task"

#### Visual Hierarchy
- How should content be emphasized?
- Size, color, position, whitespace
- Example:
  1. Headline (Large, bold)
  2. Instructions (Medium, secondary color)
  3. Form fields (Normal)
  4. Helper text (Small, tertiary color)

#### CTA(s)
- Primary call-to-action (Main action we want)
- Secondary CTAs (Cancel, Skip, Learn More)
- Example:
  - Primary: "Create Task" button (Blue, prominent)
  - Secondary: "Cancel" link (Gray, less prominent)

---

### Section 7: Tone & Voice

#### Visual Voice
- Visual style, personality, aesthetic
- Playful? Professional? Minimalist? Rich?
- Example: "Warm, encouraging, clear. Use illustrations for onboarding. Icons for clarity. Positive color palette (green for success, blue for actions)."

#### Copy/Written Voice
- How should text sound?
- Friendly? Technical? Formal?
- Reference: See [[ux-copy]] for detailed copy strategy
- Example: "Encouraging, empowering, jargon-free. 'Create your first task' not 'Instantiate new task object'"

---

### Section 8: References & Inspiration

#### Example 1
- Existing screen in your product or competitor's
- What pattern should we follow?
- Example: "See 'Invite teammates' modal for similar confirmation flow"

#### Example 2
- Another reference, internal or external
- Why is it a good reference?
- Example: "Slack onboarding uses progressive disclosure and celebration — follow that pattern"

---

### Section 9: Constraints & Limitations

#### Must-Have
- Non-negotiable requirements
- Things that would break if missing
- Example:
  - Must include task name field
  - Must show estimated time field
  - Must support [up to] 200 character task name

#### Can't-Have
- Explicit out-of-scope items
- Things NOT to design in this phase
- Example:
  - Don't design subtasks (Phase 2)
  - Don't design offline mode (Phase 2)
  - Don't redesign task list view

---

### Section 10: Additional Notes

- Timeline for design completion
- Who approves design (Design lead? Product lead? Users?)
- Dependencies or blockers
- Any special considerations
- Example: "Design due by [date]. Needs Design Lead approval. Depends on [[ux-copy]] being finalized."

---

## Output Template

```markdown
# Design Task: [Feature Name]

## 1. Goal

**Primary Goal:**
[What is the design trying to achieve?]

**Secondary Goal(s):**
[Supporting objectives]

---

## 2. Audience

**Target User Group:**
[Who is this for? Characteristics?]

**User's Mindset:**
[Emotional state? What are they trying to accomplish?]

---

## 3. User Flow & Experience

**User Story:**
As [user], I want to [action], so that [benefit].

**Trigger:**
[What causes user to encounter this design?]

**Placement:**
[Where in product does this appear?]

**Acceptance Criteria:**
- [Criterion 1]
- [Criterion 2]
- [Criterion 3]

---

## 4. Deliverables

**Screen Mockups/Wireframes:**
[Description of screens to design]

**Reusable Components (Design System):**
- [Component to create / reuse]
- [...]

**Prototype:**
[Interactive? Static? Format?]

---

## 5. UI States & Interactions

**Button States:**
- Default: [Description]
- Hover: [Description]
- Active/Loading: [Description]
- Disabled: [Description]

**Input Field States:**
- Empty: [Placeholder text, styling]
- Focused: [Styling]
- Filled: [Styling]
- Error: [Error message, styling]
- Success: [Success indicator, styling]

**Empty/Zero States:**
[What shows when no data?]

**Success/Error Messages:**
- Success: [Exact message]
- Error: [Exact message]

---

## 6. Content, Hierarchy & CTA

**Primary Message:**
[Most important message on screen]

**Visual Hierarchy:**
1. [First thing users see - headline]
2. [Second - instructions]
3. [Third - form]
4. [Fourth - helper text]

**CTA(s):**
- Primary: [Button text]
- Secondary: [Link/button text]

---

## 7. Tone & Voice

**Visual Voice:**
[Style, personality, aesthetic]

**Copy/Written Voice:**
[How should text sound? Reference [[ux-copy]] for details]

---

## 8. References & Inspiration

**Example 1:**
[Reference screen or pattern — why is this good?]

**Example 2:**
[Another reference — why follow this?]

---

## 9. Constraints & Limitations

**Must-Have:**
- [Non-negotiable requirement 1]
- [Non-negotiable requirement 2]

**Can't-Have:**
- [Explicitly out-of-scope 1]
- [Explicitly out-of-scope 2]

---

## 10. Additional Notes

**Timeline:**
[When is design due?]

**Approvals needed:**
[Who reviews? Who approves?]

**Dependencies:**
[What must be done before? Blockers?]

**Special considerations:**
[Anything else the designer should know?]

---

## Design Specifications

| Element | Specification | Reference |
|---------|---------------|-----------|
| Component | [Use existing / Create new] | [Design system link] |
| [Element] | [Spec] | [Reference] |

---

## Success Criteria Validation (Post-Design)

| Criterion | Met? | Notes |
|-----------|------|-------|
| [Acceptance criterion 1] | Yes/No | [...] |
| [Acceptance criterion 2] | Yes/No | [...] |
| [Acceptance criterion 3] | Yes/No | [...] |
```

---

## Design Brief Best Practices

### 1. Be Specific, Not Prescriptive
- ❌ "Use blue for buttons"
- ✓ "Use color to indicate primary action. Reference: Login button in dashboard"
- Let the designer solve HOW; you define WHAT and WHY

### 2. Include Context
- Why this matters to users
- Why it matters to business
- What happens if it's wrong
- Example: "If task name isn't clear, users create duplicates. We lose 3 hours/week to cleanup."

### 3. Define "Done" Clearly
- What does a successful design look like?
- Measurable acceptance criteria
- Example: "User completes task in <2 minutes, feels confident (rating ≥4/5), no questions asked"

### 4. Respect Designer Expertise
- Give problems, not solutions
- Let them explore alternatives
- Ask "How would you...?" not "Can you make it...?"
- Example: ✓ "How would you guide new users through this without overwhelming them?" vs ❌ "Add a wizard modal"

### 5. Link, Don't Duplicate
- Reference existing work (Don't rewrite constraints)
- Link to design system (Don't redefine buttons)
- Reference copy strategy (Link to [[ux-copy]], don't rewrite)
- Example: "Follow guidance in [[ux-copy]] for message hierarchy"

### 6. Be Clear About Trade-offs
- If there are competing priorities, acknowledge them
- Example: "Speed is most important (1-minute completion), aesthetics secondary"
- Designer needs to know which direction to choose when trade-offs arise

### 7. Plan for Iteration
- "This is the direction, but we might learn something new"
- Design is exploration, not execution
- Leave room for designer insight
- Example: "This is our initial direction. We'll test with users and iterate."

---

## Common Design Brief Mistakes

### Mistake 1: Too Prescriptive
- ❌ "Make the button 40px tall, blue, with 16px padding"
- ✓ "Button should stand out as primary action and be easily tappable on mobile"
- Designer can figure out sizing; you define the intention

### Mistake 2: Missing Constraints
- ❌ "Design the task creation flow"
- ✓ "Design task creation for mobile users in <2 minutes, with phone keypad visible at all times"
- Constraints are information, not limitations

### Mistake 3: Unclear Audience
- ❌ "Design for users"
- ✓ "Design for non-technical small business owners on their first day using the product, in a 10-minute window, on iOS"
- Specificity changes the design

### Mistake 4: No Acceptance Criteria
- ❌ "Design should be nice"
- ✓ "User completes flow without help (acceptance: 80%+ task completion in moderated test)"
- Designer needs to know what success looks like

### Mistake 5: Disconnected from Copy Strategy
- Design exists to serve copy, and copy serves the user goal
- Always link to [[ux-copy]] — don't write copy in the design brief
- Example: "See [[ux-copy]] for messaging strategy. Your design should support these messages."

---

## Visual Output

- **Design task document** — All 10 sections filled out, linked to supporting materials
- **Wireframe/reference screenshots** — Examples of what good looks like
- **Acceptance criteria checklist** — Easy to validate post-design

---

## Output Conventions

- Mark assumptions with ▲
- Mark risks with ⚠ (What if this takes longer? What if users react differently?)
- Include links to: Design system, [[ux-copy]] strategy, competitive references
- Document approvals: Design Lead sign-off required?
- End with: Next 2 Actions + Open Questions
- Include clear timeline and deadline

---

## Tips

- Share the brief before design starts (Not halfway through)
- Discuss it synchronously (Clarify questions in real time)
- Invite designer feedback on the brief itself (They might see gaps)
- Update the brief if assumptions change (Don't let designers work off stale context)
- Use brief as reference during design reviews (Quick context reset)

---

## Related Skills

→ [[iterative-convergence]] — Design direction comes from convergence testing
→ [[ux-copy]] — Always link to copy strategy in design brief
→ [[wireframing]] — Brief informs wireframing approach
→ [[pm-designer-partnership]] — Great briefs require strong PM-Designer collaboration
