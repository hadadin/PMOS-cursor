---
type: output
tags: [registration, discovery, branches, metrics, ost, mixpanel, activation, altitude-map]
created: 2026-03-30
status: draft
skill: mixpanel-metrics + pm-opportunity-solution-tree + activation-framework + altitude-maps
project: registration-improvement
---

# Registration Improvement — Four Branches, Ideas & Metrics Framework

## Branch Decomposition

```
Registration Conversion Funnel
│
├── A. Registration Trigger           ← What causes the user to see the reg screen?
│       └── Sub-question: how much value did they absorb before hitting it?
│
├── B. Trigger Timing                 ← When in the session/journey does the trigger fire?
│       └── Sub-question: are we asking too early, before intent is formed?
│
├── C. Registration Form              ← The form itself: UI, UX, copy
│       └── Sub-question: is the friction in the asking or the design?
│
└── D. Account Verification           ← Phone-based verification step
        └── Sub-question: is this a leakage point or a trust moment we're wasting?
```

---

## Branch A: Registration Trigger — Value Left on the Table

**Problem statement**: The trigger fires at a fixed step, regardless of how much value the user has accumulated. A user with low value seen = low motivation to register. The question: are we triggering too soon?

### Ideas

| Idea | Description | Effort | Impact | Deploy |
|------|-------------|--------|--------|--------|
| Value-first: add a second free tournament before trigger | More sunk cost + value seen before wall | Medium | High | Client (slow) |
| Rewrite trigger screen copy to reflect value just seen | "You finished top 3 — register to play for real cash" | Low | Medium | SDUI |
| Behavioral trigger (user taps "Play Cash") | Fire when user self-selects into intent | Medium | High | Backend |
| Channel-segmented trigger timing | Paid ad users (high intent) trigger earlier than organic | High | High | Backend |

**Key principle**: Every additional unit of value the user accumulates before seeing the trigger increases their reason to complete registration. The trigger screen should feel like a reward, not a gate.

---

## Branch B: Trigger Timing — Session Position & Time-in-Game

**Problem statement**: Timing has two dimensions — funnel position (how many steps in) and session state (how engaged is the user right now). Both are currently fixed. Both could be dynamic.

### Timing Dimensions

- **Funnel position**: after how many steps does trigger fire? (currently: after 2 tutorial tournaments)
- **Time in session**: has the user been in the app 2 minutes or 12?
- **Re-engagement timing**: for users who bounced on trigger, when do we re-surface it?
- **Day/time patterns**: casual mobile users convert differently on weekend afternoons vs. weekday evenings

### Ideas

| Idea | Description | Effort | Impact | Deploy |
|------|-------------|--------|--------|--------|
| Mid-FTUE trigger (after game 1 win, not game 2) | Trigger at emotional peak, not after cooldown | Low-Med | High | Backend |
| Session-length threshold (≥4 min before trigger fires) | Under threshold → send to another free game | Medium | Medium | Backend |
| Re-trigger sequence for abandoners | Different re-engagement depending on how far they got | Medium | High | Backend + Push |
| Time-of-day/week trigger optimization | Hold trigger for high-conversion windows | Low | Low-Med | Backend |

▲ Session-length gating requires `session_start` instrumentation at trigger point.

---

## Branch C: Registration Form — UI, UX & Messaging

**Problem statement**: The form is a sequence of friction points. Any one can cause abandonment. Improvements decompose into three sub-layers: UI (visual design), UX (interaction flow), and messaging (copy).

### UI Ideas

| Idea | Description | Effort | Impact | Deploy |
|------|-------------|--------|--------|--------|
| Progressive multi-step form | Show one field group at a time, not a wall | High | High | Client (slow) |
| Apple/Google Sign-In | Collapse form into 1 tap; implicit trust signal | High | Very High | Client (slow) |

▲ Confirm with Goni whether SSO introduces KYC complications.

### UX Ideas

| Idea | Description | Effort | Impact | Deploy |
|------|-------------|--------|--------|--------|
| Progress indicator ("Step 2 of 3") | Users know how much effort remains | Low | Medium | Client or SDUI |
| Auto-advance after valid input | Cursor moves to next field automatically | Low | Medium | Client |
| Real-time inline field validation | Green checkmark as user types correctly | Medium | Medium | Client |

### Messaging Ideas

| Idea | Description | Effort | Impact | Deploy |
|------|-------------|--------|--------|--------|
| Benefit-framed CTA copy | "Join and Play for Cash" vs "Sign Up" | Low | Low-Med | SDUI |
| Persistent value reminder on form screen | "1 step away from your first cash tournament" | Low | Medium | SDUI |
| Value-exchange field labels | "Confirm you're 18+ to play" vs "Date of Birth" | Low | Low-Med | SDUI |

**Key principle**: Every label and button is a micro-decision. Each should reduce cognitive load and remind users why they're completing the form.

---

## Branch D: Account Verification — The Silent Killer

**Problem statement**: Phone verification is legally non-negotiable (KYC / fraud). But it introduces a mandatory context switch (app → SMS → return). Each context switch is a drop-off opportunity. Goal: collapse the time and cognitive cost without removing the step.

### Ideas

| Idea | Description | Effort | Impact | Deploy |
|------|-------------|--------|--------|--------|
| Pre-fill phone via iOS autofill API | Device's registered number pre-entered, user confirms | Low-Med | High | Client |
| Auto-read OTP via iOS keyboard autofill | System surfaces code in keyboard — no switching to Messages | Medium | Very High | Client |
| Extend OTP expiry window | 2 min → 10 min; more time for user to return | Low | Medium | Backend |
| Prominent one-tap "Resend code" | Immediate resend without hunting for it | Low | Medium | Client |
| Re-engage verification abandoners via push/SMS | "Your code expired — tap to finish registration" | Medium | High | Backend |
| Add explanation copy for why phone is required | "Required for account security and real-money compliance" | Low | Low-Med | SDUI |

▲ Check with Makar if iOS autofill API is already integrated. If not, this is a high-priority fast win.
▲ Verification abandoners (entered phone, never verified) are the highest-intent dropped cohort in the entire funnel. They are uniquely recoverable.

---

## Metrics Framework: Three-Level Altitude Map

### The Altitude Structure

```
ALTITUDE 1 — Company (VP Platform / Shir)
  └── Cash deposited ($) / DAU
  └── Registration → First Deposit conversion rate (%)

ALTITUDE 2 — Domain (Noam owns) ← OKR LEVEL
  └── Registration completion rate (%)
      [Verified accounts / users who see trigger for first time]
  └── Time to first verified account (median minutes)
  └── Funnel step drop-off rate (% leaving at each step)

ALTITUDE 3 — Branch diagnostics ← DIAGNOSTIC LEVEL
  ├── Branch A: Trigger conversion metrics
  ├── Branch B: Timing / session metrics
  ├── Branch C: Form interaction metrics
  └── Branch D: Verification completion metrics
```

---

### Altitude 2 Scorecard (Noam's OKR metrics)

| Metric | Definition | Baseline | Target | Cadence | Owner |
|--------|-----------|----------|--------|---------|-------|
| Registration completion rate | Verified accounts / first trigger views | ▲ TBD (Oded) | +X pp in Q2 | Weekly | Noam |
| Time to first verified account | Median minutes from trigger seen to verified | ▲ TBD | Reduce by 30% | Weekly | Noam |
| Funnel step drop-off | % leaving at each step | ▲ TBD | Identify top-2 drop steps | One-time → monthly | Oded |

---

### Altitude 3: Branch-Level Metric Scorecards

#### Branch A — Trigger Metrics

| Metric | Definition | Event Instrumentation |
|--------|-----------|----------------------|
| Trigger conversion rate | % who see trigger → start registration | `reg_trigger_viewed` → `reg_started` |
| Trigger-to-start by channel | Above, segmented by acquisition channel | Backend segmentation |
| Value absorbed at trigger | # free tournaments completed before trigger fires | `tournament_completed` count at `reg_trigger_viewed` time |

#### Branch B — Timing Metrics

| Metric | Definition | Event Instrumentation |
|--------|-----------|----------------------|
| Session length at trigger | Median minutes in session when trigger fires | `session_start` → `reg_trigger_viewed` delta |
| Trigger conversion by session length bucket | <2min / 2–5min / 5–10min / 10min+ | Segment Branch A metric by session length |
| Re-trigger conversion rate | % of abandoners who convert on re-trigger | `reg_abandoned` cohort → subsequent `reg_completed` |

#### Branch C — Form Metrics

| Metric | Definition | Event Instrumentation |
|--------|-----------|----------------------|
| Form start-to-submit rate | % who start form and submit | `reg_form_started` → `reg_form_submitted` |
| Per-field drop-off | Which field causes most abandonment | Field focus/blur events + abandonment at each field |
| Form completion time | Median seconds from started to submitted | Timestamp delta |
| Error rate per field | % of submissions with validation errors per field | Error event by field name |
| SSO uptake rate (post-launch) | % choosing Apple/Google vs. manual | Auth method event |

#### Branch D — Verification Metrics

| Metric | Definition | Event Instrumentation |
|--------|-----------|----------------------|
| OTP entry rate | % who receive OTP and enter it | `otp_sent` → `otp_entered` |
| OTP expiry rate | % of OTPs that expire before entry | `otp_sent` → `otp_expired` without `otp_entered` |
| OTP resend rate | % requesting a resend | `otp_resend_requested` |
| Verification abandoner cohort size | # who entered phone but never verified | `phone_submitted` without `verification_completed` |
| Re-engagement conversion | % of abandoner cohort recovered via push/SMS | `re_engage_sent` → `verification_completed` |

---

### The Single Most Valuable Funnel View (bring to exploration meeting)

```
100% — saw trigger
  → ?% — started form
    → ?% — submitted form
      → ?% — entered phone number
        → ?% — completed OTP verification
          → ?% — reached lobby (= registered user)
```

Each gap maps to one branch. Biggest gap = first branch to solve.

---

### Guardrail Metrics (don't move these negatively)

| Metric | Risk | Branch exposure |
|--------|------|-----------------|
| Fraud/bot registration rate | SSO and reduced form fields can attract fraud | A, C |
| Time-to-first-deposit | Faster reg is only good if it predicts deposit intent | All |
| D7 return rate of registered users | Registration quality > registration quantity | All |

---

## Related
→ [[papaya/projects/registration-improvement/00-brief|Project Brief]]
→ [[papaya/projects/registration-improvement/01-discovery/exploration-meeting-plan|Exploration Meeting Plan]]
→ [[PM-Knowledge-Base/07-Retention-Engagement/activation-framework|Activation Framework]]
→ [[PM-Knowledge-Base/08-Data-Analytics/altitude-maps|Altitude Maps]]
→ [[PM-Knowledge-Base/08-Data-Analytics/mixpanel-measurement-framework|Mixpanel Measurement Framework]]
→ [[PM-Knowledge-Base/10-Frameworks-Reference/onboarding-optimization|Onboarding Optimization]]
