# Feature Development

Module: [[PM Foundations/Module 3 - Development]]
Course: [[PM Foundations]]

---

Operational guide for managing a feature through the build phase.

---

## Map the Team

Before kickoff, understand who is involved and what their role is.

For each team member:
- What do they own in this feature?
- What do they need from you and when?
- What are their constraints (other projects, dependencies, expertise limits)?

Mapping the team surfaces dependencies early. An undiscovered dependency mid-sprint is a schedule risk. Discovered during team mapping, it is a planning input.

---

## Kickoff

The kickoff meeting has one goal: ensure everyone starts with a shared understanding of what is being built, why, and what "done" means.

Kickoff agenda:
1. Problem recap — why are we building this?
2. Spec walkthrough — what are we building?
3. Acceptance criteria — what does done look like?
4. Open questions — what is still unresolved? (resolve or assign owner)
5. Timeline — key milestones and dependencies
6. Communication plan — how often will we sync, in what format?

After kickoff: any open questions have owners and deadlines. There should be no unresolved ambiguity in the spec.

---

## Execution Phase

The PM's role during execution is to unblock, not to manage.

Daily practice:
- Monitor for blockers — the most important question is "is anything stopping you?"
- Resolve open questions within 24 hours — engineers should not be waiting on PM input
- Track scope creep — log every "small addition" to the original spec; they compound

Weekly practice:
- Assess whether the team is on track for the milestone
- Identify the highest-risk item and focus attention there
- Communicate status to stakeholders before they ask

---

## Communication During Development

Different stakeholders need different information at different cadences.

| Stakeholder | What They Need | Cadence |
|------------|----------------|---------|
| Engineering team | Blockers resolved, open questions answered, scope clarity | As needed / daily |
| Design | Feedback on implementation, flagged deviations from spec | Weekly |
| Manager/leadership | Status against milestone, risks, scope changes | Weekly or bi-weekly |
| Dependent teams | What you are building, when it ships, how it affects them | At major milestones |

---

## Dealing with Scope Changes

Scope changes are inevitable. The question is how to handle them without destroying the timeline or the team.

Framework for each change request:
1. Is it in or out of scope? (check against the original acceptance criteria)
2. If out of scope: is it urgent enough to change the timeline? Or can it go in the backlog?
3. If it changes the timeline: what is the tradeoff? (cut something else, push the date, reduce quality)

Never silently absorb a scope change. Every change is a decision. Make it explicit and document it.

---

## Handling Discovery and Usability Issues

During development, engineering or design may discover:
- Technical constraints that make the spec as written unfeasible
- Usability issues that emerge when interactive prototypes are built
- Edge cases that were not covered in the spec

Triage process:
- Is this a blocking issue (cannot ship without fixing) or a quality issue (should fix before v2)?
- If blocking: what is the fastest acceptable resolution?
- If quality: log it, do not derail the current sprint

---

## Retro

Every feature should end with a retro. Not optional.

Retro format:
- What went well? (preserve for next time)
- What did not go well? (diagnose root cause)
- What will we do differently next time? (specific, actionable)

The output is process changes, not blame. A retro that ends without specific changes is a retro that produced no value.

---

## Sub-topics

- Team mapping template
- Kickoff meeting structure
- Blocker identification and resolution process
- Scope change triage framework
- Retro facilitation — extracting actionable changes
