# Strategy Topic - Atomic Skills

This folder contains **9 atomic skills** for TOPIC 1: STRATEGY. Each skill is self-contained and focused on a single strategic capability.

## Skills Overview

### 1. GIST Framework (`gist-framework/SKILL.md`) — NEW
**Purpose**: Itamar Gilad's GIST — Goals (OKRs) → Ideas (hypotheses) → Step-projects (≤10-week experiments) → Tasks. Rejects waterfall roadmaps and multi-quarter feature commitments.

**Use when**: Planning features, scoping projects, prioritizing ideas, checking OKR alignment, breaking work into experiments, or pushing back on big-bang roadmaps.

**Output**: GIST map, Idea Bank with ICE scores, step-project spec with success/kill criteria

**Key rules**:
- Goals = OKRs only (never "build X" as strategy)
- Ideas = hypotheses (assume 1-in-3 success)
- Step-projects = Mockup → Prototype → MVP → Dogfood → Beta → Launch
- Build for disposability, feature flags, analytics first

→ Vault index: [[skills/_moc-skills|PM Skills Library]]

---

### 2. Vision Narrative (`vision-narrative/SKILL.md`) — 8.6 KB
**Purpose**: Craft a 3-part vision narrative (Current → Transition → Future) that inspires teams and aligns stakeholders on your 2-3 year product future.

**Use when**: You need to communicate long-term direction, inspire execution, align stakeholders, or guide prioritization.

**Output**: Vision Narrative document (500-800 words, Markdown format)

**Key sections**:
- Current State (what's broken today)
- Transition (what becomes possible)
- Future State (aspirational 2-3 year outcome)
- Socialization plan

---

### 3. Product Strategy Map (`product-strategy-map/SKILL.md`) — 13 KB
**Purpose**: Define your product's strategic position across 6 critical dimensions: target audience, problem, value proposition, differentiation, channels, and monetization.

**Use when**: Building strategy from scratch, clarifying positioning, aligning teams, or analyzing competition.

**Output**: Product Strategy Map (1-2 pages with competitive positioning matrix)

**Key dimensions**:
- Target Audience (who do we serve?)
- Problem (what problem do we solve?)
- Value Proposition (why choose us?)
- Strategic Differentiation (why are we defensible?)
- Channel Strategy (how do we reach customers?)
- Monetization (how do we capture value?)

---

### 4. 4D Roadmap (`4d-roadmap/SKILL.md`) — 14 KB
**Purpose**: Create a strategic roadmap using four lenses (Strategy, Vision, Customer, Business) to prevent single-lens blindspots and balance priorities using RICE + effort-impact matrix.

**Use when**: Building roadmaps, avoiding blind spots, prioritizing initiatives, resolving conflicts, or communicating to multiple audiences.

**Output**: 4D Roadmap with prioritized initiatives (Now/Next/Later or quarterly)

**Key elements**:
- Strategy Lens objectives
- Vision Lens objectives
- Customer Lens objectives
- Business Lens objectives
- RICE prioritization matrix
- Tiered roadmap (Tier 1/Must Do, Tier 2/Should Do, Tier 3/Nice to Have)

---

### 5. Now/Next/Later Roadmap (`now-next-later/SKILL.md`) — 13 KB
**Purpose**: Create a simple, time-boxed roadmap with capacity planning and quarterly rollout. Simpler alternative to 4D or quarterly roadmaps.

**Use when**: You want simplicity and clear time-boxing, building for non-technical audiences, or managing rolling quarterly plans.

**Output**: Now/Next/Later roadmap with capacity check (Markdown or Google Sheets)

**Key elements**:
- Now (current quarter, 80% capacity)
- Next (following quarter, 15% capacity, in scoping phase)
- Later (future quarters, 5% capacity, flexible)
- Capacity breakdown and rolling planning approach

---

### 6. OKR Loops (`okr-loops/SKILL.md`) — 16 KB
**Purpose**: Set ambitious, outcome-oriented OKRs and run the full cycle: Set → Socialize → Execute → Review.

**Use when**: Setting quarterly or annual goals, translating strategy into measurable outcomes, or establishing goal-setting cadence.

**Output**: OKR document with objectives, key results, execution plan, and review template

**Key phases**:
- Step 1: Ground in strategy map
- Step 2: Brainstorm objectives
- Step 3: Define key results (outcome-oriented)
- Phase 2: Socialize across organization
- Phase 3: Execute with weekly check-ins
- Phase 4: Review with post-mortems and learnings

---

### 7. Lever Dashboard (`lever-dashboard/SKILL.md`) — 18 KB
**Purpose**: Identify the 5-10 key metrics (levers) that actually drive your outcome metric, then track leading indicators weekly.

**Use when**: Building metrics dashboards, aligning metrics with OKRs, investigating metric correlation, or setting up monitoring.

**Output**: Lever Dashboard with hierarchy, correlation analysis, and monitoring plan

**Key elements**:
- North Star Metric (outcome)
- Lever Metrics (4-8 metrics you optimize)
- Leading Indicators (2-3 per lever, what you track weekly)
- Correlation analysis
- Dashboard spec and visualization
- Review rituals (daily/weekly/monthly/quarterly)

---

### 8. Decision Architecture (`decision-architecture/SKILL.md`) — 19 KB
**Purpose**: Define who makes which decisions (Type 1 vs Type 2), how they're escalated, and who's involved (decision-making circle vs advisory vs informed).

**Use when**: Designing decision processes, clarifying authority, reducing bottlenecks, or building decision culture.

**Output**: Decision Architecture document with authority matrix, decision circles, and escalation criteria

**Key elements**:
- Type 1 Decisions (irreversible, high-impact, 2-4 week process)
- Type 2 Decisions (reversible, low-impact, same-day or next-day)
- Decision-making circles (Core, Advisory, Informed)
- RACI authority matrix
- Escalation criteria
- Architecture by company size (startup to enterprise)

---

## Quick Reference: Which Skill to Use

| Situation | Skill |
|-----------|-------|
| Plan features iteratively (OKRs, not roadmaps) | **GIST Framework** |
| Need to articulate a 2-3 year product future | **Vision Narrative** |
| Need to define strategic position across 6 dimensions | **Product Strategy Map** |
| Need to build roadmap with 4 strategic lenses | **4D Roadmap** |
| Need simple time-boxed roadmap with capacity planning | **Now/Next/Later** |
| Need to set ambitious, measurable goals | **OKR Loops** |
| Need to identify key metrics that drive outcomes | **Lever Dashboard** |
| Need to define who makes which decisions | **Decision Architecture** |

---

## Skill Format & Structure

Every skill follows this standard format:

```markdown
---
name: [skill-name]
description: [One-line description + triggers]
topic: strategy
subtopic: [vision|roadmap|goals|decisions|metrics]
output: [What document/artifact this produces]
kb-source: [Knowledge base source files]
---

# [Skill Title]

> **One-liner**: [What this skill does in one sentence]

---

## When to Use
[2-3 situations where this skill is the right choice]

## Required Inputs
[Context needed before generation]

## The Framework
[The actual method/framework explained step by step]

## Output Template
[The exact structure the skill produces]

## Visual Output
[What visual artifact gets created]

## Output Conventions
[Marking assumptions, risks, next actions]

## Cross-References
[Links to related skills and KB files]

## Key Takeaways
[Summary of main points]
```

---

## Knowledge Base Sources

These skills are grounded in the PM Knowledge Base (PM-Knowledge-Base/01-Strategy/):

- `vision-narratives.md` — Theory and examples for vision crafting
- `product-strategy-map.md` — 6-dimension strategic framework
- `4d-roadmaps.md` — Multi-lens roadmap methodology
- `okr-loops.md` — Complete OKR cycle (set → socialize → execute → review)
- `lever-dashboards.md` — KPI hierarchy and correlation analysis
- `decision-architecture.md` — Decision authority and escalation frameworks

---

## Installation & Usage

To install these skills for use in Claude Code or other tools:

1. Navigate to the skill folder: `/atomic-skills/strategy/[skill-name]/`
2. Copy the `SKILL.md` file
3. Paste into your skills directory or reference directly
4. Use the skill name (e.g., `vision-narrative`) to invoke it

---

## Next Steps

1. **Familiarize yourself** with the 10 skills and their purposes
2. **Start with** GIST or Product Strategy Map → 4D Roadmap → OKR Loops for planning work
3. **Reference** the knowledge base files (listed in kb-source) for deeper theory and examples
4. **Update these skills** as you learn and adapt them to your organization's needs

---

**Last updated**: 2026-05-27
**Skill set version**: 1.1
