---
type: workflow
tags: [skills, workflow, retention, engagement, churn, orchestration, atomic-skills]
created: 2026-03-29
status: active
---

# Retention Turnaround Workflow

A multi-skill orchestration for fixing a retention or engagement drop. Chains retention diagnosis → psychology analysis → data analytics → experimentation to produce a prioritized recovery plan.

---

## What it chains

```
Phase 1: Retention Diagnosis   → retention/bullseye (which ring is leaking)
Phase 2: Psychology Analysis   → psychology/elmr-analysis (why users are leaving)
Phase 3: Analytics Deep-Dive   → data/retention-funnel (cohort analysis, segment breakdown)
Phase 4: Experiments           → data/experiment-design (design tests for highest-leverage fixes)
```

---

## Phase outputs

| Phase | Primary output | Key question answered |
|-------|---------------|-----------------------|
| Retention Diagnosis | Bullseye ring identification | Is the leak in activation, core loop, or habit formation? |
| Psychology Analysis | Flow Friction Audit + ELMR map | Why are users leaving psychologically? |
| Analytics Deep-Dive | Cohort retention curve + segment breakdown | Which cohorts/segments are churning fastest? |
| Experiments | Prioritized test roadmap | What's the smallest test that validates the fix? |

---

## Decision architecture

The workflow diagnosis determines where effort focuses:
- **Ring 1 leak** (audience fit) → acquisition quality problem → `workflow-growth-diagnosis`
- **Ring 2 leak** (product-market fit) → fundamental value prop problem → escalate with `discovery/opportunity-validation`
- **Ring 3 leak** (onboarding / activation) → Phase 2 focuses on FTUE friction + Decision Hill
- **Ring 4 leak** (habit loop) → Phase 2 focuses on Hook Model + PNIP Pyramid design

---

## When to use

Use this workflow when:
- D7 or D30 retention has dropped meaningfully
- Engagement metrics (sessions per active, time in product) are declining
- Push disable rate is rising (signals PNIP over-escalation or poor re-engagement)
- A feature shipped and retention moved in the wrong direction post-launch

---

## Papaya relevance

This is one of the highest-leverage workflows for Papaya. Key scenarios:
- **D7 cash player retention drop**: Phase 1 (bullseye) → Phase 3 (cohort by acquisition source) → Phase 4 (test FTUE change or push notification sequence)
- **Push CTR declining / disable rate rising**: Phase 2 (psychology — are PNIP triggers appropriate?) → Phase 4 (test message copy, timing, frequency)
- **VIP churn increasing**: Phase 1 → Phase 3 (segment by VIP tier) → Phase 4 (test loyalty mechanic or white-glove outreach)

---

## Related skills

- [[retention/bullseye]] — Phase 1
- [[psychology/elmr-analysis]] — Phase 2
- [[psychology/friction-audit]] — Phase 2 (friction identification)
- [[retention/setup-aha-habit]] — Phase 2 (habit design)
- [[retention/engagement-machine]] — Phase 2 (engagement loops)
- [[data/retention-funnel]] — Phase 3
- [[data/experiment-design]] — Phase 4
- [[workflow-growth-diagnosis]] — If retention is a symptom of a broader growth problem
