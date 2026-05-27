---
name: pm-strategy
description: |
  Product strategy and planning framework for PMs. Creates structured documents for 90-day onboarding plans, product roadmaps, sprint-level planning, and OKRs/KPIs.
  TRIGGERS: Use when asked to create or help with: 90-day plans, PM onboarding, product roadmaps, roadmap prioritization, sprint planning, sprint-level work, OKRs, KPIs, goal setting, metrics frameworks, or when user mentions "pm-strategy" or "product foundations".
  KNOWLEDGE GRAPH: Before generating, load .claude/knowledge/role/role-overview.md and .claude/knowledge/me/working-style.md for Papaya-specific context.
---

# PM Strategy Skill

Generate structured strategy and planning documents using proven PM frameworks. All outputs use Markdown with ▲ markers for assumptions.

## Knowledge Graph Context (load before generating)

Before any strategy document, load relevant knowledge:
- For roadmaps: `role/company/company-context.md` + `role/domains/domains-index.md`
- For sprint planning: `role/team/team-overview.md` (capacity = 14 dev-weeks/month)
- For OKRs: `role/company/north-star-metrics.md` equivalent in `company-context`
- For 90-day plan: `role/role-overview.md` + `me/working-style.md`

## Workflow

1. **Load Context**: Check knowledge graph for relevant domain/team/company context
2. **Gather Context**: If still missing critical inputs, ask using the Part 8 questions in `me/working-style.md`
3. **Generate Document**: Use the appropriate prompt template
4. **Mark Assumptions**: Use ▲ to flag assumptions
5. **End with Actions**: Always conclude with "Next 2 Actions" and open questions

## Available Documents

| Document | When to Use |
|----------|-------------|
| **90-Day PM Plan** | Starting a new PM role (Learn → Contribute → Lead) |
| **Product Roadmap** | Creating strategic roadmaps with themes and prioritization |
| **Sprint-Level Work** | Translating roadmap into sprint queues |
| **OKR/KPI Package** | Setting objectives, key results, and scorecards |

For full prompt templates and required context inputs, see [references/prompts.md](references/prompts.md).

### 90-Day Framework
- **Days 1-30**: Learn (relationships, product, market)
- **Days 31-60**: Contribute (early wins, ownership areas)
- **Days 61-90**: Lead (drive initiatives, establish cadence)

### Roadmap Planning Models
- **Commitment-driven**: Fixed dates, variable scope
- **Priority-driven**: Fixed scope, variable dates

### Output Conventions
- Markdown format with clear section headers
- ▲ marker for assumptions
- End each document with: Risks, Open Questions, Next 2 Actions

---

## Skill Graph Position

```
→ YOU ARE HERE: pm-strategy
↓ NEXT: pm-validation (when validating a roadmap item before committing)
↓ OR: prd (when a strategy item is ready for spec)
↑ FEEDS FROM: pm-launch retro learnings + TARS outcomes
```

**After this skill runs:** Consider whether the output surfaces items that need validation.
If yes → activate `pm-validation` next.
If a roadmap item is ready to spec → activate `prd`.
