---
description: Visual-first communication — frameworks, mental models, and diagrams before prose
globs: ["**/*"]
alwaysApply: true
---

# Visual Communication (priority)

Noam understands and explains better **visually**. Every Brain response and wiki deliverable should **show the thinking**, not only tell it.

## Priority order

1. **Visuals** — diagrams, tables, matrices, maps (lead with these)
2. **Frameworks** — name the framework, show its structure filled with this context
3. **Mental models** — explicit model + how it applies here
4. **Prose** — short narrative that interprets the visuals (not a wall of text)

## Required habits

### Every deliverable (unless user asks for prose-only)

Include **at least one** of:
- **Mermaid** diagram (flowchart, sequence, quadrant, timeline, mindmap, C4-style)
- **Comparison table** (options, stakeholders, metrics, before/after)
- **Framework block** (labeled sections: e.g. Problem → Insight → Options → Recommendation)

### Frameworks

- Pull from `.cursor/skills/` and `knowledge/` when relevant — **name it in the title** (e.g. "Opportunity Solution Tree — Registration")
- Show the **empty framework shape**, then populate with this project's facts
- Link to the skill or knowledge file in the wiki output when filing back

### Mental models

- State the model in one line: *"Using: Jobs-to-be-Done / Decision Hill / PNIP pyramid"*
- Diagram the forces, levers, or layers before recommending action
- Prefer models that reduce ambiguity (2×2, funnel, loop, hierarchy)

### Explain like Noam presents

- Stakeholder updates: **status table + one diagram**, not paragraphs
- Strategy: **map or tree** (domains, bets, metrics) before bullets
- Discovery: **OST or journey map** before narrative synthesis
- Decisions: **options matrix** (criteria × options) before recommendation

## Format cheat sheet

| Situation | Default visual |
|-----------|----------------|
| Process / flow | Mermaid flowchart or sequence |
| Ownership / RACI | Table |
| Prioritization | Scored table or 2×2 |
| System / architecture | Mermaid or layered boxes |
| Timeline / roadmap | Gantt-style mermaid or phased table |
| Retention / growth | Loop diagram (mermaid) |
| Metrics | Hierarchy tree or altitude map table |
| Stakeholders | Power–interest grid or relationship diagram |

## Canvas

For quantitative, multi-tab, or interactive analysis, use the **canvas** skill (`.cursor/skills-cursor/canvas/SKILL.md`) instead of long markdown tables in chat.

## Wiki outputs

When filing to `company/` or `outputs/`:
- Embed mermaid in the markdown file (Obsidian renders it)
- Add a `## Visual summary` section near the top
- Keep prose under the visuals; one-pager word limit still applies to *narrative*, not diagrams

## Anti-patterns

- ❌ Three pages of bullets with no diagram
- ❌ Naming a framework in passing without showing it
- ❌ "See above" without a visual anchor
- ❌ Replacing a simple diagram with dense jargon
