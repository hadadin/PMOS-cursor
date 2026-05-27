---
name: data-data-storytelling
description: |
  Create compelling data narratives for stakeholders using the Context-Cause-Consequence-Recommendation arc. Includes visualization selection and progressive-disclosure dashboard design.

  TRIGGERS: Use when presenting data to stakeholders, building a data narrative, designing a dashboard, or turning analysis into a recommendation.
topic: data
subtopic: communication
output: Data story document with narrative arc, visualization plan, dashboard design
kb-source: PM-Knowledge-Base/08-Data-Analytics/metrics-frameworks.md
---

# Data Storytelling

> **One-liner**: Turn analysis into decisions using the four-beat narrative arc (Context → Cause → Consequence → Recommendation) with visualization selection and progressive-disclosure dashboards.

---

## When to Use

- Presenting analysis results to stakeholders
- Building a dashboard for a product area
- Turning an experiment result into a ship/kill decision
- Quarterly business review preparation
- Communicating metrics to non-technical audiences

---

## Required Inputs

- **Analysis results**: Data, findings, and insights
- **Target audience**: Who you're presenting to (exec, eng, cross-functional)
- **Decision to inform**: What action should this data drive?
- **Available tools**: Visualization/dashboard platform
- **Time constraint**: How much time the audience has

---

## The Framework

### Step 1: Define the Audience

| Audience | Time | Cares About | Format |
|----------|------|-------------|--------|
| Executive | 30 seconds | Impact, decisions needed | Headline + 1 chart |
| Manager | 2 minutes | Trends, segment breakdown | Dashboard view |
| Analyst | 10+ minutes | Methodology, raw data | Full report |

### Step 2: Build Narrative Arc

1. **Context**: Why are we looking at this? What's the business situation?
2. **Cause**: What's happening in the data? What's the insight?
3. **Consequence**: So what? What does this mean for the business?
4. **Recommendation**: What should we do? Who owns it? By when?

### Step 3: Select Visualizations

| Data Type | Best Chart | Avoid |
|-----------|-----------|-------|
| Trend over time | Line chart | Pie chart |
| Category comparison | Bar chart | 3D bars |
| Part of whole | Stacked bar, treemap | Pie (>5 slices) |
| Correlation | Scatter plot | Dual-axis line |
| Distribution | Histogram, box plot | Bar chart |
| Funnel conversion | Funnel chart | Stacked bar |
| Retention cohorts | Heatmap | Line (>5 cohorts) |

### Step 4: Design Dashboard (Progressive Disclosure)

| Layer | Content | Audience |
|-------|---------|----------|
| Headline | 3–5 key numbers + trend arrows | Executives |
| Detail | Charts with segment breakdowns | Managers |
| Appendix | Raw data, methodology, caveats | Analysts |

---

## Output Template

```markdown
# Data Story: [Title]

## Audience & Context
- **For**: [Who]
- **Decision**: [What this should inform]
- **Time available**: [How long they have]

---

## Narrative

### Context
[Why we're looking at this. Business situation. 2–3 sentences.]

### Cause
[What the data shows. Key insight. Supported by data.]

### Consequence
[What this means for the business. Quantified impact.]

### Recommendation
[What to do. Who owns it. By when.]

---

## Key Findings

| # | Finding | Supporting Data | Visualization |
|---|---------|----------------|---------------|
| 1 | [Insight] | [Data point] | [Chart type] |
| 2 | [Insight] | [Data point] | [Chart type] |
| 3 | [Insight] | [Data point] | [Chart type] |

---

## Dashboard Design

### Headline Layer (Executive View)
| Metric | Value | Trend | Status |
|--------|-------|-------|--------|
| [KPI 1] | [Value] | ↑/↓/→ | ✅/⚠/❌ |

### Detail Layer (Manager View)
[Charts and segment breakdowns]

### Appendix
- Data sources: [List]
- Methodology: [How calculated]
- Caveats: [Data quality, sample size, correlation vs causation]

---

## Recommended Actions

| Action | Owner | Timeline | Expected Impact |
|--------|-------|----------|----------------|
| [Action] | [Who] | [When] | [What changes] |

---

## ▲ Assumptions
- [Assumption]

## Caveats
- [Data quality note]
- [Sample size note]
```

---

## Related Frameworks

- [[metrics-audit]] — Ensure the metrics in the story are valid
- [[altitude-map]] — Connect feature metrics to company-level goals
- [[experiment-design]] — Designing experiments based on story insights
- [[stakeholder-update]] — Formatting data stories for stakeholder updates
