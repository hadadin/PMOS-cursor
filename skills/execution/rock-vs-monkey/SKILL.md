---
name: rock-vs-monkey
description: |
  Convert vague, circular blockers into structured decisions using the Rock Template (context → options → criteria → recommendation → owner).
  TRIGGERS: When a blocker keeps getting handed around with no resolution, when a meeting about a problem goes in circles, or when an issue feels amorphous and undecidable.
topic: execution
subtopic: problem-framing
output: Rock Template per issue (context, options, criteria, recommendation, owner) with decision backlog
kb-source: PM-Knowledge-Base/04-Development/risk-management.md
---

# Rock vs Monkey — Problem Framing

> **One-liner**: A "monkey" is a problem that keeps getting handed back because nobody owns a decision. A "rock" converts it into a structured, decidable frame.

---
## When to Use
- A blocker keeps getting discussed but never resolved
- A meeting about a problem goes in circles
- Someone says "we need to figure this out" for the third time
- Issues feel amorphous and nobody knows who should decide

---
## Required Inputs
- **Issues currently blocking progress:** List them, even if vague
- **Product/project goals:** What are we optimizing for
- **Decision-makers:** Who can actually make this call

---
## The Framework

### Monkey Anti-Patterns (what to stop doing)
- Discussing without options on the table
- Assigning ownership without decision authority
- Re-raising the same issue in different meetings
- "Let's think about it more" without a deadline

### Rock Template (apply to each blocker)

```markdown
## Rock: [Issue Title]

**Context:** [Why this matters, what's blocked, what happens if we don't decide]

**Options:**
1. [Option A] — tradeoffs: [pro/con]
2. [Option B] — tradeoffs: [pro/con]
3. [Option C: do nothing] — tradeoffs: [pro/con]

**Decision Criteria:** [What matters most — speed? quality? cost? user impact?]
Tie to product goals, not personal preference.

**Recommendation:** [Option X] because [reasoning tied to criteria]

**Owner:** [Name] | **Decide by:** [Date]
```

### Decision Backlog

After converting all blockers to rocks:

| Issue | Recommendation | Owner | Decide By | Status |
|-------|---------------|-------|-----------|--------|
| [Issue] | [Option X] | [Name] | [Date] | Open |

---
## Tips
- Write the Rock Template BEFORE the meeting. Arriving with a structured frame cuts meeting time by 50%.
- Every rock needs a "do nothing" option to make the cost of inaction visible.
- Criteria must tie to product goals, not authority ("Shir prefers X" is not a criterion).

---
## Output Conventions
- Mark assumptions with ▲
- Every issue must have options, criteria, and an owner
- End with: Risks, Open Questions, Next 2 Actions

---
## Cross-References
- [[bottleneck-diagnosis]] — find the bottleneck, then frame it as a rock
- [[clean-escalation]] — when peers disagree on the recommendation
- [[decision-architecture]] — Type 1 vs Type 2 framing for risk calibration
- [[pre-mortem]] — surface issues that will become monkeys if not framed now
