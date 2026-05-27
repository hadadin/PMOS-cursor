---
type: output
tags: [registration, discovery, exploration-meeting, ost, mixpanel, activation]
updated: 2026-05-27
skill: mixpanel-metrics + pm-opportunity-solution-tree + activation-framework
project: "[[../index]]"
flc_step: flc-discovery-prd
source: "[[papaya-projects-archive/registration-improvement/01-discovery/exploration-meeting-plan]]"
---

# Registration Improvement — Exploration Meeting Plan

## System Map: How the Three Frameworks Stack

```
OST (Problem Space)
    ↓ defines the outcome + opportunity branches
Mixpanel Hierarchy (Metric Layer)
    ↓ instruments each opportunity with the right KPIs
Activation Framework (Hypothesis Layer)
    ↓ maps Setup → Aha → Habit gaps to testable ideas
         ↓
Exploration Meeting — structured conversation to fill in all unknowns
```

---

## Layer 1: OST — Outcome & Opportunity Branches

### Locked Outcome

**Business Outcome**: Increase registration completion rate by X% in Q2 2026
▲ X is unknown — first task is establishing baseline with Oded

**Customer Outcome**: New players complete registration without friction, reach the lobby, and attempt their first cash game

**Guardrails (non-goals)**:
- Do NOT increase fraud/bot registrations
- Do NOT degrade time-to-first-deposit for those who complete
- Do NOT introduce legal/KYC non-compliance

---

### OST Opportunity Branches (going into the meeting)

Problem-framed, not solution-framed. The meeting will validate and rank them.

```
Root Outcome: Increase registration completion rate

├── Branch A: Too much friction in the registration form
│     (fields, steps, cognitive load)
│
├── Branch B: Trust/safety signals are weak at point of registration
│     (users unsure about real money, privacy, identity)
│
├── Branch C: Method mismatch — users want to sign up via social/SSO
│     but form forces email+password
│
├── Branch D: Drop-off from push/tracking approval confusion
│     (users hit a consent screen they didn't expect and bail)
│
└── Branch E: Registration happens too late in the journey
      (users want to play before being asked to register)
```

▲ All five branches are hypotheses. The meeting's job is to produce evidence scores for each.

---

## Layer 2: Mixpanel Metric Hierarchy

### The Registration Metric Tree

```
Focus Metric
  └── Weekly/Daily Active Cash Players

L1: REACH
  └── App downloads (Marketing owns; gated by eCPI)

L1: ACTIVATION  ← OUR DOMAIN
  └── Registration completion rate = Registered Users / Downloads
      └── L2 sub-metrics (drill-downs):
            ├── Step-by-step funnel (where do they drop?)
            ├── By acquisition channel (organic vs paid vs retargeting)
            ├── By device/OS version
            ├── By day/time (cohort effects?)
            └── By geo/market

L1: ENGAGEMENT (downstream guardrail)
  └── Time-to-first-deposit (don't degrade this)

L1: BUSINESS-SPECIFIC
  └── Registered users / downloads who eventually deposit
```

### Step-Level Funnel to Instrument

```
Download
    → open app          (▲ unknown drop %)
    → tracking consent  (▲ unknown drop %)
    → push consent      (▲ unknown drop %)
    → ToS accept        (▲ unknown drop %)
    → start registration (▲ unknown drop %)
    → complete reg form  (▲ unknown drop %)  ← Oded needs to give us this
    → verify (email/phone?) (▲ unknown drop %)
    → lobby             ← registered user baseline
```

**Pre-meeting data request to Oded**: Step-level funnel from app open → lobby, last 90 days, segmented by acquisition channel + device.

---

## Layer 3: Activation Framework — Hypothesis Map

### Three Activation Moments Applied to Registration

**Moment 1: SETUP (Reduce Friction)**
Papaya equivalent: App open → account created

- Too many required fields (name, DOB, state, email, phone, password?)
- No smart defaults (e.g., state auto-detected from IP)
- No progressive disclosure (all fields shown at once)
- Weak guided flow (user doesn't know how many steps remain)
- SSO missing (Apple ID / Google sign-in would collapse 5 fields into 1 tap)

**Moment 2: AHA (Experience the Value)**
Papaya equivalent: First time in the lobby, understanding what you can win

- Registration walls the aha moment — user hasn't played, doesn't know if Papaya is worth registering for
- The form doesn't remind users WHY they're registering ("register to play for real cash" not just "create account")
- Post-registration experience is generic (not personalized)

**Moment 3: HABIT (downstream guardrail)**
- Users register but don't deposit because push wasn't approved at gate 2
- D2 return rate after registration is low — investigate whether registration itself signals low intent

### PNIP Pyramid for Registration

```
Layer 1 — Product:        Form redesign, SSO, smart defaults, step indicators
Layer 2 — Notifications:  Trigger email/push to incomplete registrations
Layer 3 — Incentives:     "Complete registration → free tournament entry"
Layer 4 — People:         VIP outreach for high-value stalled users
```

▲ Start at Layer 1. Don't jump to incentives until Layer 1 is solid.

---

## The Exploration Meeting

### Goal
Narrow from 5 opportunity branches to 1–2 to pursue. Leave with a data request list and a research plan.

### Attendees
Noam + Oded (data) + Itay (feasibility) + optionally Goni (legal constraints)

### Duration
60 minutes

### Pre-Read (send 48h before)
- This document (opportunity branches A–E)
- Funnel structure (so Oded comes prepared with the right data)
- One open question per attendee:
  - Oded: "What does the step-level funnel actually show?"
  - Itay: "What's the feasibility cost of SSO vs form redesign vs server-driven UI?"
  - Goni: "What fields are legally mandatory? What can we defer?"

---

### Agenda (60 min)

```
0:00–0:05  Framing (Noam)
           "We're improving registration conversion as a Q2 OKR.
            Today's goal: align on where the funnel breaks,
            prioritize opportunity branches, and define what
            we need before we can spec a solution."

0:05–0:20  Funnel Walkthrough (Oded leads)
           → Step-by-step drop-off data
           → Key question: Where is the BIGGEST drop?
           → Output: Funnel snapshot with % at each step

0:20–0:35  Opportunity Scoring (structured discussion)
           → Go through Branches A–E
           → Score each: Evidence (H/M/L) × Impact (H/M/L)
           → Eliminate low-evidence, low-impact branches
           → Output: Top 2 branches with rationale

0:35–0:50  Feasibility + Constraints (Itay + Goni)
           → For top 2 branches: what's technically possible?
           → Are any fields legally required?
           → Client deploy cycle = some solutions take 2 months —
             which can be server-driven vs client?
           → Output: Constraint map per branch

0:50–0:58  Action Plan
           → What data do we still need before speccing?
           → Who runs competitive teardown (2–3 competitor flows)?
           → When is the next sync?

0:58–1:00  Close — Noam names the 1 decision made today
```

---

## Pre-Meeting Checklist

| Item | Owner | Deadline | Priority |
|------|-------|----------|----------|
| Step-level funnel (app open → lobby, 90-day) | Oded | 2 days before | 🔴 Blocker |
| Segmentation: by channel + device | Oded | 2 days before | 🟡 High |
| Legally mandatory fields list | Goni/Ifat | Before meeting | 🟡 High |
| Feasibility estimate: SSO, form redesign, SDUI | Itay | During meeting | 🟢 Nice |
| Competitor registration flows (2–3) | Noam | Before meeting | 🟡 High |

---

## Post-Meeting Decision Tree

```
If top branch = friction/form:
  → OST Workflow 4 (Generate solutions) → PRD → client spec

If top branch = method mismatch (SSO):
  → Feasibility spike with Itay → A/B test plan

If top branch = trust/signals:
  → User research plan (5 sessions: observe registration live)

If top branch = sequencing (register later):
  → Competitive teardown → strategy doc → escalate to Shir
    (architectural change — needs alignment)
```

---

## Risks & Assumptions

| Item | Confidence | Note |
|------|-----------|------|
| These are the right opportunity branches | Medium | Based on user journey + industry patterns. Could be missing Papaya-specific issues (e.g., bugs). |
| Funnel data will reveal the winner | High | If Oded has the data, this should be clear-cut. |
| Legal constraints matter here | High | Real-money gaming = KYC requirements. Some fields non-negotiable. |
| SSO is high-ROI | Medium | High ROI but client-side = slow deploy. ▲ Confirm SDUI feasibility with Itay. |

---

## Next Action

Message Oded today with the data request: step-level funnel, 90 days, by channel + device + OS. Set the meeting for when that data is ready.

---

## Related
→ [[papaya/projects/registration-improvement/00-brief|Project Brief]]
→ [[papaya/org/strategy/the papaya user journey has five gates before a player reaches cash play|User Journey Gates]]
→ [[PM-Knowledge-Base/07-Retention-Engagement/activation-framework|Activation Framework]]
→ [[PM-Knowledge-Base/08-Data-Analytics/mixpanel-measurement-framework|Mixpanel Measurement Framework]]
→ [[PM-Knowledge-Base/02-Discovery-Validation/opportunity-solution-tree|Opportunity Solution Tree]]
