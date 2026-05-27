---
name: retrospective
description: |
  Run a project retrospective using the 4-stage format (Reflect → Discuss → Decide → Commit) with Minto Pyramid structure.
  TRIGGERS: Use at the end of a project, after a major launch, or when a sprint pattern needs examination.
topic: launch
subtopic: learning
output: Retro document with balanced perspective, TARS summary, iteration decision, and action items
kb-source: PM-Knowledge-Base/05-Launch-Iteration/retrospectives.md
---

# Project Retrospective

> **One-liner**: Extract learnings from what just happened — wins, misses, and surprises — and convert them into concrete actions and an iteration decision.

---

## When to Use

- After completing a feature build and launch
- End of a significant project or initiative
- When the same problems keep recurring across sprints
- Quarterly review of shipped work

---

## Required Inputs

- Outcome summary (what shipped, key metrics)
- Key data (performance against targets)
- Stakeholder feedback highlights
- Timeline of what actually happened vs. plan
- Next cycle timing

---

## The Framework

### Stage 1 — Reflect (Balanced Perspective)
Collect input across three categories:
- **Wins**: What went well? What should we repeat?
- **Misses**: What didn't work? What should we change?
- **Surprises**: What was unexpected? (Good or bad)

### Stage 2 — Discuss (Pre-Read + Meeting)

**Pre-Read Structure (Minto Pyramid)**:
- **Situation**: Context and original expectations
- **Complication**: Key challenges, deviations from plan
- **Resolution**: Main findings and implications
- **Bottom Line**: Recommended iteration decision

**TARS Summary**: Quick feature performance snapshot
- Target: [Who / How many]
- Adoption: [Rate + trend]
- Retention: [D7/D30 core action]
- Satisfaction: [CES/qualitative signals]

### Stage 3 — Decide (Iteration Decision)

| Decision | When to Choose |
|----------|---------------|
| **Optimize** | Metrics close to target; specific levers identified |
| **Redesign** | Concept right but execution failing |
| **Roll Back** | Feature actively hurting experience |
| **Move On** | Goals met or not worth more investment |

### Stage 4 — Commit (Actions)
- Each action has: Owner + Deadline + How we'll know it's done
- Limit to 3-5 high-impact actions (not a laundry list)
- Follow-up meeting scheduled to check completion

### Bias Guards
- **Outcome bias**: Review the decision process, not just the result
- **Recency bias**: Walk through the full timeline, not just the end
- **Use artifacts**: Reference actual docs, dashboards, and timelines — not memory

---

## Output Template

### Retrospective: [Project Name]

**Balanced Perspective**:

| Category | Item | Impact | Repeatable? |
|----------|------|--------|-------------|
| Win | [What went well] | [High/Med/Low] | [Yes/No] |
| Miss | [What didn't work] | [High/Med/Low] | [Change needed] |
| Surprise | [Unexpected] | [High/Med/Low] | [Implication] |

**Pre-Read (Minto Pyramid)**:
- **Situation**: [Context and expectations]
- **Complication**: [Key challenges]
- **Resolution**: [Findings and implications]
- **Bottom Line**: [Recommended decision]

**TARS Summary**:

| Dimension | Target | Actual | Status |
|-----------|--------|--------|--------|
| Target population | [N] | [N] | — |
| Adoption rate | [X%] | [Y%] | 🟢/🟡/🔴 |
| D7 Retention | [X%] | [Y%] | 🟢/🟡/🔴 |
| Satisfaction | [X] | [Y] | 🟢/🟡/🔴 |

**Iteration Decision**: Optimize / Redesign / Roll Back / Move On
**Rationale**: [Evidence-based justification]

**Actions**:

| # | Action | Owner | Due | Done Criteria |
|---|--------|-------|-----|--------------|
| 1 | [Action] | [Name] | [Date] | [How we know it's done] |
| 2 | [Action] | [Name] | [Date] | [How we know it's done] |
| 3 | [Action] | [Name] | [Date] | [How we know it's done] |

**Follow-up**: [Date of action review meeting]

---

## Visual Output

Always produce a balanced perspective table and TARS summary scorecard.

---

## Output Conventions

- Mark assumptions with ▲
- Mark risks with ⚠
- End with: Open Questions + Next 2 Actions
- Include confidence level (High / Medium / Low)
