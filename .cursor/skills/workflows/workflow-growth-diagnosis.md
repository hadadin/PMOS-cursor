---
type: workflow
tags: [skills, workflow, growth, diagnosis, analytics, orchestration, atomic-skills]
created: 2026-03-29
status: active
---

# Growth Diagnosis Workflow

A multi-skill orchestration for understanding why growth has stalled or is underperforming. Chains analytics → retention → growth strategy → experimentation to produce a structured diagnosis and action plan.

---

## What it chains

```
Phase 1: Measure        → data/altitude-map (current state)
Phase 2: Diagnose       → retention/bullseye (activation gap)
Phase 3: Analyze        → growth/growth-model (loops, channels)
Phase 4: Build Plan     → data/experiment-design (prioritized test roadmap)
```

---

## Phase outputs

| Phase | Primary output | Key question answered |
|-------|---------------|-----------------------|
| Measure | Altitude Map + Metric Hierarchy | Where exactly is growth underperforming? |
| Diagnose | Retention Bullseye + Activation Analysis | Is the leak in acquisition, activation, or retention? |
| Analyze | Growth Loop Map + Channel Analysis | Which loops are broken or missing? |
| Build Plan | Experimentation Prioritization Matrix | What's the fastest experiment to run? |

---

## Decision architecture

The workflow has a branching diagnosis structure:
- **Acquisition problem** (Reach not converting to Active Users) → focus Phase 3 on Channel-Model Fit
- **Activation problem** (new users not reaching Aha moment) → focus Phase 2 on activation flow design
- **Retention problem** (actives not returning) → run `workflow-retention-turnaround` instead
- **Monetization problem** (actives not converting to payers) → add `growth/four-fits` after Phase 3

---

## When to use

Use this workflow when:
- DAU, WAU, or active user metrics are flat or declining
- Acquisition volume is up but active user count isn't
- You need to explain a growth miss to stakeholders
- Quarterly planning and you need to identify the highest-leverage growth lever

---

## Papaya relevance

Growth at Papaya is primarily a paid acquisition + activation + retention problem. This workflow diagnoses which leg is failing.

Common growth diagnoses for Papaya:
- **Acquisition loop**: eCPI rising, ROAS declining → Channel-Model Fit analysis with Dan Hayoun
- **Activation gap**: New installs not reaching first cash play → Activation analysis on FTUE funnel
- **Retention leak**: D7 retention below benchmark → leads to `workflow-retention-turnaround`

---

## Related skills

- [[data/altitude-map]] — Phase 1
- [[data/metric-hierarchy]] — Phase 1 foundational
- [[retention/bullseye]] — Phase 2
- [[growth/growth-model]] — Phase 3
- [[growth/acquisition-loops]] — Phase 3 (acquisition focus)
- [[growth/channel-model-fit]] — Phase 3 (channel focus)
- [[data/experiment-design]] — Phase 4
- [[workflow-retention-turnaround]] — If diagnosis points to retention
