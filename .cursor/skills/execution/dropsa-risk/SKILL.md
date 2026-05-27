---
name: dropsa-risk
description: |
  Build a risk playbook using the D.R.O.P.S.A. framework for proactive and reactive risk management.
  TRIGGERS: Use when identifying project risks, building contingency plans, or when a project hits unexpected blockers.
topic: execution
subtopic: risk
output: Risk register with D.R.O.P.S.A. structure, early warning signals, and mitigation plans
kb-source: PM-Knowledge-Base/04-Development/risk-management.md
---

# D.R.O.P.S.A. Risk Playbook

> **One-liner**: Manage risk proactively through six lenses — Diagnose the type, Recognize cascades, plan Offensive plays, Probe root causes, evaluate Strategic trade-offs, and Align stakeholders regularly.

---

## When to Use

- Starting a project with significant unknowns or dependencies
- A project is showing early warning signs of trouble
- Need to present risks to leadership with a mitigation plan

---

## Required Inputs

- Top known risks (list them)
- Project constraints (timeline, budget, team)
- Leadership sensitivities (what can't slip?)
- Partner and third-party dependencies

---

## The Framework

### D — Diagnose
Classify each risk by type:
- **Date risk**: Timeline may slip
- **Scope risk**: Deliverable may shrink or change
- **Alignment risk**: Stakeholders may disagree or change direction

Rate each: Severity (1-5) × Likelihood (1-5) = Risk Score

### R — Recognize
Map interconnections between risks:
- Does Risk A trigger Risk B?
- What cascading effects exist?
- Which risks cluster together?

### O — Offensive Plays (Proactive)
For each high-scoring risk:
- Schedule uncertainty discussions early
- Build contingency plans before they're needed
- Run stakeholder check-ins proactively
- Allocate buffers in the plan

### P — Probe (Reactive)
When a risk materializes:
- Apply Five Whys to find root cause
- Document: What happened → Why → Proposed adjustment
- Avoid symptom-fixing — trace to the loop

### S — Strategic Trade-offs
Frame every risk response as a trade-off:
- Timeline vs. Scope vs. Quality
- What do we gain by accepting this risk?
- What's the cost of mitigating it?

### A — Align Regularly
- Weekly risk review with core team
- Bi-weekly stakeholder sync on top risks
- Governance structure: who decides when to trigger contingency?

---

## Output Template

### Risk Register: [Project Name]

| # | Risk | Type | Severity | Likelihood | Score | Early Warning Signal |
|---|------|------|----------|-----------|-------|---------------------|
| 1 | [Risk] | Date/Scope/Alignment | [1-5] | [1-5] | [S×L] | [Signal] |

### Cascade Map

| If This Happens | Then This Is Triggered | Combined Impact |
|----------------|----------------------|----------------|
| [Risk A] | [Risk B, C] | [Description] |

### Offensive Plays (Proactive)

| Risk | Play | Owner | Timeline | Trigger |
|------|------|-------|----------|---------|
| [Risk] | [Action] | [Name] | [When] | [What triggers this] |

### Probe Templates (Reactive)

**Five Whys for [Risk]:**
1. Why? → [Answer]
2. Why? → [Answer]
3. Why? → [Answer]
4. Why? → [Answer]
5. Why? → [Root cause]

→ Proposed adjustment: [Action]

### Trade-off Framework

| Option | Timeline Impact | Scope Impact | Quality Impact | Recommendation |
|--------|----------------|-------------|----------------|---------------|
| [Option A] | [+/- days] | [Change] | [Change] | [Yes/No] |

---

## Visual Output

Always produce a scored risk register table and cascade map.

---

## Output Conventions

- Mark assumptions with ▲
- Mark risks with ⚠
- End with: Open Questions + Next 2 Actions
- Include confidence level (High / Medium / Low)
