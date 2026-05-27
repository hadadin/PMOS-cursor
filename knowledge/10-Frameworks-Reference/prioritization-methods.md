---
title: Prioritization Methods - MoSCoW, Kano, ICE
tags: [frameworks, prioritization, moscow, kano, ice, decision-making, uxcel]
sources: [UXCEL Product Management Course - Product Strategy]
last_updated: 2026-03-31
aliases: ["prioritization frameworks turn opinion-based roadmaps into evidence-based ones"]
---

# Prioritization Methods: MoSCoW, Kano, ICE

RICE (covered in [[opportunity-validation]]) is one prioritization lens. MoSCoW, Kano, and ICE provide complementary perspectives — MoSCoW for scope negotiation, Kano for user satisfaction, ICE for fast scoring.

## MoSCoW Method

MoSCoW classifies features by necessity, not by value. It's most useful during scope negotiations with stakeholders.

### Categories

| Category | Definition | Rule of Thumb |
|----------|-----------|---------------|
| **Must Have** | Product doesn't work without this | Core job can't be done; regulatory/legal requirement |
| **Should Have** | Important but the product still functions without it | Significant pain if missing, but workaround exists |
| **Could Have** | Nice to have; included if time/budget allows | Improves experience but not critical |
| **Won't Have (this time)** | Explicitly out of scope for this release | Prevents scope creep; documents future intent |

### How to Assign Categories

1. For each feature, ask: "If we ship without this, can users complete the core job?"
   - Yes → Not Must Have
   - No → Must Have
2. For non-Must items, ask: "Would a significant number of users be disappointed?"
   - Yes → Should Have
   - No → Could Have
3. Anything beyond current capacity → Won't Have

### MoSCoW Pitfalls

- **Everything is "Must Have"**: If >40% of items are Must, you haven't prioritized
- **Won't Have is empty**: If nothing is Won't Have, you haven't made hard decisions
- **No rationale**: Each classification needs a *why* — naked labels invite arguments

---

## Kano Model

Kano categorizes features by their relationship to user satisfaction. Not all features create satisfaction the same way.

### Categories

| Category | When Absent | When Present | Example |
|----------|------------|-------------|---------|
| **Basic (Must-be)** | Dissatisfaction | No satisfaction increase | App loads quickly, login works |
| **Performance (Linear)** | Less satisfaction | More satisfaction (proportional) | Faster search, more storage |
| **Delighter (Attractive)** | No dissatisfaction | Disproportionate satisfaction | Surprise reward, delightful animation |
| **Indifferent** | No effect | No effect | Feature nobody asked for or noticed |
| **Reverse** | Satisfaction | Dissatisfaction | Feature some users actively dislike |

### Kano Survey Method

Ask users two questions per feature:

1. **Functional**: "If the product had [feature], how would you feel?"
2. **Dysfunctional**: "If the product did NOT have [feature], how would you feel?"

Response options: Like it / Expect it / Neutral / Can live with it / Dislike it

### Kano Classification Matrix

|  | Like | Expect | Neutral | Live with | Dislike |
|--|------|--------|---------|-----------|---------|
| **Like** | ? | Attractive | Attractive | Attractive | Performance |
| **Expect** | Reverse | Indifferent | Indifferent | Indifferent | Must-be |
| **Neutral** | Reverse | Indifferent | Indifferent | Indifferent | Must-be |
| **Live with** | Reverse | Indifferent | Indifferent | Indifferent | Must-be |
| **Dislike** | Reverse | Reverse | Reverse | Reverse | ? |

*(Rows = Functional response, Columns = Dysfunctional response)*

### Kano + Roadmap

- **Must-be features**: Always include; they're table stakes. Don't over-invest.
- **Performance features**: Invest proportionally; these drive satisfaction linearly.
- **Delighters**: Strategic investments that create differentiation and word-of-mouth.
- **Indifferent**: Deprioritize; effort wasted.

> [!warning]
> Kano categories shift over time. Today's delighter is tomorrow's expectation (e.g., smartphone fingerprint unlock).

---

## ICE Scoring

ICE is a lightweight alternative to RICE, optimized for speed when data is limited.

### Formula

```
ICE Score = Impact × Confidence × Ease
```

| Factor | Scale | Definition |
|--------|-------|-----------|
| **Impact** | 1–10 | Expected effect on the target metric |
| **Confidence** | 1–10 | How certain you are about the impact estimate |
| **Ease** | 1–10 | How easy/fast to implement (inverse of effort) |

### ICE vs RICE

| Dimension | RICE | ICE |
|-----------|------|-----|
| **Reach** | Explicit reach estimate | Implicitly part of Impact |
| **Impact** | Scored 0.25–3x | Scored 1–10 |
| **Confidence** | Percentage | Scored 1–10 |
| **Effort** | Person-weeks | Inverted as Ease (1–10) |
| **Best for** | Data-rich prioritization | Fast prioritization with limited data |

### When to Use ICE

- Prioritizing an experiment backlog (lots of small bets)
- Early-stage products with limited data for RICE's Reach estimate
- Internal tooling or ops improvements where reach is hard to define
- Quick gut-check to sanity-test a prioritization

---

## Combining Frameworks

No single framework is complete. Combine them for robust prioritization:

| Step | Framework | Purpose |
|------|-----------|---------|
| 1 | **MoSCoW** | Separate must-haves from everything else |
| 2 | **Kano** | Understand satisfaction dynamics of non-must items |
| 3 | **RICE or ICE** | Score and rank the Should/Could items |
| 4 | **Review** | Check result against strategy and capacity |

### Composite Ranking Table

| Feature | MoSCoW | Kano | RICE Score | Decision |
|---------|--------|------|-----------|----------|
| Feature A | Must | Basic | — | Include (mandatory) |
| Feature B | Should | Performance | 85 | Include (high value) |
| Feature C | Could | Delighter | 72 | Include if capacity |
| Feature D | Could | Indifferent | 30 | Deprioritize |
| Feature E | Won't | — | — | Documented for future |

---

## Key Takeaways

1. MoSCoW is best for scope negotiation — force "Won't Have" decisions
2. Kano reveals *why* a feature matters (table stakes vs delight) — not just *how much*
3. ICE is fast but less rigorous than RICE — use for quick scoring
4. Kano categories drift over time — retest periodically
5. Combine frameworks: MoSCoW first (scope), Kano second (satisfaction type), RICE/ICE third (ranking)
6. If >40% of features are "Must Have" in MoSCoW, you haven't actually prioritized

---

## Cross-References

- [[opportunity-validation]] — RICE scoring for opportunity-level prioritization
- [[4d-roadmaps]] — How prioritized features flow into roadmap lenses
- [[constrained-divergence]] — How to generate features worth prioritizing
- [[product-strategy-map]] — Strategic context that informs prioritization

## Related

→ [[knowledge/graph/product-craft/_moc-product-craft|Product Craft]]
