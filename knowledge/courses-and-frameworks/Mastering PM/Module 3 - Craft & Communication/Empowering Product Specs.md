# Empowering Product Specs

Back to: [[Mastering PM]]

---

Most product specs tell engineers what to build. Empowering specs tell engineers what problem to solve and why — then trust them to make good implementation decisions. This distinction creates ownership, reduces back-and-forth, and produces better technical solutions.

---

## Empowering Context

The context section of a spec is not background filler. It is the most important part.

A strong context section answers:
- **Why this, why now** — what is the business situation that makes this the right priority?
- **User problem** — what specifically is the user experiencing? Quotes and data beat summaries.
- **Definition of success** — what metric moves, by how much, and by when?
- **Constraints** — what is non-negotiable? (timeline, budget, architecture, compliance)
- **Non-goals** — what are we explicitly not solving in this version?

Non-goals are underrated. Without them, scope creep is inevitable and engineers spend cycles on things that were never intended.

---

## Empowering Implementation

The implementation section specifies behavior, not code.

**What to include:**
- User flows — what the user does step by step, including edge cases and error states
- Acceptance criteria — specific, testable conditions that define "done"
- Open questions — unresolved decisions flagged explicitly, not buried
- Assumptions — what must be true for this solution to work

**What not to include:**
- Database schema prescriptions (unless there is a specific constraint)
- Implementation choices that are in the engineer's domain
- UI pixel specifications (unless there is a design constraint — link to the design file instead)

**The key test:** Could the engineer implement this without asking you a question? If not, the spec is incomplete. If they could implement it multiple ways that all satisfy the spec, that is fine — that is their judgment call.

---

## Spec as a Communication Tool

The spec is not a contract. It is the opening move in a conversation.

- Share the draft early — a 60% draft that starts a conversation is better than a 100% draft that surprises engineers
- Explicitly invite engineering input on the approach before work starts
- Treat pushback as information — engineers often see constraints the PM does not

---

## Sub-topics

- Context section: why this, why now, definition of success, non-goals
- User flows and edge case coverage
- Writing testable acceptance criteria
- Managing open questions in the spec
- Spec review process — when to share and with whom
