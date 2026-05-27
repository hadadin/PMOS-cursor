---
type: workflow
tags: [skills, workflow, validation, discovery, sprint, orchestration, atomic-skills]
created: 2026-03-29
status: active
---

# Feature Validation Sprint Workflow

A lightweight multi-skill orchestration for validating a feature idea quickly — before committing to a full build. Designed to run in 1-2 weeks. Chains validation → design → experimentation.

---

## What it chains

```
Phase 1 (Days 1-2):    discovery/opportunity-validation     → Opportunity Assessment + OST
Phase 2 (Days 3-5):    design/constrained-divergence       → HMW + concept sketches (not full spec)
Phase 3 (Days 6-10):   discovery/customer-conversation     → Test concepts with users
Phase 4 (Days 11-14):  data/experiment-design              → Experiment design (if green-lit) or kill decision
```

---

## Phase outputs

| Days | Phase | Output | Gate |
|------|-------|--------|------|
| 1-2 | Opportunity | OST Map + initial hypothesis | Is the opportunity real? |
| 3-5 | Concepts | 3-4 distinct concept directions (not specs) | Are there multiple credible solutions? |
| 6-10 | User Testing | Interview synthesis + concept reactions | Do users respond to the concepts? |
| 11-14 | Decision | Experiment design or kill decision | Ship a test, or stop here |

---

## Decision outputs

The sprint ends in one of three outputs:
1. **Green** → Experiment designed; move into `workflow-feature-end-to-end` at Phase 3 (PRD)
2. **Pivot** → Original concept killed; new direction identified; run another sprint
3. **Kill** → Opportunity not validated; document learnings and move on

---

## When to use

Use this workflow when:
- You have a feature idea but want to validate before writing a PRD
- Stakeholders are pushing for a feature and you need evidence before committing team capacity
- You want to test multiple concepts in parallel before picking one to build
- A feature was killed in the past and you want to test whether conditions have changed

**Don't use** for:
- Features already validated with strong evidence (jump to PRD)
- Features driven by external mandates (legal, compliance) — validation isn't the bottleneck
- Full feature lifecycle management (use `workflow-feature-end-to-end`)

---

## Papaya relevance

This workflow is particularly valuable for Papaya given the high cost of client builds. Any feature touching the client (~2-month deploy cycle) should run a validation sprint before entering the build queue.

Example applications:
- New FTUE design: 1-2 week sprint to test 3 different tutorial concepts with players
- Registration flow experiment: Validate the assumed pain points before speccing a redesign
- New loyalty mechanic: Test concept reactions before investing in design and dev

Backend-only features have lower validation overhead (daily deploys), so this sprint can be abbreviated.

---

## Related skills

- [[discovery/opportunity-validation]] — Phases 1
- [[design/constrained-divergence]] — Phase 2
- [[discovery/customer-conversation]] — Phase 3
- [[discovery/interview-synthesis]] — Phase 3 synthesis
- [[data/experiment-design]] — Phase 4
- [[workflow-feature-end-to-end]] — The full lifecycle workflow this feeds into
