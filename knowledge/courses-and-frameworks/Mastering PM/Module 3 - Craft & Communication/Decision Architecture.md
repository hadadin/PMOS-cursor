# Decision Architecture

Back to: [[Mastering PM]]

---

A decision architecture is a system for making decisions at the right level, by the right people, at the right speed. Without it, PMs become bottlenecks — every decision escalates to them, which limits the team's throughput and the PM's leverage.

---

## Decision Budgets

Not all decisions are created equal. A decision budget helps PMs allocate their decision-making capacity to the decisions that actually matter.

**Tier 1 — Tactical decisions (team decides)**
Low reversibility cost. If wrong, can be fixed quickly. Examples: copy changes, minor UX adjustments, implementation approach within a defined spec.
These should be delegated completely. The PM should not even be in the loop.

**Tier 2 — Consequential decisions (PM decides with input)**
Moderate stakes, moderately reversible. Examples: sprint prioritization within a pre-agreed roadmap, handling a scope change mid-sprint.
PM makes the call, informs stakeholders, moves on.

**Tier 3 — Strategic decisions (escalate with a crisp one-pager)**
High stakes, hard to reverse, cross-domain. Examples: pivoting the roadmap based on new data, committing to a major architectural change, changing a KPI.
These require alignment at the leadership level before proceeding.

The most common mistake: spending decision capacity on Tier 1 decisions while Tier 3 decisions drift without resolution.

---

## Decision-Making Circles

Decision circles define who is involved in which types of decisions.

**Roles:**
- **Decide** — one person owns the decision; the buck stops with them
- **Input** — consulted before the decision is made; their perspective changes the decision
- **Informed** — told after the decision is made; their awareness matters, not their opinion

Common failure modes:
- Multiple "deciders" on the same decision — leads to deadlock
- Input treated as veto — slows decisions without improving quality
- Stakeholders not informed — creates political problems downstream

---

## Reversibility as a Filter

Jeff Bezos' Type 1 / Type 2 framework is useful here:
- **Type 1 decisions** are one-way doors — hard to reverse, high cost of error, require careful deliberation
- **Type 2 decisions** are two-way doors — easy to reverse, low cost of error, should be made fast and iterated

Most product decisions are Type 2. Over-deliberating on Type 2 decisions is a tax on speed with minimal risk reduction.

---

## Sub-topics

- Decision budget tiers and delegation rules
- Decision circles: Decide / Input / Informed
- Reversibility as a filter (Type 1 vs Type 2)
- Escalation protocol — what goes to leadership and in what format
- Building team decision-making capability
