---
name: data-data-literacy
description: |
  Build data confidence, structure rigorous explorations, and frame decision-first questions. The "think before you measure" skill.
  TRIGGERS: When data quality is uncertain, before running analysis, when translating business problems into data questions, or when analytical pitfalls (confounders, Simpson's paradox, selection bias) are a risk.
topic: data
subtopic: analytical-thinking
output: Data confidence framework OR structured exploration plan OR decision-first question templates
kb-source: PM-Knowledge-Base/08-Data-Analytics/experimentation.md
---

# Data Literacy — Confidence, Exploration, Questions

> **One-liner**: Think before you measure — build trust in data, explore without false conclusions, and ask the right questions before diving in.

---
## When to Use
- Data quality is uncertain ("can we trust these numbers?")
- Before running any major analysis or exploration
- Translating a vague business problem into precise data questions
- Risk of analytical pitfalls (confounders, selection bias, Simpson's paradox)
- Briefing analysts or data teams

---
## Required Inputs
- **Business objective:** Decision at stake and levers you control
- **Data sources:** Warehouse, BI tools, event pipeline
- **Known issues:** Data quality problems, gaps, SLAs
- **Hypotheses:** What you think is happening and why

---
## Three Frameworks

### 1. Building Confidence with Data

Audit and fix data quality before relying on metrics.

| Dimension | Check |
|-----------|-------|
| **Accuracy** | Do numbers match reality? Cross-validate. |
| **Completeness** | Missing events, users, timeframes? |
| **Timeliness** | How stale is the data? Refresh cadence? |
| **Consistency** | Same metric, different tools, same number? |

Outputs: validation checks + thresholds + alerting, metric dictionary with versioning, confidence roadmap (fixes by priority with owners/dates).

### 2. Interpreting & Exploring Data

Structure rigorous exploration that avoids false conclusions.

**Exploration plan:** distributions, trend vs seasonality, outliers
**Cuts:** cohorts, segments, devices/channels, geography
**Causality cautions:**

| Pitfall | What Goes Wrong |
|---------|-----------------|
| **Confounders** | A third variable drives both apparent cause and effect |
| **Selection bias** | Users measured aren't representative of users you care about |
| **Simpson's paradox** | Aggregate trend reverses when you segment the data |

Output: Insight → Action list with expected impact and tests

### 3. Asking Good Data Questions

Translate business problems into decision-first questions before asking analysts for data.

**Template:** "To decide [X], we need to know [Y], using [Z]"

| Component | Purpose |
|-----------|---------|
| Decision brief | Decision, options, criteria, risks |
| Question templates | Each maps to a decision and a metric/cut |
| Research/experiment backlog | Remaining unknowns to resolve |

This prevents "can you pull this data?" from being interpreted 10 different ways.

---
## Output Conventions
- Mark assumptions with ▲
- State hypotheses before exploration (prevents fishing trips)
- Each question must map to a decision and a metric
- End with: Risks, Open Questions, Next 2 Actions

---
## Cross-References
- [[metrics-audit]] — clean vanity vs actionable metrics
- [[experiment-design]] — test hypotheses identified in exploration
- [[north-star-definition]] — the KPI tree that data literacy supports
- [[altitude-map]] — linking data to strategic altitude
