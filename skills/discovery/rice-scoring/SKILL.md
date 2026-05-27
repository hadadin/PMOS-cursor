---
name: discovery-rice-scoring
description: |
  RICE+ opportunity scoring framework: Reach × Impact ÷ Effort × Confidence. Produces ranked opportunities with sensitivity analysis and clear field definitions. Includes practical math and caveats.

  TRIGGERS: Use when prioritizing multiple validated opportunities, comparing feature ideas, preparing roadmap, or getting data-driven consensus on prioritization.
topic: discovery
subtopic: business-case
output: RICE scoring spreadsheet, ranked opportunity list, sensitivity analysis, prioritization memo
kb-source: PM-Knowledge-Base/02-Discovery-Validation/opportunity-validation.md, PM-Knowledge-Base/10-Frameworks-Reference/prioritization-methods.md
---

# RICE+ Opportunity Scoring

> **One-liner**: Score opportunities using RICE (Reach × Impact ÷ Effort × Confidence) with explicit field definitions, practical math, and sensitivity analysis to drive data-informed prioritization.

---

## When to Use

- Prioritizing between multiple validated opportunities
- Preparing roadmap (Q1/Q2/Q3 planning)
- Getting alignment on feature prioritization across stakeholders
- Comparing opportunities of different sizes and complexity
- Need to answer "Should we build X or Y?"
- Presenting feature trade-offs to leadership

---

## Required Inputs

- **Baseline metrics**: Current conversion, engagement, or revenue metrics
- **Time horizon**: What timeframe are we evaluating? (Quarter, year?)
- **Staffing assumptions**: How many engineers/designers/QA available?
- **Candidate ideas**: 3–10 features/opportunities to compare
- **Available capacity**: Total weeks of engineering time available
- **Prior research**: Evidence from customer conversations, data analysis, competitive analysis

---

## The RICE Framework

### RICE Formula

**RICE Score = (Reach × Impact) ÷ Effort × Confidence**

Each component has a specific definition and measurement approach.

---

### Component 1: Reach

**Definition**: How many users or customers will this opportunity affect in the timeframe?

**Key question**: "How many users will encounter this in [time period]?"

**Measurement**:
- Think in terms of: Users per quarter? Percentage of user base? Revenue impact?
- Data source: Analytics, user count, market research

**Scoring guidance**:

| Reach | Definition | Example |
|-------|-----------|---------|
| 10,000+ | Major portion of user base or market | Feature affects 50% of DAU |
| 5,000–10,000 | Significant portion | Feature affects 20–30% of DAU |
| 1,000–5,000 | Moderate portion | Feature affects 5–10% of DAU |
| 100–1,000 | Small but meaningful | Feature affects <5% of DAU |
| <100 | Very niche | Feature affects power users only |

**Example calculations**:
```
Current DAU: 100,000
Opportunity A: "Improve onboarding for new users"
  Reach: New users per quarter = 15,000
  Score: 15,000

Opportunity B: "Add dark mode"
  Reach: Users who care = 40% of DAU = 40,000
  Score: 40,000

Opportunity C: "Enterprise-only admin feature"
  Reach: Enterprise customers = 500
  Score: 500
```

---

### Component 2: Impact

**Definition**: How much will this opportunity improve the target metric per affected user?

**Key question**: "By how much will this improve [key metric] for affected users?"

**Measurement approaches**:
- Percentage improvement in conversion/engagement/retention
- Dollar value per user
- Engagement lift (minutes per session, sessions per week, etc.)

**Scoring guidance**:

| Impact | Definition | Example |
|--------|-----------|---------|
| 3x | Transformational | "Reduce churn from 5% to 2% (60% reduction)" |
| 2x | Major improvement | "Increase activation from 30% to 45% (50% improvement)" |
| 1.5x | Significant lift | "Improve engagement by 25%" |
| 1.25x | Meaningful but modest | "Improve engagement by 15%" |
| 1x | Minimal impact | "Improve engagement by 5% or less" |

**Example calculations**:
```
Current metric: 2% activation rate (2,000 of 100,000 DAU)

Opportunity A: "Simplified onboarding"
  Current: 2% activate
  Projected: 2.8% activate
  Impact: 0.8% improvement = 1.4x multiplier

Opportunity B: "Better feature discovery"
  Current: 30% of users find key feature
  Projected: 45% find feature
  Impact: 15% improvement = 1.5x multiplier

Opportunity C: "Integration with Slack"
  Current: 20% of power users adopt
  Projected: 35% adopt
  Impact: 15% improvement = 1.75x multiplier
```

**Confidence in impact**:
- High confidence: Direct evidence (prior similar feature, controlled test)
- Medium confidence: Indirect evidence (customer interviews, competitive data)
- Low confidence: Hypothesis only (No evidence yet)

---

### Component 3: Effort

**Definition**: How much total engineering, design, QA, and GTM effort will this require?

**Measurement**: Engineer-weeks (or engineer-months for large projects)

**What to include**:
- **Design**: How many design weeks?
- **Engineering**: How many backend + frontend weeks?
- **QA**: How many testing weeks?
- **GTM**: Communication, documentation, training?
- **Ongoing maintenance**: Ongoing support, bug fixes?

**Scoring guidance**:

| Effort | Definition | Example |
|--------|-----------|---------|
| <2 weeks | Quick win | Add landing page feature, simple toggle, help text |
| 2–4 weeks | Small feature | Simple feature, minimal integration |
| 4–8 weeks | Medium feature | Moderate complexity, cross-system integration |
| 8–16 weeks | Large feature | Significant complexity, new system, schema changes |
| >16 weeks | Major undertaking | New platform, major rewrite, significant risk |

**Example calculations**:
```
Opportunity A: "Simplified onboarding flow"
  Design: 1 week
  FE development: 2 weeks
  BE development: 1 week
  QA: 1 week
  GTM: 0.5 weeks
  Total effort: 5.5 weeks (call it 5 for RICE)

Opportunity B: "Add Slack integration"
  Design: 0.5 weeks
  FE: 1.5 weeks
  BE: 2.5 weeks
  QA: 1 week
  GTM: 0.5 weeks
  Total: 6 weeks

Opportunity C: "New collaboration workspace"
  Design: 3 weeks
  FE: 6 weeks
  BE: 5 weeks
  QA: 2 weeks
  GTM: 1 week
  Total: 17 weeks
```

**Common estimating mistakes**:
- ▲ Forgetting QA and GTM time (Often 30% of total effort)
- ▲ Underestimating complexity (Ask: What could go wrong?)
- ▲ Not accounting for dependencies (Blocking other teams?)

---

### Component 4: Confidence

**Definition**: How confident are you in the Reach, Impact, and Effort estimates?

**Measurement**: Percentage (0–100%) representing evidence quality

**Scoring guidance**:

| Confidence | Definition | Evidence Required |
|------------|-----------|-------------------|
| 100% | Certain | Direct data (prior similar feature) |
| 80% | Very high | Strong customer research + data |
| 60% | High | Good customer research, some data |
| 40% | Medium | Customer research, limited data |
| 20% | Low | Limited evidence, mostly hypothesis |
| 10% | Very low | Pure hypothesis, no evidence |

**Example confidence levels**:
```
Opportunity A: "Improve onboarding"
  Reach confidence: 95% (We know new user volume precisely)
  Impact confidence: 60% (Customer interviews + one test, but not proven)
  Effort confidence: 70% (Design team scoped, but depends on feedback)
  Average: ~75% confidence

Opportunity B: "Dark mode"
  Reach confidence: 40% (We think 40% care, but no data)
  Impact confidence: 20% (Hypothesis only; no evidence of engagement impact)
  Effort confidence: 80% (Dev scope is clear)
  Average: ~47% confidence

Opportunity C: "Slack integration"
  Reach confidence: 60% (Know Slack user %, but not % who'd use this)
  Impact confidence: 50% (Indirect evidence from usage patterns)
  Effort confidence: 90% (Clear scope, similar integrations exist)
  Average: ~67% confidence
```

---

## Putting It Together: RICE Calculation

### Full Example

```
OPPORTUNITY A: Simplified Onboarding
─────────────────────────────────────
Reach: 15,000 users (new users per quarter)
Impact: 1.4x (0.8% improvement in activation)
Effort: 5 weeks
Confidence: 75% (0.75)

RICE = (15,000 × 1.4) ÷ 5 × 0.75
     = 21,000 ÷ 5 × 0.75
     = 4,200 × 0.75
     = 3,150

─────────────────────────────────────

OPPORTUNITY B: Add Dark Mode
─────────────────────────────────────
Reach: 40,000 users (40% of DAU who care)
Impact: 1.1x (10% engagement lift for users who use it)
Effort: 4 weeks
Confidence: 47% (0.47)

RICE = (40,000 × 1.1) ÷ 4 × 0.47
     = 44,000 ÷ 4 × 0.47
     = 11,000 × 0.47
     = 5,170

─────────────────────────────────────

OPPORTUNITY C: Slack Integration
─────────────────────────────────────
Reach: 25,000 users (60% of 41,666 Slack-using DAU × 60% adoption)
Impact: 1.6x (engagement increases 35% for adopters)
Effort: 6 weeks
Confidence: 67% (0.67)

RICE = (25,000 × 1.6) ÷ 6 × 0.67
     = 40,000 ÷ 6 × 0.67
     = 6,667 × 0.67
     = 4,466

─────────────────────────────────────

RANKING:
1. Dark Mode (5,170) — SURPRISING: High reach offsets low impact/confidence
2. Slack Integration (4,466) — High reach and impact, medium effort
3. Onboarding (3,150) — Strong fundamentals but smaller reach
```

---

## Building Your RICE Scoring Spreadsheet

### Template Structure

| Opportunity | Reach | Impact | Effort | Confidence | RICE Score | Rank | Notes |
|------------|-------|--------|--------|-----------|------------|------|-------|
| Simplified onboarding | 15,000 | 1.4x | 5 | 0.75 | 3,150 | 3 | Core acquisition lever |
| Dark mode | 40,000 | 1.1x | 4 | 0.47 | 5,170 | 1 | High reach, unproven impact |
| Slack integration | 25,000 | 1.6x | 6 | 0.67 | 4,466 | 2 | Strong evidence, highest impact |

### Calculation in Spreadsheet

```excel
RICE Score Formula (in Excel):
=(B2*C2)/D2*E2

Where:
B2 = Reach
C2 = Impact (as multiplier, e.g., 1.4)
D2 = Effort (in weeks)
E2 = Confidence (as decimal, e.g., 0.75)
```

---

## Sensitivity Analysis

### Purpose

Show how changes in key assumptions affect prioritization.

### Process

1. Identify the 2–3 most uncertain estimates
2. Create scenarios: Low / Base / High
3. Recalculate RICE under each scenario
4. Document how prioritization changes

### Example Sensitivity Analysis

```
Base Case Ranking:
1. Dark Mode (5,170)
2. Slack Integration (4,466)
3. Onboarding (3,150)

SENSITIVITY: What if Impact on Dark Mode is lower than expected?

Low Impact Scenario (1.05x instead of 1.1x):
Dark Mode: (40,000 × 1.05) ÷ 4 × 0.47 = 4,905
New ranking: Slack > Dark Mode > Onboarding

High Impact Scenario (1.3x instead of 1.1x):
Dark Mode: (40,000 × 1.3) ÷ 4 × 0.47 = 6,110
New ranking: Dark Mode > Slack > Onboarding

INSIGHT: Dark Mode prioritization is highly sensitive to impact confidence.
         We should validate impact assumption before committing.
```

---

## Alternative Prioritization Frameworks

RICE is one lens. Use these alternatives when RICE isn't the right fit:

### MoSCoW (Scope Negotiation)
Classifies features as Must Have / Should Have / Could Have / Won't Have. Best for scope negotiation during planning. If >40% of features are Must Have, you haven't prioritized.

### Kano Model (Satisfaction Dynamics)
Categorizes features by their relationship to user satisfaction: Basic (table stakes), Performance (linear improvement), Delighter (disproportionate delight), Indifferent, Reverse. Best for understanding *why* a feature matters, not just how much.

### ICE Scoring (Fast Scoring)
ICE = Impact × Confidence × Ease (all scored 1–10). Lighter than RICE — skips explicit Reach calculation. Best for experiment backlog prioritization or early-stage products with limited data.

### Combining Frameworks
1. **MoSCoW first** — separate must-haves from everything else
2. **Kano second** — understand satisfaction dynamics of non-must items
3. **RICE/ICE third** — score and rank the Should/Could items
4. **Review** — check result against strategy and capacity

---

## Caveats & Important Notes

### RICE Captures Scale, Not Strategic Value

⚠ **Important caveat**: RICE captures how many users benefit and by how much, but **doesn't capture strategic importance**.

**Example**:
- Slack integration might score 4,466 on RICE
- But it might be strategically critical to enter enterprise market

**How to handle**: Use RICE as input to decision, not final decision. Discuss strategic factors separately.

---

### Confidence Multiplier is Crucial

The confidence multiplier heavily influences scoring. Small changes in confidence can flip prioritization.

**Example**:
- If you're 50% confident in impact vs. 90% confident, that's a 1.8x difference in RICE score
- Always discuss confidence assumptions openly

---

### Effort Estimates Are Rarely Accurate

Engineering estimates tend to be optimistic. Build in buffer.

**How to handle**:
- Ask: "What could go wrong?" (Add 20–30% buffer)
- Validate estimates with engineering (Don't estimate without them)
- Track actual vs. estimated effort over time

---

### RICE Doesn't Account for Dependencies

Building feature A might unblock 3 other features. RICE doesn't capture that.

**How to handle**:
- Identify critical path dependencies
- Discuss dependencies in "Notes" column
- Sometimes you build low-RICE feature because it unblocks high-RICE features

---

## Output Template

### RICE Prioritization Memo (Markdown)

```markdown
# RICE Prioritization Analysis

**Period**: [Q1 2026 / H1 2026]
**Owner**: [PM name]
**Available capacity**: [Total engineering weeks available]

---

## Ranking Summary

| Rank | Opportunity | RICE Score | Reach | Impact | Effort | Confidence | Recommendation |
|------|-------------|------------|-------|--------|--------|-----------|-----------------|
| 1 | [Name] | 5,170 | 40K | 1.1x | 4w | 47% | DO NOW |
| 2 | [Name] | 4,466 | 25K | 1.6x | 6w | 67% | DO NOW |
| 3 | [Name] | 3,150 | 15K | 1.4x | 5w | 75% | DO NEXT |
| 4 | [Name] | 1,200 | 5K | 2.0x | 8w | 30% | WATCH |

---

## Top Opportunities (Deep Dive)

### 1. [Opportunity Name]
**RICE Score**: 5,170
- **Reach**: 40,000 (40% of DAU)
- **Impact**: 1.1x (10% engagement lift)
- **Effort**: 4 weeks
- **Confidence**: 47% (Customer research, limited data)

**Justification**:
- [Why this scores well]
- [Key evidence]

**Risks**:
- ⚠ [Risk 1]
- ⚠ [Risk 2]

**Next steps**:
- [What to do before building]

---

### 2. [Opportunity Name]
[Similar structure]

---

## Sensitivity Analysis

### What if Impact on [Opportunity X] is Lower?

**Base case RICE**: 5,170
**Low impact (impact -20%)**: 4,134
**New ranking**: [Changes ranking?]
**Implication**: [What does this mean?]

---

## Strategic Considerations

### Factors NOT Captured in RICE

- [Strategic priority / Market positioning]
- [Dependencies that unblock other features]
- [Technical debt paydown]
- [Team morale / engineering quality of life]

### Recommended Prioritization

Given RICE scores + strategic factors, recommended order:

**Q1 Priorities** (12 weeks available):
1. [Opportunity A] (4w)
2. [Opportunity B] (6w)
3. [Opportunity C] (2w + buffer)

**Rationale**:
- [Why this order despite RICE scores]
- [Strategic justification]

---

## Confidence Assessment

### High Confidence Estimates
- [What we're very sure about]
- [Evidence backing this]

### Low Confidence Estimates
- [What we're uncertain about]
- [How we'll validate before building]

---

## Next 2 Actions

1. [Validate key assumption]
2. [Engineer estimate on top opportunity]

## Open Questions

- [What assumption are we least confident about?]
- [What do we need to learn before committing?]

---

## Appendix: Full RICE Calculations

[Show all calculations with formula breakdown]
```

---

## Visual Output

**RICE Score Ranking Chart**:
```
Opportunity              Score
─────────────────────────────
Dark Mode               █████ 5,170
Slack Integration       ████░ 4,466
Onboarding Simplify     ███░░ 3,150
Enterprise Admin        ██░░░ 2,400
Dark Mode                █░░░░ 1,200

Threshold line (effort-constrained): 3,000
```

**2×2 Impact vs. Effort**:
```
            High Impact
                 |
        Quick Wins | High Value
                 | Hard
    ─────────────┼──────────
    Time Sinks   | Low Priority
                 |
            Low Impact

        (Bubble size = Reach)
```

---

## Output Conventions

- Mark all assumptions with ▲ (E.g., "▲ Assumes 40% adoption of dark mode")
- Show full RICE formula for each opportunity (Not just final score)
- Include sensitivity analysis (Show how score changes with assumptions)
- Bold top 3 recommendations
- End with: **Sensitivity Analysis** + **Strategic Considerations** + **Next 2 Actions**
- Always include confidence discussion (Don't hide uncertainty)

---

## Common Mistakes

### 1. Using Wrong Units
Mixing users with dollars, or quarterly reach with annual effort.

**How to avoid**: Define units upfront (Users per quarter? Annual revenue?).

### 2. Inflating Impact Numbers
Claiming 3x impact without evidence.

**How to avoid**: Base impact on comparable features or customer research, not intuition.

### 3. Underestimating Effort
Classic optimism bias.

**How to avoid**: Ask engineering, build in buffer, track actual vs. estimated effort.

### 4. Ignoring Confidence
Treating low-confidence score same as high-confidence score.

**How to avoid**: Discuss confidence separately. High-RICE + low-confidence is risky.

### 5. Treating RICE as Final Truth
RICE is input, not decision.

**How to avoid**: Use RICE to structure thinking, then discuss strategic factors. Make final decision explicitly.

---

## Related Frameworks

- [[opportunity-validation]] — Validation framework that feeds into RICE
- [[business-value-model]] — Deep-dive on impact estimation
- [[rice-scoring]] — RICE prioritization method

---

**Last Updated**: 2026-03-29
**Status**: Active
