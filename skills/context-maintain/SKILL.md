---
name: context-maintain
description: |
  Self-improvement skill. Reads session logs, flags contradictions, fills gaps, and proposes skill amendments. This is the observe → inspect → amend → evaluate loop made explicit.
  TRIGGERS: "maintain the knowledge graph", "context check", "what needs updating", "clean up the graph", "review gaps", "what's stale", or on a weekly basis. Also activate when session-log shows the same gap appearing 2+ times.
  Produces: updated knowledge files, filed gaps, flagged contradictions, proposed skill amendments.
---

# Context Maintain

## Purpose

Skills and knowledge decay if nobody maintains them.
This skill is the maintenance loop — it reads failure signals from the session log and acts on them.
It does NOT silently modify anything. It proposes changes; Noam approves structural ones.

## The Loop: Observe → Inspect → Amend → Evaluate

### OBSERVE
Read `meta/session-log.md` — all entries since last maintenance run.
Look for:
- Context gaps that appear more than once (chronic missing knowledge)
- Corrections that appear more than once (stale or wrong knowledge in the graph)
- Skill failures — cases where a skill produced wrong output or was invoked at wrong time
- Decisions with no "Actual Outcome" filled in (flagged by age)

### INSPECT
Read `meta/gaps.md` and `meta/contradictions.md`.
Cross-reference with session-log observations.
Identify: What is the root cause of each recurring issue?
- Is it missing information → fill the knowledge file
- Is it wrong information → correct the knowledge file
- Is it a skill description problem → propose skill amendment
- Is it an architectural gap → propose new file/section

### AMEND
For each issue, take the appropriate action:

**If knowledge is missing:**
- Add the information to the relevant file
- Remove from `meta/gaps.md` (move to `meta/changelog.md` as resolved)

**If knowledge is wrong/stale:**
- Update the relevant file with correct information
- Append to `meta/contradictions.md` if it was a conflict
- Note correction in `meta/changelog.md`

**If a decision has no outcome after 30+ days:**
- Add a ▲ flag to the decision record
- Add to `meta/gaps.md` as "Pending outcome: [link]"
- Ask Noam: "What happened with [decision]?"

**If a skill keeps failing or over/under-triggering:**
- Write a specific proposed amendment:
  ```
  PROPOSED SKILL AMENDMENT
  Skill: [skill-name]
  Issue: [what's going wrong, with evidence from session-log]
  Current description: [paste current]
  Proposed description: [paste improved version]
  Rationale: [why this fixes it]
  ```
- Present to Noam for approval
- If approved: use `skill-creator` skill to implement it

**If a skill GRAPH connection is missing:**
- Identify which skill should reference which
- Propose adding a wikilink in the relevant SKILL.md
- Present to Noam for approval

### EVALUATE
After amendments are made:
- Note in `meta/changelog.md` what changed and why
- In the NEXT session: check if the gap/correction appears again in session-log
- If it recurs → the amendment was insufficient → inspect again

## Skill Graph Health Check

Once per maintenance run, check the skill graph:
```
pm-strategy → pm-validation → pm-design → prd → pm-development → pm-launch
```
Questions to ask:
- Does each skill's output naturally feed into the next?
- Are there wikilinks between adjacent skills in their references/?
- Is there a skill missing for a workflow Noam does repeatedly?

If a workflow recurs in session-log with no skill to support it → propose a new skill via `skill-creator`.

## Knowledge Graph Health Check

Once per maintenance run, scan for:
- **Orphan files:** files not linked from any index or other file
- **Stale files:** files with `last-updated` older than 60 days (flag for review)
- **Empty files:** files created as placeholders with no content (prioritize filling)
- **Contradiction candidates:** two files making claims about the same thing (read both, compare)

## Output Format

After a maintenance run, produce a summary:

```markdown
## Context Maintenance Run — [YYYY-MM-DD]

### Gaps Resolved
- [List with what was added and where]

### Knowledge Updated
- [List with what was changed and why]

### Decisions Needing Outcomes
- [List with links and dates]

### Proposed Skill Amendments
- [Skill, issue, proposed fix — awaiting approval]

### Knowledge Graph Health
- Orphans found: [n]
- Stale files: [n]
- Contradictions flagged: [n]

### Next Maintenance Recommended: [date]
```

---

**Skill graph:**
- Reads from: `meta/session-log.md`, `meta/gaps.md`, `meta/contradictions.md`, all knowledge files
- Writes to: knowledge files (amendments), `meta/changelog.md`, `meta/gaps.md` (resolutions)
- Proposes amendments to: any skill in the graph (via `skill-creator`)
- This skill IS the self-improvement loop. Run it weekly for a compounding system.
