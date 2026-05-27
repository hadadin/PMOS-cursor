---
type: workflow
tags: [skills, workflow, feature-lifecycle, orchestration, atomic-skills]
created: 2026-03-29
status: active
---

# Feature End-to-End Workflow

A multi-skill orchestration that runs the complete feature lifecycle from idea to ship. Chains validation → design → PRD → development → launch in sequence, with decision gates between phases.

---

## What it chains

```
Phase 1: Validation     → discovery/opportunity-validation
Phase 2: Design         → design/constrained-divergence
Phase 3: Definition     → design/prd
Phase 4: Development    → execution/dudd-milestones
Phase 5: Launch         → launch/tars-evaluation
```

Each phase ends with a decision gate: **proceed / pause / kill.** The workflow is designed to exit early if evidence doesn't support continuing.

---

## Phase outputs

| Phase | Primary output | Key decision |
|-------|---------------|--------------|
| Validation | Opportunity Assessment + OST | Is this worth building? |
| Design | Constrained Divergence output + Prototype Plan | Is the solution direction right? |
| Definition | Full PRD | Is the spec complete and approved? |
| Development | DUDD milestones + D.R.O.P.S.A. register | Are we building the right thing, safely? |
| Launch | TARS + Business Value Analysis | Did it work? What's next? |

---

## When to use

Use this workflow when you have a feature idea that needs to go from 0 to shipped. It's most valuable for:
- New features entering the roadmap with no existing spec
- Features that have been ideated but not yet validated
- High-stakes features that need structured lifecycle management

**Don't use** for:
- Small bug fixes or minor improvements (overhead > value)
- Features already mid-build (jump to the relevant phase skill instead)
- Discovery-only work (use `workflow-feature-validation-sprint` instead)

---

## Papaya relevance

This is the canonical workflow for any new Platform PM initiative. Example applications:
- Registration funnel redesign: Validation (interview players who dropped off) → Design (constrained divergence on the funnel) → PRD → Development (DUDD + D.R.O.P.S.A.) → Launch (TARS on registration conversion)
- Push notification optimization: Start at Design phase (validation already done via CTR data) → PRD → Backend deploy → TARS on CTR + disable rate

---

## Related skills

- [[discovery/opportunity-validation]] — Phase 1
- [[design/constrained-divergence]] — Phase 2
- [[design/prd]] — Phase 3
- [[execution/dudd-milestones]] — Phase 4
- [[execution/dropsa-risk]] — Risk management for Phase 4
- [[launch/tars-evaluation]] — Phase 5
- [[launch/retrospective]] — Post-launch learning
- [[workflow-feature-validation-sprint]] — Lighter-weight validation-only workflow
