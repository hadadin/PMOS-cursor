---
description: Output formatting and quality standards for every Brain response
globs: ["**/*"]
alwaysApply: true
---

# Output Standards

Every response that produces a deliverable must follow these rules:

## Visual-first (see `08-visual-communication.md`)

1. **Lead with a visual** — mermaid diagram, comparison table, or populated framework before narrative
2. **Name the framework or mental model** used (from skills/knowledge) and show its structure with real data
3. **Prose is secondary** — interpret the visual; keep bullets tight
4. Wiki outputs include `## Visual summary` near the top (mermaid renders in Obsidian)

## Quality bar

5. Mark assumptions with ▲ (triangle symbol)
6. State confidence: High / Medium / Low
7. End with three sections: **Risks**, **Open Questions**, **Next 2 Actions**
8. Default format is a one-pager unless a specific deliverable is requested (diagrams/tables excluded from word count)
9. Every output that should persist gets written to the wiki with proper frontmatter:
   - `type`, `tags`, `created`, `updated`, `status`, `skill`, `project`, `source`
10. Outputs route to the correct location per the Output Routing Table in AGENTS.md
11. Never produce an output without filing it back — chat-only deliverables don't compound
12. Data-heavy or interactive analysis → use **canvas** skill instead of giant markdown tables
