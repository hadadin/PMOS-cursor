---
name: metrics-audit
description: |
  Audit existing metrics and convert vanity metrics to actionable ones. Assess which metrics drive decisions, identify gaps, and create a clean measurement system.
  TRIGGERS: "Audit my metrics", "Which metrics should I track", "My dashboard is too big", "Are these metrics actionable", "Clean up my KPIs"
topic: data
subtopic: metrics
output: Markdown metrics inventory with classification (Actionable/Vanity/Diagnostic), fixes, and deletions
kb-source: PM-Knowledge-Base/08-Data-Analytics/mixpanel-measurement-framework.md, PM-Knowledge-Base/08-Data-Analytics/metrics-frameworks.md
---

# Metrics Audit: Actionable vs Vanity vs Diagnostic

> **One-liner**: Classify every metric you're tracking as Actionable (drives decisions), Vanity (looks good, drives nothing), or Diagnostic (helps explain other metrics). Delete vanity, clean up diagnostic, keep actionable.

---

## When to Use

- Your dashboard has 30+ metrics and nobody knows which ones matter
- Metrics aren't actually driving product decisions
- Different teams define the same metric differently
- You want to know which metrics to cut
- Building a new metrics system and want to avoid bloat

---

## Required Inputs

- **List of all current metrics**: Every metric on your dashboards
- **How each metric is used**: What decision does it support? (or does it?)
- **Known problems**: Conflicting definitions? Noisy metrics? Gaps?
- **Team priorities**: What decisions does the team *need* to make?

---

## The Framework

### Step 0: Apply a Metrics Framework

Before classifying individual metrics, assess your overall metrics system using one or both frameworks:

**AARRR (Pirate Metrics)** — organizes metrics along the growth lifecycle:
- Acquisition → Activation → Retention → Referral → Revenue
- Best for: Growth-focused products, funnel optimization

**HEART** — organizes metrics around user experience quality:
- Happiness → Engagement → Adoption → Retention → Task Success
- Best for: UX-focused products, experience quality measurement

Use AARRR or HEART to check coverage: are you measuring all stages, or only some? Gaps in coverage = blind spots in decision-making.

### Step 1: Classify Each Metric

Use this rubric to assess every metric:

| Classification | Definition | Example | What to do |
|---|---|---|---|
| **Actionable** | Directly informs a decision; moving it → action | Conversion rate: if it drops, we investigate UX | KEEP |
| **Vanity** | Looks good but doesn't drive decisions | Total downloads, total signups (without quality context) | DELETE |
| **Diagnostic** | Explains another metric; not a primary decision lever | Browser type breakdown; helps diagnose platform gaps | KEEP (but secondary) |

**Key test:** "If this metric moved 5% up/down, would we do something?" If no → vanity.

### Step 2: Score Each Metric

Use this 5-point rubric:

| Criterion | Score 1-5 | Examples |
|-----------|-----------|----------|
| **Actionability** | Is it tied to a real decision? | 5: "if D7 drops, we reduce sign-ups to investigate"; 1: "total visits" |
| **Sensitivity** | Does it move with product changes? | 5: Feature adoption; 1: Browser type (rarely changes) |
| **Interpretability** | Is the metric clear to non-analysts? | 5: "% of users who paid"; 1: "weighted engagement index" |
| **Predictiveness** | Does it predict future outcomes? | 5: D7 retention predicts D30; 1: Page views don't predict churn |
| **Scope** | Is it the right size? (Not too broad/narrow) | 5: "D7 retention for all users"; 1: "D7 retention for beta test group" |

**Scoring:**
- 20-25 points: **Keep as primary metric**
- 15-20 points: **Keep as secondary/diagnostic**
- 10-15 points: **Consider cutting; needs a purpose**
- <10 points: **Delete** (vanity or noise)

### Step 3: Audit for Common Vanity Metric Traps

**Vanity metric red flags:**

| Red Flag | Example | How to Fix |
|----------|---------|-----------|
| Raw counts without context | "5M users" | Add quality: "5M registered; 100K active this week" |
| Growth without health | "10% MoM signup growth" | Measure with retention: "growth + D30 retention" |
| No action threshold | "Desktop vs mobile traffic" | Add decision: "if mobile <40%, redesign mobile" |
| Cumulative without freshness | "Total video views" | Use rolling: "videos watched this week" |
| Normalized wrong | "Total comments" (raw count) | Normalize: "comments per active user" |

### Step 4: Create the Fixes Table

For each vanity or problematic metric, propose a replacement:

| Current Metric | Type | Problem | Replacement Metric | Action |
|---|---|---|---|---|
| Total downloads | Vanity | No quality signal | % of downloads that become active users (within 7 days) | Keep replacement; delete original |
| Time-on-site (avg) | Diagnostic | Can be gamed by autoplay; doesn't predict retention | Sessions per user OR engagement score weighted by action type | Rename; add guardrail |
| Feature X adoption (% of all users) | Diagnostic | Not normalized; grows w/ total users | % of engaged users who adopted Feature X | Clarify definition; keep as secondary |

### Step 5: Create Leading/Lagging Pairs

Every lagging metric (outcome) should have a leading metric (predictor) to enable faster feedback.

| Lagging Metric (Outcome) | Leading Metric (Predictor) | Link Evidence |
|---|---|---|
| D30 retention (monthly check) | D1 onboarding completion (daily check) | Users who complete onboarding have 2.3x D30 retention |
| Revenue (monthly) | Weekly active payers (weekly) | WAP predicts next month's revenue (r=0.92) |
| Churn (monthly) | Session frequency drop (weekly) | Users with 50% session drop have 80% monthly churn |

### Step 6: Create "If This Changes, We Do X" Table

The final test: every primary metric should have a clear decision rule.

| Metric | Threshold | Action | Owner |
|---|---|---|---|
| D7 retention | Down >2% week-over-week | Escalate to product lead; start retention investigation | Retention PM |
| Feature X adoption | Down >3% from launch baseline | Pause other features; focus on Feature X improvements | Product PM |
| Support tickets | Up >10% | Investigate bugs; may need to hold feature launch | CS lead |
| ARPU | Down >5% monthly | Review monetization strategy; check for pricing bugs | Growth PM |
| Activation rate | Down >5% from baseline | Redesign onboarding; may need gating changes | Onboarding PM |

---

## Output Template

```markdown
# Metrics Audit: [Product Area]

## Framework Coverage Check

### AARRR Coverage
| Stage | Metrics Tracked | Gap? |
|-------|----------------|------|
| Acquisition | [List] | [Yes/No] |
| Activation | [List] | [Yes/No] |
| Retention | [List] | [Yes/No] |
| Referral | [List] | [Yes/No] |
| Revenue | [List] | [Yes/No] |

### HEART Coverage
| Dimension | Metrics Tracked | Gap? |
|-----------|----------------|------|
| Happiness | [List] | [Yes/No] |
| Engagement | [List] | [Yes/No] |
| Adoption | [List] | [Yes/No] |
| Retention | [List] | [Yes/No] |
| Task Success | [List] | [Yes/No] |

---

## Current Metric Inventory (Grouped by Category)

### Acquisition
- [Metric 1]: [description] — [current value]
- [Metric 2]: [description] — [current value]

### Activation
- [Metric 1]: [description]
- [Metric 2]: [description]

### Retention & Engagement
- [Metric 1]: [description]

### Revenue
- [Metric 1]: [description]

### Quality / Health
- [Metric 1]: [description]

---

## Classification & Scoring

| Metric | Type | Actionability | Sensitivity | Interpretability | Predictiveness | Scope | Total | Verdict |
|--------|------|-------|--------|--------|--------|-------|-------|---------|
| [Metric 1] | Actionable | 5 | 5 | 5 | 4 | 5 | **24** | **KEEP** |
| [Metric 2] | Vanity | 2 | 1 | 4 | 1 | 3 | **11** | **DELETE** |

---

## Vanity Metric Fixes

| Current Metric | Problem | Replacement | New Definition | Action |
|---|---|---|---|---|
| [Vanity metric 1] | [Why it's vanity] | [Better metric] | [Definition] | Delete old; track new |

---

## Leading/Lagging Pairing

| Lagging Metric | Leading Metric | Link |
|---|---|---|
| [outcome, monthly] | [predictor, weekly] | [Evidence + correlation] |

---

## Decision Rules ("If Changes, We Do X")

| Metric | Threshold | Action | Owner | Cadence |
|--------|-----------|--------|-------|---------|
| [Primary metric] | [Threshold] | [Action] | [Owner] | [Daily/Weekly] |

---

## Deletions (Stop Tracking)

| Metric | Reason for Deletion |
|--------|-------------------|
| [Metric 1] | [Vanity, no decision tied to it] |
| [Metric 2] | [Redundant with [Other metric]] |

---

## New Metrics to Add

| New Metric | Why We Need It | Owner |
|-----------|---|---|
| [Metric] | [Decision it supports] | [Owner] |

---

## Metric Governance

- **Single source of truth**: [Tool/dashboard where definitive metrics live]
- **Definition standard**: All metrics must have owner, formula, time window, inclusion/exclusion rules
- **Review cadence**: [Weekly/monthly definition audits]
- **Change process**: [Who approves metric definition changes]

---

## Transition Plan

**Phase 1 (Week 1)**: Announce deletions and fixes; give teams warning
**Phase 2 (Week 2)**: Turn off vanity metrics on dashboards; migrate to replacement metrics
**Phase 3 (Week 3)**: All teams using new metrics; old metrics fully deprecated
**Phase 4 (Month 2)**: Review adoption; refine decision rules based on usage

---

## Risks & Watch-outs
▲ [Assumption 1]
⚠ [Risk 1: e.g., "Teams might resist losing their favorite metric"]

## Open Questions
- Which metrics are correlated (should one be deleted)?
- Are there missing metrics for [decision type]?

## Next 2 Actions
1. [Action—often: Get team feedback on proposed deletions]
2. [Action—often: Build replacements; migrate dashboards]
```

---

## Quality Checklist

Before shipping:
- [ ] Every metric classified (Actionable/Vanity/Diagnostic)
- [ ] Vanity metrics either deleted or fixed with replacements
- [ ] Every primary metric has a decision rule
- [ ] Leading + lagging metrics paired
- [ ] New metrics clearly tied to team decisions
- [ ] Definitions include formula, owner, time window
- [ ] Assumptions marked with ▲
- [ ] Transition plan addresses team concerns

---

## Common Vanity Metric Patterns (Watch For)

1. **Raw counts**: "5M users" → Replace with "5M registered; 100K weekly active"
2. **Growth without retention**: "20% MoM growth" → Pair with "D30 retention" to show quality
3. **No action threshold**: "Mobile vs desktop split" → Change to "If mobile <40% of sessions, redesign mobile UX"
4. **Cosmetic changes**: "Page load time" → Focus on impact: "% of users experiencing slow loads"
5. **Feature-level without business context**: "Feature X adoption 15%" → "Does Feature X adoption predict retention?"

---

## Visual Output

Create a simple matrix:

```
           Actionable
              ↑
              │        KEEP THESE
              │        (Primary KPIs)
              │
    ──────────┼──────────→ Sensitivity
              │
              │    SECONDARY
              │    (Diagnostic)
              │
            Vanity        DELETE
              ↓            THESE
```

---

## Output Conventions

- Mark assumptions with ▲
- Mark risks with ⚠
- Score sheet clearly shows which metrics to keep/delete
- Decision rules table is actionable (if X, then owner does Y)
- End with: Transition Plan + Open Questions + Next 2 Actions
- Confidence Level (High / Medium / Low)
