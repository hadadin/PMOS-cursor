---
name: empowering-spec
description: |
  Write specs that empower teams using the Context + Implementation two-section format.
  TRIGGERS: Use when writing developer-facing specs, technical requirements, or feature handoff documents.
topic: execution
subtopic: specification
output: Two-section spec (Context for why + Implementation for what/how)
kb-source: PM-Knowledge-Base/10-Frameworks-Reference/empowering-specs.md, PM-Knowledge-Base/10-Frameworks-Reference/stakeholder-frameworks.md
---

# Empowering Product Spec

> **One-liner**: Give teams the "why" and the "what" — Context empowers decision-making, Implementation guides execution.

---

## When to Use

- Handing off a feature to engineering after PRD approval
- Developer needs enough context to make good implementation decisions
- Spec needs to be clear enough that the team doesn't need PM in every standup

---

## Required Inputs

- Approved PRD or design
- User problem and business goal
- Acceptance criteria
- Technical constraints

---

## The Framework

### Section 1 — Context (The Why)
This section empowers the team to make good decisions when edge cases arise.

- **Problem**: What user/business problem are we solving? Why now?
- **Goal**: What measurable outcome defines success?
- **Users**: Who is affected? What's their current experience?
- **Constraints**: Legal, technical, timeline, or business constraints
- **Non-goals**: What are we explicitly NOT doing?

### Section 2 — Implementation (The What/How)
This section guides execution without being prescriptive on technical approach.

- **User Stories (INVEST format)**: Independent, Negotiable, Valuable, Estimable, Small, Testable
  - Format: "As a [user type], I want [action], so that [benefit]"
  - Each story has acceptance criteria in Given/When/Then format
- **Requirements**: Functional requirements (Given/When/Then format)
- **User flows**: Step-by-step with expected behavior at each step
- **Edge cases**: What happens when things go wrong?
- **Data/Analytics**: What events to track, what dashboards to update
- **Dependencies**: What other systems or teams are involved?
- **Acceptance criteria**: How do we know it's done?

### Spec Review Checklist
Before handoff, validate the spec against these dimensions:
- **Completeness**: Are all flows, edge cases, and states covered?
- **Clarity**: Can an engineer build from this without asking PM questions?
- **Feasibility**: Has engineering confirmed it's buildable?
- **Metrics**: Are success metrics defined and trackable?

### Key Principle
Context section = PM owns. Implementation section = PM + Eng co-own.
If an engineer can answer "should I handle this edge case?" by reading the Context section alone, the spec is empowering.

---

## Output Template

### Spec: [Feature Name]

#### Context

**Problem**: [User pain + business impact + evidence]

**Goal**: [Measurable outcome + timeline]

**Users**: [Who + current experience + segment size]

**Constraints**: [What can't change]

**Non-goals**: [What we're explicitly skipping]

#### Implementation

**Requirements**:
- Given [precondition], When [action], Then [expected result]
- Given [precondition], When [action], Then [expected result]

**User Flow**:
1. User does [X] → System shows [Y]
2. User does [Z] → System responds with [W]

**Edge Cases**:
| Scenario | Expected Behavior | Priority |
|----------|------------------|----------|
| [Edge case] | [What should happen] | Must/Should/Could |

**Analytics**:
| Event | Trigger | Properties |
|-------|---------|-----------|
| [event_name] | [When fired] | [Key properties] |

**Dependencies**: [Systems, teams, APIs involved]

**Acceptance Criteria**: [Checklist of what "done" means]

---

## Visual Output

Always produce a user flow diagram and edge case table.

---

## Output Conventions

- Mark assumptions with ▲
- Mark risks with ⚠
- End with: Open Questions + Next 2 Actions
- Include confidence level (High / Medium / Low)
