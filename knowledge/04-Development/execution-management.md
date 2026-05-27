---
tags: [execution, standups, information-routing, bottleneck-diagnosis, retrospectives]
sources: [PM Foundations - Feature Development]
created: 2026-03-28
aliases: ["execution management keeps development on track through cadence and early problem detection"]
---

# Execution Management

The day-to-day practices that keep development on track and teams healthy.

## Execution Methodologies: Know Your Framework

Different teams use different execution models. As a PM, you don't need to master Scrum mechanics—you need to understand the rhythm and cadence you're operating in.

### Common Models

| Model | Rhythm | Best For | PM Role |
|---|---|---|---|
| **Waterfall** | Phase-based (req → design → build → test → deploy) | Known requirements, low uncertainty | Detailed upfront planning, phase gates |
| **Agile** | Iterative, continuous delivery | Uncertain requirements, learning as you go | Backlog grooming, sprint planning, feedback loops |
| **Scrum** | 2-week sprints, ceremonies, velocity tracking | Teams with consistent composition | Sprint planning, standups, retros, story refinement |
| **Kanban** | Continuous flow, WIP limits, pull-based | Maintenance, support, varied work sizes | Bottleneck identification, flow optimization |
| **Hybrid** | Sprints + continuous delivery | Most modern teams | Adapt to your team's actual practice |

### What You Actually Care About

Regardless of model:
- **Is there a clear cadence?** (Do we know when things happen?)
- **Can we forecast?** (Can we predict when we'll ship?)
- **Do we catch problems early?** (Or do they surprise us 80% done?)
- **Is the team healthy?** (Or exhausted, confused, burned out?)

If the execution model prevents these, change the model.

---

## Daily Standups: The Core Hygiene Practice

A standup is not a status report. It's a **blocker-surfacing mechanism**.

### Cadence & Format

**When:** Same time every day (e.g., 10 AM)
**Duration:** 15 minutes maximum
**Who:** Team + PM (optional but recommended), optionally stakeholders (but limit)
**Where:** 1 or 2 locations; if remote, synchronous video

### The Format: Progress → Plans → Blockers

Each person (or pair) briefly covers:

1. **Progress (1-2 minutes):** What did I complete yesterday?
   - Focus: finished work, not work-in-progress
   - Example: "Finished the API integration, PR merged"
   - Not: "I was working on the API"

2. **Plans (1-2 minutes):** What will I work on today?
   - Focus: what unblocks others or moves toward shipping
   - Example: "Starting QA on the new flow, pair with Jamie on the API tests"
   - Not: "Gonna keep working on stuff"

3. **Blockers (1-2 minutes):** What's preventing progress or needs unblocking?
   - Focus: anything that takes >2 hours to resolve without help
   - Example: "Waiting for design feedback on error states" or "Database credentials not set up in staging"
   - Not: "I'm thinking about the architecture" (that's design work, not a blocker)

### Culture Building: Psychological Safety

Standups fail when:
- People hide blockers (fear of looking bad)
- Managers use it as a control mechanism ("Why didn't you finish that?")
- It becomes a 1-on-1 with the PM
- Blockers are ignored ("Let's talk about it offline" = never happens)

**Healthy standup behaviors:**
- **Blockers are celebrated**, not criticized ("Oh good catch, let me help" not "How did you let this happen?")
- **Resolved blockers get acknowledged** ("Thanks for unblocking the deploy")
- **If someone is consistently blocked, you stop and problem-solve** (not move on)
- **Time is protected** (interruptions are rescheduled)

### PM's Standup Role

**Do:**
- Listen for blockers and make note of them
- Unblock or escalate within 2 hours
- Protect the standup from becoming a meeting about meetings
- If a sub-discussion emerges, "Let's talk about that after standup"

**Don't:**
- Ask people "Why weren't you done?"
- Use it as a sync with different team members (that's 1-on-1s)
- Let it go over 15 minutes
- Cancel it frequently (consistency matters for culture)

---

## Intelligent Information Routing: Protecting Your Team

Your team is bombarded with requests, questions, feedback, and noise. Your job is filtering signal from noise so they can focus.

### The Three-Tier Filter

#### Tier 1: Importance
**Question:** Does this need the team's attention right now?

**Drops at this tier:** Cosmetic feedback, hypothetical "what ifs", nice-to-have feature requests, urgent-sounding but non-blocking questions

**Example:** "Customer said the button color should be slightly darker" → Handle it yourself or batch for later, don't interrupt engineering.

**Keeps:** Critical bugs, customer escalations, architectural decisions that unblock work

#### Tier 2: Correctness
**Question:** Is this accurate, or is it someone's opinion/guess?

**Drops at this tier:** Speculation, half-investigated bugs, vague complaints without context

**Example:** "Performance is terrible" (without measurements) → Investigate first, come back with: "P99 latency increased from 200ms to 800ms. Likely culprit: the new dashboard query."

**Keeps:** Data-backed issues, questions from reliable sources, genuine unknowns

#### Tier 3: Resolution
**Question:** Is there a clear action the team should take?

**Drops at this tier:** Updates that are FYI only, problems that need investigation first, ambiguous requests

**Example:** Feedback: "I don't like the new design" → Investigate: Is it usability? Aesthetics? Misalignment with brand? Then come back with specific ask.

**Keeps:** "We found a data corruption bug in field X, here's the PR with a fix" or "Design change needed: the flow is causing 40% abandonment on mobile"

### Information Routing in Practice

**Incoming request/feedback/bug:**
1. **Does it pass Tier 1 (importance)?**
   - Yes → Move to Tier 2
   - No → Handle yourself, batch, or decline

2. **Does it pass Tier 2 (correctness)?**
   - Yes → Move to Tier 3
   - No → Investigate more, then circle back

3. **Does it pass Tier 3 (resolution)?**
   - Yes → Route to team with context and ask
   - No → Investigate more to make ask clear

4. **Route with context:**
   - "Why" this matters
   - "What" we need from them
   - "When" (urgency)

**Example of well-routed request:**
```
Subject: Urgent - Database query timeout in dashboard (P99 latency 800ms → 2s)

Why: Customer report + monitoring alert triggered. Impacting 2% of dashboard sessions.

What: Can backend investigate query on dashboard/user-stats endpoint?

When: Today if possible (blocking release readiness)

Debug: Query plan attached, metrics dashboard here [link]
```

**Example of poorly-routed request:**
```
Subject: Dashboard slow

Why: Someone said it's slow

What: Fix it

When: Whenever

(No data, no reproduction steps, no context)
```

---

## Diagnosing Bottlenecks: Why Is Shipping Slow?

When a project slows down, there are usually three culprits:

### Type 1: New Complexity (Discovered During Build)

**Signal:** "We thought this was straightforward, but it's more complex than expected"

**Example:**
- Edge case discovered (payments on iOS have a compliance requirement we didn't know)
- Architecture issue (the approach we chose doesn't scale the way we thought)
- Integration complexity (the third-party API is less stable than expected)

**Diagnosis:**
- Ask: "What surprised us?"
- Outcome: Extend timeline or reduce scope

**Prevention:**
- Technical spikes during planning
- Early architecture reviews
- Third-party integration testing before committing to timeline

### Type 2: Dependencies (Blocked on External Work)

**Signal:** "We're waiting for X to ship before we can proceed"

**Example:**
- Design blocked on stakeholder feedback
- Engineering blocked on database schema change by another team
- QA blocked on test environment setup
- Deployment blocked on DevOps approval

**Diagnosis:**
- Ask: "What are we waiting for? Who owns it? When will it be done?"
- Outcome: Parallelize (can other work happen?), escalate (get prioritized), or wait (accept the delay)

**Prevention:**
- Dependency mapping during planning
- Early engagement with dependent teams
- "Assume X is ready; if not, we have plan B" thinking

### Type 3: Missing Requirements (Building the Wrong Thing)

**Signal:** "We're building something, but it's not what was needed"

**Example:**
- Ambiguity in requirements leads to multiple interpretations
- Assumption was wrong (turns out users don't want this flow)
- Scope creep (requirements keep changing)

**Diagnosis:**
- Ask: "Are we building what we intended? Is feedback surfacing changes?"
- Outcome: Clarify requirements, accept some rework, reduce scope

**Prevention:**
- Requirements reviews before kickoff
- Design validation (user testing) before engineering
- Scope lock during development (change control process)

---

## Five Whys: Root Cause Analysis Framework

When something goes wrong, ask "why" five times (sometimes fewer) to get to the real cause.

### Example: Feature shipping 2 weeks late

**Why 1:** "Why is it 2 weeks late?"
→ "Engineering says they underestimated the integration work"

**Why 2:** "Why was it underestimated?"
→ "The third-party API was less documented than expected"

**Why 3:** "Why didn't we discover that before starting?"
→ "We didn't do a proof-of-concept/spike with the API"

**Why 4:** "Why didn't we do a spike?"
→ "Timeline was tight, felt like we'd lose a week"

**Why 5:** "Why did the timeline push for speed over learning?"
→ "Stakeholder was pushing for a specific ship date without flexibility"

**Real root cause:** Unrealistic timeline set without technical exploration. Solution: For next feature, build in 1-week spike before estimating.

### How to Run Five Whys

1. Start with the symptom (late, low quality, low adoption)
2. Ask why without blame ("Help me understand...")
3. Listen to the answer
4. Ask why again on that answer
5. Stop when you reach a controllable cause (not "the market", but "we didn't research the market")
6. Design a change to prevent it next time

---

## Sprint Retrospectives: Learning Without Blame

A retrospective is a structured reflection on what happened and what we should change.

### Format (1 Hour)

**Stage 1: Setting the Stage (5 minutes)**
- PM or facilitator opens: "Goal is learning, not blaming"
- Share one highlight from the sprint (celebrating something good sets tone)

**Stage 2: Individual Reflection (10 minutes)**
- Each person silently writes:
  - **Keep:** What went well, should continue
  - **Fix:** What didn't work, should change
  - **Watch:** What's concerning but not urgent
- Format: sticky notes, notebook, shared doc (whatever is quick)

**Stage 3: Group Discussion (40 minutes)**
- Go theme by theme:
  - Gather similar keeps/fixes
  - Discuss: What do people think?
  - Agree: What will we actually change?
  - Disagree: Document for follow-up (not a blocker)
- Key: One person talks at a time; listen to understand, not to defend

**Stage 4: Action Items (5 minutes)**
- Commit to 1-3 changes for next sprint
- Who owns each one?
- How will we know if we fixed it?

### Examples of Good Retro Outcomes

**Good:** "We'll spend 30 minutes every planning session on design review to catch ambiguity early"
**Bad:** "We'll communicate better" (vague, unmeasurable)

**Good:** "Daily standup will have a blocker check-in: if someone has been blocked >2 hours, we solve it immediately"
**Bad:** "We'll be more proactive" (unclear what this means)

### What NOT to Do

- **Blame individuals:** "Jerry always misses estimates" → Instead: "How can we improve estimation accuracy?"
- **Rehash decisions:** "Should we have built this differently?" → Instead: "Going forward, how do we architecture review?"
- **Ignore hard topics:** If people are frustrated, uncomfortable, or burning out, name it
- **Make retros optional:** They're how teams improve; make them mandatory

### Post-Retro Actions

**Immediately (within 1 day):**
- Share retro summary with team and stakeholders
- Assign DRIs for action items
- Add improvements to next sprint planning

**Follow-up (end of next sprint):**
- Check: Did we actually do the change? Is it working?
- If not, debug why (too hard to implement? Wrong fix?) and adjust

---

## Cross-References

- [[development-playbook]] — Team roles and DRI assignments that support execution
- [[milestone-planning]] — Milestone structure that guides daily execution
- [[risk-management]] — How to manage risks that emerge during execution

## Related

→ [[knowledge/graph/product-craft/_moc-product-craft|Product Craft]]
