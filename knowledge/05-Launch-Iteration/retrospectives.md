---
tags: [retrospectives, learning, project-retrospective, sprint-retro, communication]
sources: [PM Foundations - Launch]
created: 2026-03-28
aliases: ["sprint retros drive tactical learning while project retros drive strategic learning"]
---

# Retrospectives: Learning from Launch

Retrospectives are structured reflections on what happened, what worked, what didn't, and what we'll change next time.

Two types: **Sprint Retrospectives** (tactical) and **Project Retrospectives** (strategic).

---

## Sprint Retrospectives: Weekly Learning Cycles

Sprint retros happen regularly (usually end of sprint) and help teams improve their execution process.

### Format (1 Hour)

**Stage 1: Setting the Stage (5 minutes)**
- Facilitator opens: "Goal is learning, not blaming. What do we learn this sprint?"
- Share one highlight from the sprint (sets positive tone)
- Reminder: "We're looking for patterns, not singling out individuals"

**Stage 2: Individual Reflection (10 minutes)**
- Each person silently writes (or types) on sticky notes:
  - **Keep:** What went well, should continue doing
  - **Fix:** What didn't work, should change
  - **Watch:** What's concerning but not urgent; monitor it

**Format options:**
- Sticky notes on a board (physically gather around)
- Shared Google Doc (people type simultaneously)
- Miro/Figma board (distributed teams)
- Notion document (asynchronous, but then discuss synchronously)

**Example output:**
```
Keep:
  - Daily standup was focused, caught blockers early
  - Design review process prevented late surprises
  - QA testing was thorough

Fix:
  - Requirements were ambiguous mid-sprint
  - Estimates were off (underestimated by 30%)
  - Communication between teams was slow

Watch:
  - New tech choice working but hard to debug
  - One person is overloaded
  - Customer feedback is surfacing scope creep
```

**Stage 3: Group Discussion (40 minutes)**
- Go theme by theme (not person by person)
- Gather similar notes: "Several people mentioned ambiguous requirements. What happened?"
- Discuss: "Why did this happen? What can we change?"
- Reach tentative agreement: "Going forward, we'll do X to prevent this"
- Record: Note any disagreements for follow-up (not blocker)

**Key facilitation rules:**
- One person talks at a time (listen, don't interrupt)
- Distinguish between fact and interpretation ("We shipped late" vs "Someone was lazy")
- Focus on behaviors, not people ("We need better requirement review" not "Engineering didn't read the spec")
- Aim for consensus, but don't need unanimity

**Example discussion:**
```
Observation: "Several people said requirements were ambiguous"

Questions:
  - When did we discover ambiguity? (Mid-sprint)
  - Who should have caught it earlier? (PM in pre-sprint review)
  - What would have helped? (Written requirements review with team)

Action: "Going forward, PM will do 30-min requirements review with engineering before sprint kickoff"
Owner: PM
Timeline: Next sprint
How we'll know it worked: "Requirements questions happen in review, not mid-sprint"
```

**Stage 4: Action Items (5 minutes)**
- Identify 1-3 changes for next sprint (not more, or they'll get lost)
- Assign owner (not "we'll all do it")
- Make specific (not "communicate better" but "15-min daily sync instead of async updates")
- How to measure: "How will we know if this worked?"

**Example action items:**
1. PM: 30-min requirements review with engineering before sprint kickoff
2. Engineering lead: Document assumptions in PRs (to catch misunderstandings earlier)
3. PM: Use same estimation process (T-shirt sizing) that worked this sprint

### What NOT to Do

**Anti-pattern: Blame and defensiveness**
- "Jerry always underestimates" → Instead: "How can we improve estimation accuracy?"
- "Design was slow" → Instead: "What blockers is design facing? How do we unblock?"

**Anti-pattern: Ignoring hard topics**
- Team is frustrated, burned out, or at odds → Name it, don't avoid it
- "How is morale?" "Fine." → Dig deeper. Be safe.

**Anti-pattern: Making retros optional**
- "Retros take time, let's skip this week" → Retros are how you improve; make them mandatory
- People not showing up → Retro is mandatory; if someone can't make it, reschedule

**Anti-pattern: Making retros about senior person venting**
- PM/lead uses retro to share feedback on team → That's 1-on-1 territory, not retro
- Makes team afraid to speak up

### Post-Retro Actions (Within 1 Day)

**PM or scrum master responsibilities:**
1. Share retro summary with team and any stakeholders
   - What we did well (keep)
   - What we're changing (fix)
   - Action items with owners and timeline

2. Add improvements to next sprint's work
   - Example: "Spend 30 min on requirements review" becomes a calendar block and task

3. Track follow-up
   - At next retro: "Did we do the requirements review? Did it help?"
   - If action didn't work: "Why? Do we need a different approach?"

---

## Project Retrospectives: Strategic Learning at the End

Project retros are bigger and more strategic. They happen once at the end of a feature/project and inform future projects.

### Preparation (Ideally 1 Week Before Retro)

**For PM:**
1. **Gather balanced perspective**
   - Talk to each function lead (not just engineering)
   - Get wins and challenges from each
   - Identify patterns

2. **Sync with team on timing**
   - Schedule 1.5-2 hours (not 1 hour)
   - Include all key contributors (engineering, design, QA, product, marketing)
   - Avoid right before the next urgent deadline

3. **Create pre-read (Minto Pyramid format)**
   - Start with the conclusion
   - Support with key findings
   - No one reads long pre-reads, so keep it tight

**Pre-Read Template:**
```
# [Feature Name] Project Retrospective Pre-Read

## Key Finding
"[Feature] shipped on time with high quality. Team's structured approach to requirements prevented mid-project scope changes."

## Supporting Evidence
- Timeline: Planned 8 weeks, shipped in 8 weeks (no slip)
- Quality: 0 critical bugs post-launch, 2 minor issues
- TARS: 35% adoption, 45% retention, 70% satisfaction
- Team: 2 unplanned absences handled smoothly, knowledge shared

## Areas for Improvement
- Requirements review took longer than expected (1 week vs 2 days planned)
- Estimation accuracy: 20% variance (acceptable, but improved from 40% on prior projects)
- Cross-team communication: Some delays in getting design feedback from stakeholders

## Recommendations for Next Project
1. Build 1 week into schedule for requirements review (not 2 days)
2. Assign design stakeholder liaison (reduce feedback delays)
3. Continue requirements review process (working well)

Questions for retro discussion:
- Did we miss anything?
- Do you agree with the recommendations?
- What else should we focus on?
```

**Why pre-read matters:**
- People prepare (more thoughtful discussion)
- You skip "storytelling" in the meeting (save 20 minutes)
- Clear what you're discussing (prevents "let's debate what happened")

### Running Project Retrospective (1.5-2 Hours)

**Stage 1: Performance Review (20 minutes)**
- What did we say we'd do? (original goals, timeline, scope, success metrics)
- What did we actually do? (shipped when, at what quality, with what results)
- What matched? What didn't?

**Example:**
```
Planned: Ship by March 15, hit 30%+ adoption, 50%+ retention
Actual: Shipped March 14, 35% adoption, 45% retention
Status: Shipped on time, exceeded adoption target, slightly missed retention target
Reason for miss: Feature is more complex to use than anticipated (needs improvement post-launch)
```

**Stage 2: Iteration Decision (20 minutes)**
- Based on performance, what do we do next?
- Four options:
  1. **Optimize:** Feature works as intended. Make incremental improvements.
  2. **Redesign:** Core idea is good, but implementation needs major work. Restart design/build.
  3. **Roll Back:** Feature didn't work. Remove it. Cut losses.
  4. **Move On:** Feature shipped, achieved minimal goals. Archive it. Focus on next thing.

**Decision framework:**

| Performance | Adoption | Retention | Action |
|---|---|---|---|
| Exceeds goals | High | High | Optimize (invest in improvements) |
| Meets goals | Medium | Medium | Optimize or Move On |
| Misses goals | Low | Low | Redesign or Roll Back |
| Unintended consequences | N/A | N/A | Roll Back immediately |

**Examples:**
```
Example A: Feature exceeded adoption, met retention
Decision: Optimize
Rationale: Core idea worked. Slight UX improvements could boost retention.
Next: Assign PM to polish in next quarter.

Example B: Feature met adoption, missed retention
Decision: Redesign
Rationale: Getting users to try it (adoption worked) but value proposition needs work.
Next: Do user research with non-retained users. Understand why they didn't stick.

Example C: Feature missed both adoption and retention
Decision: Roll Back
Rationale: Neither awareness nor value proposition worked. Not worth iterating.
Next: Remove feature flag. Document lessons learned.
```

**Stage 3: Next Steps Alignment (15 minutes)**
- If Optimize: Who owns the improvements? Timeline?
- If Redesign: When do we restart? Who leads?
- If Roll Back: Process for removing feature?
- If Move On: Archive decision. Communicate to stakeholders.

**Example outcome:**
```
Decision: Optimize (with potential for Redesign in Q3)

Next steps:
- Q2: Address top 3 usability issues (UI polish, better onboarding, error handling)
- Q3: Run user research on retention. Decide: Keep optimizing or Redesign?

Owner: Sarah (Product Manager)
Timeline: 3 weeks for Q2 improvements
Success metric: Improve retention from 45% to 55%
```

**Stage 4: Team Reflection (20 minutes)**
- What did we learn about how we work together?
- What should we repeat on next project?
- What should we change?

**Questions:**
- "What was the best part of this project?"
- "What made communication easy/hard?"
- "Did we have the right skills/resources?"
- "What would you tell the next team doing a similar project?"

**Document this.** These lessons are gold.

### Post-Retro Communication (Within 1 Day)

#### Internal Communication

**Format 1: Slack/Email to Team**
```
Team, here's what we decided in the project retro:

[Feature Name] will be OPTIMIZED in Q2.

Performance:
- Shipped on time (March 14)
- 35% adoption (target: 30%) ✓
- 45% retention (target: 50%) — need to improve
- 70% satisfaction (good)

Next steps:
- Improve UX based on user feedback
- Better onboarding for complex flows
- Fix edge cases causing errors

Sarah owns improvements. First batch ships in 3 weeks.

Lessons we're taking to next project:
- Requirements review process worked really well. Let's keep it.
- Estimation was more accurate this time. Keep the T-shirt sizing approach.
- Cross-team communication had delays. Next time, assign a stakeholder liaison.

Great work, team. This was a solid project.
```

**Format 2: All-Hands Announcement (if feature is public-facing)**
```
[Feature Name] launched in March and is getting great feedback.

Here's what happened:
- 35% of target users have tried it (we hoped for 30%)
- Users who stick with it rate it highly (70% satisfaction)
- We're improving the UX to help more users get value

Next: We're focusing on making it easier to use. Expect improvements in April.

Thanks to [Team Names] for shipping this.
```

#### External Communication

**To Sales/Customer Success:**
```
Subject: [Feature] Retrospective Results

Launch Results:
- 35% adoption (good)
- 45% retention (decent)
- Main feedback: Complex to use, especially for new users

What We're Doing:
- Simplifying the flow in April
- Adding better onboarding
- Improving documentation

How You Can Help:
- Customer feedback on how they're using it? Send to product@company
- Questions from customers? Route to [Support Person] with your input

Timeline: Next improvements by end of April.
```

---

## Handling Iteration Decisions

### Optimize: Feature Works, Make It Better

**What this means:**
- Core idea was right
- Adoption and/or retention is acceptable
- Small improvements could increase value

**Actions:**
- Identify top 3 improvements users requested
- Prioritize for next quarter
- Plan timeline (1-4 weeks usually)
- Measure: Does iteration improve retention/satisfaction?

**Example roadmap:**
```
[Feature Name] Optimizations - Q2 2026
- Week 1-2: Simplify onboarding (high-value, low effort)
- Week 2-3: Fix error handling (medium-value, medium effort)
- Week 3-4: Add advanced settings (low-value, high effort) — defer to Q3
```

### Redesign: Core Idea Good, Implementation Needs Work

**What this means:**
- Value proposition is right, but execution is wrong
- Need to go back to design/build, not just polish

**Actions:**
- Do user research: Why are people not adopting/retaining?
- Understand root cause: Is it UX? Value prop? Market timing?
- Redesign: New approach, new prototype, new build
- This is a medium-sized project (4-8 weeks), not a polish

**Example:**
```
Feature: Advanced Filters
Performance: 10% adoption (target: 25%), 20% retention (target: 40%)

Research finding: 90% of users don't know it exists; of the 10% who try it, 80% find it hard to use.

Decision: The value is there, but discoverability and usability are broken.

Redesign plan:
- Surface the feature more prominently (move to main menu)
- Simplify the UI (remove advanced options, make basic filtering fast)
- Add guided tour for first use
- Estimate: 6 weeks for new design + build + test

Expected: 20%+ adoption, 40%+ retention
```

### Roll Back: Feature Didn't Work

**What this means:**
- Either nobody wants this, or the execution is fundamentally flawed
- Not worth iterating; remove it

**Actions:**
- Communicate decision clearly (to team, customers, stakeholders)
- Timeline: Remove feature flag by [Date]
- Offer alternative: If customers were using it, what's their migration path?
- Document: Why did it fail? What did we learn?

**Example communication:**
```
Decision: We're removing [Feature Name] from the product on April 30.

Why: The feature didn't gain traction (10% adoption despite targeting 30% of users). We tried improving it, but the underlying value proposition wasn't resonating.

For customers using it:
- We're extending support through May 15
- Migration guide for how to achieve the same outcome with [Alternative Feature]
- Questions? Contact support@company

Lessons learned:
- We should have validated the idea more before building
- Better to fail fast and move resources to higher-value work

Thanks to everyone who gave us feedback.
```

### Move On: Feature Shipped, Now Focus on Next

**What this means:**
- Feature met minimum goals
- Not worth further investment right now
- Archive it; revisit if context changes

**Actions:**
- Document feature as "stable, no longer prioritizing improvements"
- Set up monitoring (alert if breaks)
- Respond to critical bugs, but no feature work
- Revisit after 6 months if circumstances change

---

## Common Retrospective Anti-Patterns

**Anti-pattern: "That was great! No changes needed."**
- Everything can improve. Push for specific areas.
- Question: "What one thing would improve this the most?"

**Anti-pattern: "Let's focus on blame."**
- Process failed, not people. Frame as such.
- Change: "How do we prevent this situation in the future?" not "Who made the mistake?"

**Anti-pattern: "Let's commit to 10 improvements."**
- You'll do 1-2. Focus on the one that matters most.
- Better: Pick 1-3, commit fully, measure in 2 weeks.

**Anti-pattern: "Retro outcomes get lost."**
- Document + follow up. If you don't revisit improvements, people lose faith.
- Next retro: "We said we'd do X. Did we? Did it help?"

---

## Retrospective Checklist

Before you run a project retro:

- [ ] Scheduled 1.5-2 hours, all key people invited
- [ ] Pre-read prepared and sent 24 hours before
- [ ] Agenda shared: performance → iteration → next steps → team reflection
- [ ] Facilitator prepared (hopefully not the person being evaluated)
- [ ] Notes will be documented and shared within 1 day
- [ ] Iteration decision will result in specific actions, owners, timelines
- [ ] Follow-up scheduled (when do we re-measure if Optimizing?)

---

## Cross-References

- [[tars-evaluation]] — Retrospective uses TARS data to inform iteration decision
- [[business-value-analysis]] — Understanding business impact informs optimization priorities

## Related

→ [[knowledge/graph/product-craft/_moc-product-craft|Product Craft]]
