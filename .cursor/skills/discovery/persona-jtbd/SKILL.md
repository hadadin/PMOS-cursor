---
name: discovery-persona-jtbd
description: |
  Build research-backed personas and Jobs-to-be-Done statements. Produces persona cards, JTBD statements, anti-personas, and user needs maps.

  TRIGGERS: Use when defining target audience, creating user personas, running JTBD analysis, identifying anti-personas, or mapping unmet user needs.
topic: discovery
subtopic: audience
output: Persona cards, JTBD statements, anti-personas, user needs map
kb-source: PM-Knowledge-Base/02-Discovery-Validation/personas-jtbd.md
---

# Persona & JTBD Creation

> **One-liner**: Build behavioral personas + JTBD statements from research data, define who the product is NOT for, and map unmet needs to prioritize opportunities.

---

## When to Use

- Starting a new product or feature initiative
- Research is complete but not yet synthesized into actionable user models
- Team disagrees on who the target user is
- Getting feature requests from non-target users (need anti-personas)
- Transitioning from demographic thinking to behavioral/outcome thinking

---

## Required Inputs

- **Research data**: Interview transcripts, survey results, analytics segments
- **Product description**: What the product does and its core value proposition
- **Business context**: Business model, target market, growth stage
- **Known segments**: Any existing segmentation (even informal)
- **Constraints**: Markets, platforms, regulatory limits

---

## The Framework

### Step 1: Segment by Behavior

Cluster users across three axes:
1. **Demographics**: Role, company size, location (least actionable)
2. **Psychographics**: Values, motivations, attitudes
3. **Behavioral**: Usage patterns, feature adoption, spend, frequency (most actionable)

Prioritize behavioral segmentation — it tells you what people *do*, not just who they *are*.

### Step 2: Build Persona Cards (2–4 primary personas)

Per persona, define:

| Section | Content |
|---------|---------|
| Name & archetype | Memorable name + one-line role description |
| Goals | What they're trying to achieve (outcome-level) |
| Frustrations | What blocks them today |
| Behaviors | How they currently solve the problem |
| Quotes | Real or synthesized from interviews |
| Tech proficiency | Comfort with tools, adoption speed |
| Decision factors | What influences buy/adopt decisions |
| JTBD statements | 2–3 jobs per persona (see Step 3) |

### Step 3: Write JTBD Statements

Format: `When [situation], I want to [motivation], so I can [outcome].`

For each job, identify three dimensions:
- **Functional**: The practical task
- **Emotional**: How they want to feel
- **Social**: How they want to be perceived

### Step 4: Define Anti-Personas

For each anti-persona:
- Who they are (segment description)
- Why they're not your target (misaligned needs, economics, or strategy)
- Recognition signals (behaviors or requests that flag them)
- Handling guidance (redirect, deprioritize, or decline)

### Step 5: Build User Needs Map

| Need | Current Alternative | Gap (1–10) | Frequency | Persona |
|------|-------------------|------------|-----------|---------|
| [Need] | [Current solution] | [Unmet level] | [Daily/Weekly/Monthly] | [Which persona] |

Prioritize: High gap + high frequency = immediate opportunity.

---

## Output Template

```markdown
# Persona & JTBD Report

## Segmentation Summary
- **Method**: [Behavioral / Psychographic / Hybrid]
- **Segments identified**: [N segments with sizing]
- **Primary personas selected**: [2–4 with rationale]

---

## Persona 1: [Name]
**Archetype**: [One-line description]

| Dimension | Detail |
|-----------|--------|
| Goals | [What they're trying to achieve] |
| Frustrations | [What blocks them] |
| Behaviors | [How they solve problems today] |
| Tech proficiency | [Low / Medium / High] |
| Decision factors | [What influences adoption] |

**Key quote**: "[Real or synthesized quote]"

### Jobs-to-be-Done
1. When [situation], I want to [motivation], so I can [outcome].
   - Functional: [practical task]
   - Emotional: [how they want to feel]
   - Social: [how they want to be perceived]

2. When [situation], I want to [motivation], so I can [outcome].

[Repeat for Persona 2, 3, 4...]

---

## Anti-Personas

### Anti-Persona: [Name]
- **Who**: [Description]
- **Why not target**: [Reason]
- **Signals**: [How to recognize]
- **Handling**: [What to do when they appear]

---

## User Needs Map

| Need | Alternative | Gap | Frequency | Persona | Priority |
|------|------------|-----|-----------|---------|----------|
| [Need] | [Current solution] | X/10 | [Freq] | [Who] | [High/Med/Low] |

---

## Four Forces Analysis (per key job)

| Force | Strength | Evidence |
|-------|----------|----------|
| Push (dissatisfaction) | [1–10] | [What's driving change] |
| Pull (attraction) | [1–10] | [What's appealing about new solution] |
| Anxiety (uncertainty) | [1–10] | [What worries them about switching] |
| Habit (comfort) | [1–10] | [What keeps them with current solution] |

**Progress likelihood**: Push + Pull [X] vs Anxiety + Habit [Y] → [Likely / Unlikely / Needs work]

---

## ▲ Assumptions
- [Assumption 1]
- [Assumption 2]

## Next Actions
1. [Action with owner]
2. [Action with owner]

## Open Questions
- [Question 1]
- [Question 2]

## Risks
- ⚠ [Risk]: [Mitigation]
```

---

## Output Conventions

- Limit to 2–4 primary personas (more dilutes focus)
- Mark all assumptions with ▲
- Include anti-personas — they prevent scope creep
- JTBD statements must have all three dimensions (functional, emotional, social)
- User needs map must show the gap score, not just the need
- End with: **Next Actions** + **Open Questions** + **Risks**

---

## Common Mistakes

1. **Demographic-only personas**: "35-year-old male in NYC" is useless without behavioral data
2. **Too many personas**: >4 primary personas means you haven't focused
3. **JTBD without the "so I can"**: The outcome is the most important part
4. **Skipping anti-personas**: Leads to scope creep and misaligned feature requests
5. **Needs map without gap scoring**: Can't prioritize without knowing how poorly served each need is

---

## Related Frameworks

- [[customer-conversation]] — Primary method for gathering persona and JTBD data
- [[interview-synthesis]] — Clustering interview data into personas
- [[opportunity-validation]] — Uses persona/JTBD to validate opportunities
- [[mvp-design]] — MVP scope should serve primary persona's top JTBD
