---
name: design-journey-map
description: |
  Create user journey maps that document the emotional and functional experience across product touchpoints. Produces journey maps with stages, pain points, moments that matter, and improvement opportunities.

  TRIGGERS: Use when mapping a user journey, documenting the current experience, designing a future-state experience, or identifying friction across touchpoints.
topic: design
subtopic: user-experience
output: User journey map with stages, emotions, pain points, opportunities
kb-source: PM-Knowledge-Base/03-Design/journey-maps-blueprints.md
---

# User Journey Map

> **One-liner**: Map the user's emotional and functional experience across stages — from first contact through advocacy — to identify pain points, peak moments, and improvement opportunities.

---

## When to Use

- Starting design on a new feature or flow
- Diagnosing where users drop off or get frustrated
- Aligning cross-functional teams on user experience
- Planning a redesign or optimization initiative
- Onboarding new team members to the product experience

---

## Required Inputs

- **Target persona**: Which user archetype (from [[persona-jtbd]])
- **Scenario**: Specific situation or goal the user is pursuing
- **Scope**: Start and end points of the journey
- **Research data**: Interviews, analytics, support tickets, session recordings
- **Approach**: Research-based / assumption-based / workshop-based

---

## The Framework

### Step 1: Choose Map Type

| Type | Purpose | When |
|------|---------|------|
| Current-state | Document what happens today | Diagnosing pain, establishing baseline |
| Future-state | Design the ideal experience | Planning redesigns, aligning on vision |
| Experience map | Map broad human activity | Exploring new markets |

### Step 2: Define Stages

Customize to your product. Common patterns:
- **Consumer**: Discover → Evaluate → Try → Use → Share
- **B2B**: Aware → Consider → Purchase → Onboard → Use → Renew
- **Games**: Discover → Download → FTUE → First Session → Habit → Monetize

### Step 3: Map Per Stage

For each stage, document:
- User actions (what they do)
- Touchpoints (where interaction happens)
- Thoughts (what they're thinking)
- Emotions (positive / negative / neutral)
- Pain points (what frustrates them)

### Step 4: Identify Moments That Matter

Apply the Peak-End Rule:
- Where is the emotional peak? (Design for it)
- How does the experience end? (Never end on a low)
- Where are negative peaks? (Fix these first)

### Step 5: Map Opportunities

For each pain point or moment that matters:
- What could improve this?
- Who owns it?
- What's the impact vs effort?

---

## Output Template

```markdown
# User Journey Map

## Header
- **Persona**: [Name and archetype]
- **Scenario**: [What the user is trying to do]
- **Scope**: [Start point] → [End point]
- **Map type**: Current-state / Future-state / Experience
- **Data sources**: [Interviews, analytics, etc.]

---

## Journey Stages

### Stage 1: [Name]
| Dimension | Detail |
|-----------|--------|
| Actions | [What the user does] |
| Touchpoints | [Where they interact] |
| Thoughts | [What they're thinking] |
| Emotions | [😊 / 😐 / 😤 — describe the feeling] |
| Pain points | [What frustrates them] |

[Repeat for each stage...]

---

## Moments That Matter

| Moment | Stage | Type | Current State | Design Opportunity |
|--------|-------|------|---------------|-------------------|
| [Peak moment] | [Stage] | Positive peak | [Current experience] | [How to amplify] |
| [End moment] | [Stage] | Journey end | [Current experience] | [How to improve] |
| [Rage moment] | [Stage] | Negative peak | [Current experience] | [How to fix] |

---

## Omnichannel Analysis

| Handoff | From → To | Context Preserved? | Gap |
|---------|-----------|-------------------|-----|
| [Handoff 1] | [Channel A → B] | Yes/No | [What's lost] |

---

## Improvement Opportunities

| Opportunity | Stage | Impact | Effort | Owner | Priority |
|------------|-------|--------|--------|-------|----------|
| [Improvement] | [Stage] | High/Med/Low | High/Med/Low | [Team] | [P1/P2/P3] |

---

## ROI Indicators

| Improvement | Expected Impact |
|------------|----------------|
| [Fix friction at Stage X] | [Conversion lift estimate] |
| [Improve peak moment] | [Retention/NPS impact] |

---

## ▲ Assumptions
- [Assumption]

## Next Actions
1. [Action]
2. [Action]

## Open Questions
- [Question]
```

---

## Output Conventions

- Include emotional indicators at every stage (not just pain points)
- Apply Peak-End Rule explicitly
- Map omnichannel handoffs if the journey spans channels
- Every opportunity must have an owner and priority
- End with: **Next Actions** + **Open Questions** + **Risks**

---

## Related Frameworks

- [[service-blueprint]] — Extends journey maps with operational backstage view
- [[persona-jtbd]] — Provides the persona for the journey map
- [[friction-audit]] — Deep-dives into friction at specific journey stages
- [[constrained-divergence]] — Uses journey pain points as ideation constraints
