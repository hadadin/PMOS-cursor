---
name: pm-launch
description: |
  Feature launch and iteration framework for PMs. Creates structured documents for launch planning, cross-functional coordination, feature performance evaluation (TARS), and project retrospectives.
  TRIGGERS: Use when asked to create or help with: launch plans, launch checklists, go-to-market coordination, feature evaluation, TARS analysis, adoption metrics, retention analysis, project retrospectives, post-mortems, or when user mentions "pm-launch" or "product foundations".
  KNOWLEDGE GRAPH: Before generating, load relevant domain knowledge and stakeholder map. After retro, distill learnings back into pm-craft/patterns.md.
---

# PM Launch Skill

Generate structured launch and iteration documents using proven PM frameworks. All outputs use Markdown with ▲ markers for assumptions.

## Knowledge Graph Context (load before generating)

Before any launch document, load:
- Domain overview for the feature being launched (e.g. `role/domains/push-notifications/push-overview.md`)
- Stakeholder map: `role/stakeholders/stakeholder-map.md` (who needs to be in the launch plan)
- Team overview: `role/team/team-overview.md` (deploy cadence matters — client = 2-month cycle)
- Active project: `role/projects/[project-name]/overview.md`

## Workflow

1. **Load Context**: Knowledge graph → domain + stakeholder + project context
2. **Gather Context**: If missing inputs, use references/prompts.md
3. **Generate Document**: Use appropriate template
4. **Mark Assumptions**: Use ▲ to flag
5. **End with Actions**: Next 2 Actions + open questions

## Available Documents

| Document | When to Use |
|----------|-------------|
| **Launch & Learn Plan** | Planning launch strategy and evaluation |
| **Cross-Functional Launch Plan** | Coordinating across Eng, Design, Marketing, Sales, Support |
| **Feature Evaluation (TARS)** | Assessing Target, Adoption, Retention, Satisfaction |
| **Project Retrospective** | Learning from the project for future iterations |

For full prompt templates, see [references/prompts.md](references/prompts.md).

### TARS Framework
- **Target**: Population definition and size
- **Adoption**: Event tracking, rate, segments
- **Retention**: Core action, curve, cadence
- **Satisfaction**: Methods and signals

### Output Conventions
- Markdown format with clear section headers
- ▲ marker for assumptions
- End each document with: Risks, Open Questions, Next 2 Actions

---

## Skill Graph Position + Self-Improvement Hook

```
↑ FEEDS FROM: pm-development (what was built and shipped)
→ YOU ARE HERE: pm-launch
↓ OUTPUTS TO: retro learnings → pm-strategy (next cycle)
```

### After Retrospective Runs

This is the self-improvement hook. When a retrospective is complete:

1. **Distill learnings into the knowledge graph:**
   - Patterns that worked → append to `pm-craft/patterns.md`
   - Anti-patterns / failures → append to `pm-craft/anti-patterns.md`
   - Role-specific learnings → append to `me/episodic-memory.md`
   - Project archived → move to `role/projects/archive/`

2. **Close open decision outcomes:**
   - Check decisions made during this project in `role/decisions/`
   - Fill in "Actual Outcome" for each

3. **Feed into next strategy cycle:**
   - Activate `pm-strategy` with retro learnings as input
   - The loop closes: launch → learn → strategy → validate → design → build → launch
