---
name: ux-five-elements
description: |
  Apply Jesse James Garrett's 5 Elements of UX (Strategy → Scope → Structure → Skeleton → Surface) to produce a layered design plan.
  TRIGGERS: When designing from scratch, running a redesign, auditing UX gaps, or building a complete design foundation for a feature or product.
topic: design
subtopic: ux-strategy
output: Five-layer design plan with concrete artifacts per layer, validation plan, and bottom-to-top coherence check
kb-source: PM-Knowledge-Base/03-Design/journey-maps-blueprints.md
---

# 5 Elements of UX — Design Foundation

> **One-liner**: Produce a complete, layered design plan from Strategy through Surface using Garrett's 5 Elements framework.

---
## When to Use
- Designing a feature or product from scratch
- Running a redesign or major iteration
- Auditing an existing product for UX gaps
- Need a structured approach from "why" to "what it looks like"
- Pre-design planning before PRD or wireframes

---
## Required Inputs
- **Product/feature:** What's being designed and at what stage (new / redesign / iteration)
- **User research:** Personas, interviews, analytics, surveys available
- **Business objectives:** Success KPIs and brand positioning
- **Platform(s):** Devices, accessibility requirements (WCAG level)
- **Existing artifacts:** Style guides, design systems, competitor audits

---
## The Five Elements

| Layer | Focus | Key Artifacts |
|-------|-------|---------------|
| **Strategy** | Product objectives + user needs + success metrics | Alignment statement, research plan, KPIs |
| **Scope** | Functional specs + content requirements + what's out | Feature list (MoSCoW), feature-to-need mapping |
| **Structure** | Information architecture + interaction design | Site map, user flows (happy + edge), conceptual model |
| **Skeleton** | Wireframe logic + navigation + element placement | Wireframe specs, navigation design, seamlessness audit |
| **Surface** | Visual design + brand alignment + accessibility | Visual rationale, brand alignment, accessibility check |

---
## The Framework

### Layer 1: Strategy (Foundation)
- Product objectives aligned to business goals
- User needs synthesis: personas, pain points, JTBD
- Success metrics: primary KPIs linked to user outcomes
- Strategic alignment statement: one sentence linking user value to business value

### Layer 2: Scope (Requirements)
- Functional specs: prioritized feature list (MoSCoW)
- Content requirements: info types, media, data objects
- Feature-to-need mapping: every feature traces to a user need from Strategy
- Scope boundaries: what is explicitly OUT of scope
- Dependencies and technical feasibility flags

### Layer 3: Structure (Architecture)
- Conceptual model: how users understand the system mentally
- Information architecture: hierarchy with primary/secondary navigation
- Interaction patterns: key user flows (happy path + error/edge)
- Naming and labeling conventions for wayfinding
- Content prioritization: what surfaces first and why

### Layer 4: Skeleton (Wireframes)
- Wireframe specs for key screens/views
- Navigation design: global, local, contextual, search
- Interface element placement rationale
- Information design: how data/content is visually prioritized
- Seamlessness audit: identify points where users might pause or get lost

### Layer 5: Surface (Visual)
- Visual design justified by brand alignment and function
- Accessibility/universal design across all layers
- Form-follows-function: no decorative-only elements

### Validation Plan
- Usability testing per layer (card sorts for Structure, prototype tests for Skeleton)
- Metrics and success criteria per element
- Iteration cadence and feedback loops

---
## Coherence Check

Walk bottom-to-top after generating:
- Does Surface serve Skeleton?
- Does Skeleton reflect Structure?
- Does Structure fulfill Scope?
- Does Scope deliver on Strategy?

Gaps between layers = design debt.

---
## Output Conventions
- Mark assumptions with ▲
- Include confidence level: High / Medium / Low
- End with: Risks, Open Questions, Next 2 Actions

---
## Cross-References
- [[design-brief]] — feeds into Scope layer
- [[journey-map]] — informs Structure layer
- [[wireframing]] — detailed Skeleton execution
- [[ux-health-checklist]] — quick diagnostic version of this framework
- [[pm-designer-partnership]] — collaboration model for executing this plan
