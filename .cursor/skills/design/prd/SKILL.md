---
name: prd
description: |
  Write comprehensive PRDs using either the full template (21 sections for complete source of truth) or dev-focused template (12 sections optimized for engineering). Both cover product, UX, data, operations, and rollout with exact section numbering.
  TRIGGERS: Writing a PRD, product requirements document, feature spec, engineering handoff, design-to-dev specification, comprehensive product brief
topic: design
subtopic: specification
output: Complete PRD (21 or 12 sections), approval sign-off documentation
kb-source: PM-Knowledge-Base/03-Design/prd.md (vault), V0 PRD full prompt, V0 PRD dev prompt (uploaded sources)
---

# PRD (Product Requirements Document)

> **One-liner**: A comprehensive PRD is the single source of truth that aligns product, UX, tech, data/BI, ops, and rollout with exact section numbering and measurable success criteria.

---

## When to Use

- After [[design-approval]] to document complete feature for engineering handoff
- Writing detailed requirements for a new feature or initiative
- Aligning all stakeholders (Product, Design, Engineering, Data, Ops) on scope and success
- Documenting approval decisions and next phase planning

---

## Required Inputs

**For Full PRD (21 sections):**
- Company / brand
- Product / surface / platform(s)
- Feature / initiative name
- Strategy & "why now" (OKRs / themes / mandates)
- Target users & segments (primary/secondary; geos/tiers)
- Current state summary (flows, systems, pain, volumes)
- KPIs to move (names, baselines → targets)
- Guardrails (no-harm constraints)
- Internal systems & external services (IDs/auth/data/messaging/analytics)
- Data privacy/compliance constraints
- Non-functional expectations (latency, availability, scale, SLOs)
- Dependencies, constraints, risks
- Timeline intent (milestones, pilot/beta/full)
- Links (designs, dashboards, schemas, tickets, research)

**For Dev-Focused PRD (12 sections):**
- All of the above, condensed
- Emphasis on: Core Features, User Experience, External/Internal Integrations, Data Handling, Success Metrics, Technical Considerations, Ops Requirements

---

## Choose Your PRD Template

### Full PRD (21 Sections)

**Use when:**
- You need one comprehensive source of truth
- Multiple stakeholders need different sections
- Feature is complex with many dependencies
- Long-term project requiring continuous reference

**Sections:** 0-21 with intentional numbering gaps (exact structure from pm-prd skill)

---

### Dev-Focused PRD (12 Sections)

**Use when:**
- Engineering is primary audience
- You need a streamlined, implementation-focused document
- Timeline is tight and brevity matters
- Feature is relatively straightforward

**Sections:**
1. Executive Summary
2. Core Features
3. User Experience
4. External System Integration
5. Data Management
6. Success Metrics
7. Technical Considerations
8. Future Enhancements
9. Launch Strategy
10. Operations Requirements
11. Appendix (Stakeholders, Risks, Mitigations)
12. Story Table (Feature Story Mapping)

---

## The Framework: Full PRD Structure

### Section 0: Document Information
- Document Title
- Version
- Date
- Owner (PM)
- Contributors (Design, Eng, Data, Ops, etc.)
- Stakeholders
- Status (Draft / In Review / Approved / In Development / Launched)

---

### Section 1: Executive Summary

**1.1 Objective**
- One sentence tying user, capability, and business outcome
- Example: "Enable [user] to [do X] in order to [impact Y]"

**1.2 Key Goals (3-6)**
- Goal 1: [Strategic alignment]
- Goal 2: [User value]
- Goal 3: [Business metric impact]
- Goal 4: [Optional]
- Goal 5: [Optional]

**1.3 Feature Overview**
- 1-2 sentences on what this feature is and how it works

**1.4 Business Objectives**
- Primary KPI(s) to move (e.g., retention, ARPPU, CSAT)
- Connection to company/team OKRs

**1.5 Target Users**
- Primary: [Description]
- Secondary: [Description]
- Segments/tiers/geos if relevant

**1.6 Success Criteria (High-level)**
- 30-90 day targets:
  - X% adoption within Y days
  - X% improvement in [metric]
  - Quality targets (NPS ≥ X, satisfaction ≥ X/5)

---

### Section 2: Problem Statement

**2.1 Current State**
- How it works today
- Where time is spent
- Key flows & systems

**2.2 User Pain Points**
- Pain 1: [Issue] → [Impact on user]
- Pain 2: [...]
- Pain 3: [...]

**2.3 Business Impact**
- Revenue: [lost revenue, missed upsell, churn]
- Operational: [manual work, errors, time]
- User Experience: [frustration, slow, inconsistent]

**2.4 Opportunity**
- Why now
- Strategic angle (channels, VIP, scale)

---

### Section 4: Solution Overview

**4.1 Proposed Solution**
- Short description of approach
- High-level architecture / UX concept (1-2 paragraphs)

**4.2 Key Components**
- Component 1: [Description]
- Component 2: [...]
- Component 3: [...]
- Component 4: [...]

**4.3 User Flow Overview**
- Entry Point → Main Action(s) → Outcome / Exit (high-level)
- Optional: link to screenshots/diagrams

**4.4 Integration Points**
- Internal Systems: [List]
- External Services: [List]

---

### Section 5: Core Features

**For each core feature, use: Purpose → Key Capabilities → Interaction Design → User Value**

**5.1 [Feature Name – e.g., List / Inbox / Queue]**
- Purpose: why it exists; which problem it solves
- Key Capabilities: list, indicators, search, filters, sort, realtime updates
- Interaction Design: actions & entry points; feedback; loading/empty; errors & recovery
- User Value: 1-2 sentences on time saved, error reduction, revenue/throughput

**5.2 [Feature Name – e.g., Detail / Conversation View]**
- Purpose: deep 1:1 interaction with full context
- Key Capabilities: layout; history/timeline; realtime; statuses; scroll/backfill; auto-focus latest
- Interaction Design: action placement; timeline update; optimistic vs final; error/retry
- User Value: clear context, fewer switches, better decisions

**5.3 [Feature Name – e.g., Context / Information Panel]**
- Purpose: surface critical data alongside main interaction
- Key Capabilities: entity overview; domain metrics; contacts; quick profile access; auto-update
- Interaction Design: access/switch; refresh cadence; dense data behaviors; empty/error states
- User Value: less tool-hopping; higher accuracy

**5.4+ Additional features as needed**

---

### Section 6: User Experience (UX)

**6.0 User Narrative**
- 4-8 sentence day-in-the-life story tying primary, secondary, tertiary flows

**6.1 Primary User Flow**
- Steps 1-7; Expected Time to Action < X seconds

**6.2 Secondary Flow(s)**
- E.g., bulk; steps & expected time (define size)

**6.3 Tertiary Flow(s)**
- Filters, sorting, assignment changes, edge cases

---

### Section 7: User Stories & Use Cases

**7.1 Primary Personas**
- Persona 1: background, goals, success definition
- Persona 2: [...]

**7.2 Epics & User Stories**
- Epic → Stories with Acceptance Criteria (Given/When/Then)

**7.3 Key Use Cases**
- Actor, Preconditions, Main Flow, Alternatives, Postconditions

---

### Section 8: Functional Requirements

**8.1 Core Functionality by Area**
- Feature Area 1: FR-1.1, FR-1.2… (Priority; Complexity)
- Feature Area 2: FR-2.1…

---

### Section 10: User Experience Requirements

**10.1 Design Principles**
- Clarity, speed, safety, etc.

**10.2 Layout & Navigation**
- Primary nav; layout patterns; responsive behavior

**10.3 Visual Design**
- Design system; color/typography/icon notes

**10.4 Interaction Design (Global Patterns)**
- Global patterns; navigation/focus rules; cross-feature constraints

---

### Section 11: BI / Data Model

**11.1 Core Product Entities**
- Entities with descriptions and key fields

**11.2 BI Schema**
- Facts (grain, measures)
- Dimensions (purpose, attributes)
- Joins/keys
- Event tracking (events & properties)

---

### Section 12: User Flows (Detailed)
- Flow 1 – Primary (steps 1-10 with edge cases)
- Flow 2 – Secondary
- Flow 3 – Error / recovery
- Link to Figma/diagrams

---

### Section 13: Success Metrics & Measurement Plan

**13.1 User Metrics**
- Acquisition, Activation, Engagement, Retention, Monetization

**13.2 Business Metrics (Value)**
- Revenue/Monetization; Customer/Product Value; Efficiency/Cost; Unit Economics/Strategic; Experimentation rules

**13.3 Technical Metrics**
- Latency, error rates, uptime, delivery success

**13.4 Launch, 30-Day, 90-Day Criteria**
- 3-5 measurable targets per timeframe

**13.5 Measurement Plan**
- Tools; events/properties; A/B plan

---

### Section 14: Future Enhancements & Roadmap
- Phase 2 (3-6 months)
- Phase 3 (6-12 months)
- Assumptions & prerequisites

---

### Section 15: Implementation & Release Plan

**15.1 Development Phases**
- Phase 1 Foundation; Phase 2 Core; Phase 3 Enhancements (objectives, deliverables, success)

**15.2 Timeline & Milestones**
- Milestones with target dates
- Dependencies

**15.3 Rollout Strategy**
- Pilot → Beta → Full
- Eligibility, flags, kill switches

**15.4 Training & Support**
- In-app onboarding; docs; support channels

---

### Section 16: Operations & Monitoring

**16.1 Monitoring & Alerts**
- Metrics; thresholds; channels

**16.2 Runbooks & Incident Management**
- Runbooks per failure mode
- Incident process & comms

**16.3 Operational Constraints & SLAs**
- Internal SLAs; vendor SLAs & degradation

**16.4 Support & Escalations**
- Tiered model; paths & ownership

**16.5 Back Office / Admin Management**
- Admin configurables; permission model

---

### Section 17: Risk Assessment

**17.1 Technical Risks**
- Risk → probability/impact → mitigation/contingency

**17.2 Business Risks**
- Same structure

**17.3 Resource / Delivery Risks**
- Same structure

**17.4 Risk Monitoring**
- Review cadence & owners

---

### Section 18: Appendices
- Research, competitive, API specs, DB schema, data flows, mocks, compliance, glossary

---

### Section 19: Story Table

| Screen | Description | Mock | Jira | Notes |
| --- | --- | --- | --- | --- |
| [Screen] | [What it solves] | [Figma] | [Epic/ticket] | [Edges/deps] |

---

### Section 20: Document History
- Version, date, author, summary of changes

---

### Section 21: Approval
- Product, Engineering, Design, Stakeholders sign-off

---

## Output Template (Full PRD)

See sections above. Output should follow exact structure with all sections present. Where inputs are missing, add bounded ▲ assumptions and list Open Questions at the end.

---

## Output Template (Dev-Focused PRD)

```markdown
# [Feature Name] — PRD

## 1. Executive Summary

### 1.1 Objective
[One-liner tying user, capability, business outcome]

### 1.2 Key Goals
- [Goal 1]
- [Goal 2]
- [Goal 3]
- [Goal 4]

---

## 2. Core Features

### 2.1 [Feature Name 1]
**Purpose**: [Why it exists; problem it solves]

**Key Capabilities**:
- [Cap 1]
- [Cap 2]
- [Cap 3]

**User Value**: [1-2 sentences]

### 2.2 [Feature Name 2]
[Same structure]

---

## 3. User Experience

### 3.1 Primary User Flow
1. [Step 1]
2. [Step 2]
...
7. [Step 7]
Expected Time: < X seconds

### 3.2 Secondary Flow
[Same structure]

---

## 4. External System Integration

### 4.1 [External Service Name]
**Purpose**: [Why this service]

**Integration Points**:
- [Integration 1]
- [Integration 2]

---

## 5. Data Management

### 5.1 Data Structure
**[Entity] Object**:
- [Key fields]

### 5.2 Data Handling
**Storage Strategy**: [...]
**Performance Optimization**: [...]
**Data Privacy**: [...]

---

## 6. Success Metrics

### 6.1 User Metrics
- [Metric 1]
- [Metric 2]

### 6.2 Business Metrics
- [Metric 1]
- [Metric 2]

---

## 7. Technical Considerations

### 7.1 Scalability
[...]

### 7.2 Reliability
[...]

---

## 8. Future Enhancements

### Phase 2 (3-6 months)
- [Enhancement 1]

### Phase 3 (6-12 months)
- [Enhancement 1]

---

## 9. Launch Strategy

### 9.1 Rollout Plan
[Timeline and approach]

### 9.2 Training & Support
[In-app, docs, support]

### 9.3 Success Criteria for Launch
[P0=0; satisfaction ≥ X; load < X sec; execution rate ≥ X%]

---

## 10. Operations Requirements

### 10.1 Monitoring & Alerts
[Metrics, thresholds, channels]

### 10.2 Runbooks & Incident Management
[Runbooks per failure mode; incident process]

### 10.3 Operational Constraints & SLAs
[Internal SLAs; vendor SLAs & degradation]

### 10.4 Support & Escalations
[T1/T2 ownership; escalation paths]

### 10.5 Back Office / Admin Management
[Admin configurables; permission model]

---

## 11. Appendix

### 11.1 Key Stakeholders
[Product Owner; Engineering; Primary Users/Business; Support/Ops]

### 11.2 Risks & Mitigations
- Risk → Mitigation

---

## 12. Story Table

| Screen | Description | Mock | Jira | Notes |
| --- | --- | --- | --- | --- |
| [Screen] | [Description] | [Figma] | [Jira] | [Notes] |

---

OPEN QUESTIONS
- [List unanswered items requiring decisions]
```

---

## Validation Pass (Before Sharing)

### Full PRD Checklist
- Executive Summary: clear objective + 3-6 goals + overview + business objectives + users + success criteria?
- Problem Statement: current flows/systems, user pains, quantified business impact, why now?
- Solution Overview: components, flow, integrations coherent with constraints?
- Core Features: Purpose/Capabilities/Interaction Design/User Value complete for each?
- UX: narrative + flows with Expected Time; detailed flows linked to designs?
- Data/BI: entities, facts/dims, events, joins complete and queryable?
- Metrics: user + business + technical + 30/90 targets; measurement plan & A/B?
- Implementation/Operations: phases, milestones, rollout, runbooks, SLAs, support/escalations present?
- Risks: technical/business/resource with mitigation & monitoring?

**If gaps exist:** Add ▲ assumptions and keep the section; note decisions in Open Questions.

---

## Visual Output

- **Full PRD document** — 15-25 pages depending on complexity
- **Executive summary one-pager** — For quick stakeholder reference
- **Story table** — Visual mapping of screens to stories and mocks
- **Risk matrix** — Visualization of technical, business, and resource risks

---

## Output Conventions

- Mark assumptions with ▲ (Include data sources for metrics/benchmarks)
- Mark risks with ⚠
- Include direct links to: Figma designs, data dashboards, research, Jira epics
- Use exact numbering structure (intentional gaps: no 3, 9, etc.)
- End with: Open Questions + Validation Pass checklist
- Include owners for each section and approval dates
- Confidence level (High / Medium / Low) for success predictions

---

## Tips

- Full PRD is "single source of truth" — keep it current
- Dev-focused PRD is "implementation roadmap" — emphasize clarity for engineering
- Always include measurement plan (How will you know if it worked?)
- Risk section should be specific (not generic) with concrete mitigations
- Approval section must have signatures (even if async)
- Success criteria should be measurable within 30/90 days
- Link to external docs rather than duplicating content

---

## Related Skills

→ [[design-approval]] — Get sign-off before writing full PRD
→ [[iterative-convergence]] — Testing results inform PRD sections
