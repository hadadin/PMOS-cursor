---
name: data-dashboard-spec
description: |
  Produce a developer-ready dashboard specification with SQL/pseudo-queries, dimensions, filters, ownership, alerting, and metric glossary.
  TRIGGERS: When handing off metric requirements to engineering or BI, building a retention/engagement/revenue dashboard, or when metric definitions need to be codified for the data team.
topic: data
subtopic: instrumentation
output: Dashboard spec with charts, queries, dimensions, owners, alerts, SLA, and metric glossary
kb-source: PM-Knowledge-Base/08-Data-Analytics/instrumentation.md
---

# Dashboard Spec — Developer-Ready

> **One-liner**: Translate metric definitions into a technical dashboard spec that an engineer or BI analyst can build without a follow-up meeting.

---
## When to Use
- Handing off dashboard requirements to engineering or BI
- After completing a metrics/retention/growth workstream
- When metric definitions live only in someone's head (liability)
- Building any operational dashboard with SLAs

---
## Required Inputs
- **Metric specs:** Names, definitions, formulas, XaY format where applicable
- **Source tables:** Actual table and column names from warehouse
- **BI tooling:** Looker, Mixpanel, Tableau, custom, etc.
- **Refresh cadence:** Real-time, hourly, daily, weekly
- **Stakeholders:** Who owns each metric, who gets alerts

---
## Output Template

```markdown
# Dashboard Spec: [Dashboard Name]

## Charts
| Chart | Metric | Visualization | Granularity |
|-------|--------|--------------|-------------|
| [Chart name] | [Metric name] | Line/Bar/Table | Daily/Weekly |

## Queries (SQL / Pseudo-SQL)
### [Metric Name]
- Definition: [plain English]
- Formula: [SQL or pseudo-query]
- Source: [table.column]
- Filters: [exclusions, segments]

## Dimensions & Filters
| Dimension | Values | Default |
|-----------|--------|---------|
| Platform | iOS, Android, Web | All |
| Segment | New, Returning, VIP | All |

## Ownership & Alerts
| Metric | Owner | Alert Threshold | Channel |
|--------|-------|----------------|---------|
| [Metric] | [Name] | [Condition] | Slack / Email |

## SLA
- Refresh: [cadence]
- Data freshness: [max lag]
- Uptime: [target]

## Metric Glossary
| Term | Definition | Formula |
|------|-----------|---------|
| [Metric] | [Plain English] | [Calculation] |
```

---
## Output Conventions
- Include actual table/column names (not placeholders)
- Metric glossary is the most important section for long-term health
- Mark unknown source tables with ▲
- End with: Risks, Open Questions, Next 2 Actions

---
## Cross-References
- [[instrumentation-plan]] — event taxonomy that feeds the dashboard
- [[metric-hierarchy]] — the KPI structure the dashboard visualizes
- [[retention-funnel]] — retention-specific dashboard patterns
- [[business-analytics]] — revenue and satisfaction metrics to include
