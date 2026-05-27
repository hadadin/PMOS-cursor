---
title: Personas & Jobs-to-be-Done
tags: [discovery, validation, personas, jtbd, segmentation, uxcel]
sources: [UXCEL Product Management Course - Discovery & Validation]
last_updated: 2026-03-31
aliases: ["personas and JTBD ground product decisions in real user context not assumptions"]
---

# Personas & Jobs-to-be-Done

Personas and JTBD are complementary lenses for understanding who your users are and why they hire your product. Personas describe the *who*; JTBD describes the *why*.

## User Segmentation

### Segmentation Dimensions

Before building personas, segment your audience across three axes:

1. **Demographics**: Age, location, income, role, company size
2. **Psychographics**: Values, attitudes, lifestyle, motivations
3. **Behavioral**: Usage frequency, feature adoption, spend patterns, engagement depth

### Segmentation Process

1. Gather quantitative data (analytics, surveys)
2. Identify natural clusters (usage patterns, value tiers)
3. Validate clusters with qualitative research (interviews)
4. Name segments descriptively (not "Segment A" — use behavioral labels)
5. Size each segment (TAM, SAM, SOM where applicable)

> [!tip]
> Behavioral segmentation is most actionable for product teams — it tells you what people *do*, not just who they *are*.

---

## Persona Construction

### What Makes a Good Persona

A persona is a research-backed archetype representing a user segment. It's not a demographic sketch — it's a decision-making tool.

**Persona Card Components:**

| Section | Content |
|---------|---------|
| **Name & photo** | Memorable, humanizing (avoid stereotypes) |
| **Role & context** | Job title, company type, daily environment |
| **Goals** | What they're trying to achieve (outcome-level) |
| **Frustrations** | What blocks them today (pain points) |
| **Behaviors** | How they currently solve the problem |
| **Quotes** | Real or synthesized quotes from interviews |
| **Tech proficiency** | Comfort with tools, adoption speed |
| **Decision factors** | What influences their buy/adopt decision |

### Building Personas from Research

1. **Conduct 8–15 interviews** across your target segments
2. **Cluster findings** by behavioral patterns (not demographics)
3. **Identify 2–4 primary personas** (more than 4 dilutes focus)
4. **Validate with data** — does analytics support the behavioral patterns?
5. **Socialize with the team** — personas only work if everyone uses them

### Anti-Personas

Anti-personas define who your product is **not** for. They prevent scope creep and misaligned feature requests.

**When to create anti-personas:**
- You're getting feature requests from non-target users
- Sales is pursuing segments that churn quickly
- The team disagrees on who the product serves

**Anti-persona structure:**
- Who they are (segment description)
- Why they're not your target (misaligned needs, economics, or strategy)
- How to recognize them (signals in behavior or requests)
- What to do when they appear (redirect, deprioritize, or decline)

---

## Jobs-to-be-Done (JTBD)

### The Core Framework

JTBD reframes product thinking from features to outcomes. Users don't buy products — they "hire" them to make progress in their lives.

**JTBD Statement Format:**
```
When [situation/trigger],
I want to [motivation/action],
So I can [desired outcome].
```

**Example:**
```
When I'm commuting and bored,
I want to play a quick competitive game,
So I can feel entertained and have a chance to win money.
```

### Three Dimensions of a Job

1. **Functional**: The practical task the user needs done
   - "Transfer money to a friend quickly"
2. **Emotional**: How the user wants to feel
   - "Feel confident I won't make a mistake"
3. **Social**: How the user wants to be perceived
   - "Look tech-savvy to my peers"

### JTBD vs Features

| JTBD Thinking | Feature Thinking |
|---------------|-----------------|
| "Help me feel confident about my bet" | "Add a stats overlay" |
| "Let me play when I have 3 minutes" | "Build a quick-match mode" |
| "Show me I'm improving" | "Add a progress dashboard" |

### Conducting JTBD Interviews

**Switch Interview** — focuses on the moment a user switched to or from a product:

1. **First thought**: When did you first think about solving this?
2. **Event 1**: What triggered the search?
3. **Event 2**: What options did you consider?
4. **Decision**: Why did you pick this solution?
5. **Consumption**: How did you start using it?

**Four Forces of Progress:**
- **Push**: Dissatisfaction with current situation (drives change)
- **Pull**: Attraction of new solution (drives adoption)
- **Anxiety**: Uncertainty about the new solution (resists change)
- **Habit**: Comfort with current solution (resists change)

Progress happens when Push + Pull > Anxiety + Habit.

---

## User Needs Map

Combines persona understanding with JTBD to create a prioritized view of unmet needs.

| Need | Current Alternative | Gap (1-10) | Frequency | Segment |
|------|-------------------|------------|-----------|---------|
| [User need] | [How they solve it now] | [How poorly served] | [Daily/Weekly/Monthly] | [Which persona] |

### Using the Needs Map

- High gap + high frequency = immediate opportunity
- High gap + low frequency = niche opportunity (validate size)
- Low gap + high frequency = table stakes (must have, low differentiation)
- Low gap + low frequency = deprioritize

---

## Personas + JTBD Together

Personas tell you **who** to design for. JTBD tells you **what progress** they want. Neither is complete alone.

**Integration pattern:**
1. Build personas from behavioral research
2. Map 2–3 primary jobs per persona
3. Identify overlapping jobs across personas (these are highest-leverage)
4. Use jobs to prioritize features; use personas to tailor the experience

---

## Key Takeaways

1. Segment by behavior first, demographics second
2. Limit to 2–4 primary personas — more creates paralysis
3. Anti-personas are as important as personas for focus
4. JTBD statements force outcome thinking over feature thinking
5. The Four Forces model explains why users switch (or don't)
6. Combine personas and JTBD — who + why = complete picture

---

## Cross-References

- [[customer-conversations]] — Primary method for gathering persona and JTBD data
- [[interview-synthesis]] — How to cluster interview data into personas
- [[opportunity-validation]] — Uses persona/JTBD outputs to validate opportunities
- [[opportunity-solution-tree]] — Maps opportunities to persona jobs

## Related

→ [[knowledge/graph/product-craft/_moc-product-craft|Product Craft]]
