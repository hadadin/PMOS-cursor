---
name: data-business-analytics
description: |
  Revenue metrics framework, monetization funnel diagnostics, satisfaction measurement (NPS/CSAT/CES), and impact/ROI readouts.
  TRIGGERS: When connecting product work to business outcomes, designing revenue analytics, measuring satisfaction, or proving ROI of a shipped change.
topic: data
subtopic: business-analytics
output: Revenue KPI framework OR satisfaction measurement plan OR impact assessment with ROI model
kb-source: PM-Knowledge-Base/08-Data-Analytics/metrics-frameworks.md
---

# Business Analytics — Revenue, Satisfaction, Impact

> **One-liner**: Connect product analytics to business outcomes through revenue frameworks, satisfaction measurement, and impact/ROI readouts.

---
## When to Use
- Designing or auditing monetization analytics
- Building a satisfaction measurement system (NPS/CSAT/CES)
- Proving business value of a shipped product change
- Presenting impact to leadership in business terms

---
## Required Inputs
- **Monetization model:** Pricing, tier structure, payment providers
- **Baseline metrics:** Current revenue, conversion rates, satisfaction scores
- **Feature/change details:** What shipped, who it impacts, release dates
- **BI tooling:** Warehouse, dashboards, survey tools available

---
## Three Frameworks

### 1. Revenue Metrics + Monetization Funnel

| Component | Output |
|-----------|--------|
| Revenue KPI set | MRR/ARR, ARPU, CLV, GRR/NRR |
| Monetization funnel | Initiate purchase → payment steps → success |
| Drop-off diagnostics | Error reasons, provider issues, geo splits |
| Segmentation | Tier, geo, channel, payer cohorts |
| Upgrade path analysis | Triggers, time-to-upgrade patterns |
| Forecasting | Baseline + scenario ranges |

### 2. Satisfaction Measurement (NPS / CSAT / CES)

| Metric | Use When | Trigger Moment |
|--------|----------|----------------|
| **NPS** | Brand loyalty, long-term sentiment | After meaningful product milestones |
| **CSAT** | Satisfaction with specific interaction | Immediately after transaction or support close |
| **CES** | Effort required to complete a task | After key product flows |

Key outputs:
- Which metric where + rationale
- Survey triggers (exact moments) and channels
- Question wording (1 primary + 1 follow-up "why")
- Segmentation plan (promoters/passives/detractors)
- Operational loop: who reviews, cadence, how it feeds the roadmap

### 3. Impact Assessment + ROI Readout

| Component | Output |
|-----------|--------|
| Change summary | What shipped, who impacted, expected outcome |
| Metric plan | Primary + secondary, leading + lagging, baseline period |
| ROI model | Costs, benefits, sensitivity ranges |
| Confounders | Seasonality, campaigns, parallel releases + mitigation |
| Results template | What changed, why, what to do next |

---
## Output Conventions
- Mark cost estimates with ▲
- End with: Risks, Open Questions, Next 2 Actions
- Include confidence level: High / Medium / Low
- Confounders section is mandatory for impact assessments

---
## Cross-References
- [[north-star-definition]] — the metric tree this connects to
- [[metric-hierarchy]] — L1/L2 metrics that feed revenue
- [[unit-economics]] — CAC, LTV, payback analysis
- [[experiment-design]] — A/B design for proving impact
