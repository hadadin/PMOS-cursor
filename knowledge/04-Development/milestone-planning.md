---
tags: [milestone-planning, feature-development, frameworks, DUDD]
sources: [PM Foundations - Feature Development]
created: 2026-03-28
aliases: ["DUDD milestones deliver user value at each step of development"]
---

# Milestone Planning

A structured approach to defining delivery milestones that balance shipping speed with user value and technical feasibility.

## The DUDD Framework: Value-Driven Milestones

DUDD helps you define milestones that deliver user value at each step, rather than building in a black box until "done."

### D — Discoverability
**Question:** Can users find and understand the feature exists?

Users can't use what they don't know about.

#### Key Drivers
- **Visual cues:** Is the feature visible in the UI? (button, menu item, tab)
- **Tooltips & microcopy:** Does it explain what it does in 1-2 sentences?
- **Onboarding:** For complex features, do new users see a walkthrough?
- **Notifications:** Do you tell existing users about the feature? (in-app, email, notifications)
- **Help content:** Is there documentation available when users need it?

#### Discoverability Milestone Outcomes
- Beta users can find the feature without help
- New users during onboarding discover it organically
- Documentation is ready and searchable
- Tooltips are clear enough for self-service

#### Why This First?
Features have zero adoption if no one knows about them. Shipping a hidden feature is worse than shipping late—it wastes engineering effort.

### U — Usability
**Question:** Can users actually use it without excessive friction?

Even if they find it, it has to work smoothly.

#### Key Drivers
- **Physical friction:** Clicks, typing, scrolling to get to the feature
- **Cognitive friction:** Is it intuitive? Do users understand what will happen if they click?
- **Error handling:** What happens when things go wrong? Is it clear how to recover?
- **Accessibility:** Works for keyboard navigation, screen readers, mobile, etc.
- **Performance:** Does it feel fast? (< 1 second response time for normal interactions)

#### Usability Milestone Outcomes
- Beta users complete the core flow without assistance
- < 5% of first-time users get stuck
- Error states are clear (not cryptic error codes)
- Mobile users (if applicable) can use it comfortably
- Accessibility audit is passed

#### Why This Matters
Poor usability kills retention even if the feature solves a real problem. A 10-second flow that should be 2 seconds won't be used regularly.

### D — Utility (the second D)
**Question:** Does it actually solve a real problem for the target users?

You can have a discoverable, usable feature that nobody cares about.

#### Key Drivers
- **Population coverage:** What % of target users actually need this? (e.g., "15% of our power users with >100 bookmarks")
- **Feature completeness:** Does it handle the common cases? (60-80% of use cases is usually okay; 100% is diminishing returns)
- **Speed-to-value:** How quickly can a user realize the benefit? (instant, within a session, over time?)
- **Dependency readiness:** Are the inputs reliable? (if it depends on another feature, is that feature stable?)

#### Utility Milestone Outcomes
- Target user can complete a meaningful task end-to-end
- Common use cases work (edge cases can be handled later)
- Data quality is sufficient for decision-making
- Performance is acceptable (doesn't feel slow)

#### Why This Order Matters
Ship utility early, not late. If your feature solves a real problem, launch early even if:
- Discoverability is basic (you can improve messaging later)
- Usability could be more polished (polish iteratively)
- But if utility is absent, improving the other Ds just delays bad news

**Common mistake:** "Let's make it perfect before launch" → Build for 6 months → Launch → Discover nobody needs it.

### D — Dependencies (the third D)
**Question:** What inputs, integrations, or preconditions must be in place?

#### Types of Dependencies

**1. Input Dependencies**
- Does your feature need fresh data from another system?
- Is that system reliable? Can you gracefully handle if it's stale?
- Example: Feature depends on user location data; location services are spotty on some phones

**2. Integration Dependencies**
- Does it call an external API?
- Is rate-limiting a risk? (If you go viral with this feature, will the API hold?)
- Is the API documented and stable?

**3. Third-Party Dependencies**
- Do you rely on platform OS features? (iOS location, Android permissions, etc.)
- Do you need approval from partner companies?

**4. Timing Dependencies**
- Does your feature only make sense after another feature ships?
- Example: "Dark mode" feature shouldn't ship before "Theme settings" infrastructure

#### Sequencing Properly

| Mistake | Right Way |
|---|---|
| Ship feature before dependency is stable | Wait for dependency to be in production for 2 weeks (catch initial bugs) |
| Ignore edge cases where dependencies fail | Build fallback/graceful degradation |
| Assume third-party won't change | Build versioning into integration; monitor for changes |

#### Dependency Milestone Outcomes
- All input systems in production for 2+ weeks without critical issues
- Third-party approvals obtained (if needed)
- Fallbacks coded for partial failure scenarios
- Monitoring in place to catch dependency failures

---

## Supporting Engineering Preparation

### Tech Specs & Decision

Before engineering starts, engineering lead should produce:

1. **Approach Decision:** Why this technology/architecture choice?
   - Tradeoffs considered
   - Scalability, maintainability, performance implications
   - Code review ready

2. **Estimation Confidence:**
   - Confidence level (high = 80-120% range; medium = 60-150% range; low = "guessing")
   - Risk factors (new tech, third-party dependency, complexity)
   - What would reduce uncertainty (spike, proof-of-concept, expert review)

3. **Staffing Plan:**
   - Who builds, who reviews, who QAs
   - Ramp time for new team members
   - Any skill gaps (need training? contractor?)

### Estimation Collaboration

As a PM:

**Before estimation meeting:**
- Provide clear, written requirements
- Answer "why" questions (why this feature, why now, why this way)
- Highlight unknowns you're aware of

**During estimation:**
- Listen for concerns (technical complexity, dependencies, ramp time)
- Don't push back on estimates (that's the team's expertise)
- Ask: "What would make you more confident?"

**After estimation:**
- Document assumptions made
- Schedule a mid-project check-in (1 week in) to validate
- Make a commitment to not mid-project scope changes without re-estimation

### Staffing Decisions

**Questions to answer:**
- Who is the tech lead making decisions?
- Who is the senior person who can unblock juniors?
- Is there dedicated QA, or is it the team?
- Who is responsible for deployment/DevOps?
- Is there capacity for documentation?

**Red flag:** "We'll figure it out as we go." → Leads to parallel work, rework, and delays.

---

## Project Kickoff Meeting Structure

The kickoff is where abstract requirements become a shared commitment.

### Timing
- **When:** After requirements are finalized, before engineering starts (ideally 1-2 days before)
- **Duration:** 60 minutes
- **Attendees:** PM, tech lead, design lead, QA lead, key engineering stakeholders, optional: stakeholder sponsor

### Pre-Kickoff Preparation (for PM)

**1 day before:**
- Send **pre-read document** (see template section below)
- Ask attendees: "Read this, come with clarification questions, not objections"
- Include: requirements summary, success metrics, timeline, known risks

**Key principle:** Kickoff is not for reading; it's for alignment.

### Five Key Kickoff Topics

#### 1. Context & Why (5 minutes)
- What problem are we solving?
- Who is the user?
- Why now?
- What does success look like?

**Facilitator note:** Make this visceral. Use a user story or quote if possible.

#### 2. Approach & Scope (15 minutes)
- What are we building (and explicitly, what are we NOT)?
- What is the tech approach?
- What are the milestones and dependencies?
- Questions: Clarifications only, not scope debates

#### 3. Success Criteria & Rollout (10 minutes)
- What metrics tell us this shipped successfully?
- Who is the target user? How many?
- What's the rollout plan? (Alpha → Beta → Partial → GA)
- Questions: What does "done" look like?

#### 4. Risks & Contingencies (15 minutes)
- What are we worried about? (engineering, design, integration, external dependency)
- What's the mitigation plan?
- What's our escalation trigger? ("If we slip 1 week, we tell stakeholders")
- Questions: What else could go wrong?

#### 5. Logistics & Cadence (5 minutes)
- Daily standup: time, format, attendees
- Weekly check-in: day/time
- Who owns escalations?
- Where do we track progress? (tracking tool, project board, etc.)
- Questions: How will we stay in sync?

### Post-Kickoff Actions (within 24 hours)

**PM responsibilities:**
- Publish kickoff summary (attendees, decisions, action items)
- Confirm timeline with all stakeholders
- Ensure requirements are in the tracking system with clear priorities

**Engineering lead responsibilities:**
- Break down requirements into tasks with estimates
- Identify any remaining technical risks
- Confirm staffing and start date

**Design lead responsibilities:**
- Confirm all mocks are approved
- Finalize design specs
- Create a handoff checklist for engineering

---

## Kickoff Pre-Read Template

Use this template to create a pre-read document:

```
# [Feature Name] Kickoff Pre-Read

## 1. Context
**Problem:** [User problem being solved]
**User:** [Target user segment, size estimate]
**Why now:** [Why are we doing this now vs later?]

## 2. Scope
**What we're building:** [Brief description]
**What we're explicitly NOT building (if needed):** [Scope boundaries]

## 3. Technical Approach
**Architecture:** [Brief tech approach]
**Key decisions:** [Why this approach, what alternatives were considered]
**Risks:** [What could go wrong technically]

## 4. Timeline & Milestones
**Start date:** [Date]
**Target launch:** [Date]
**Milestones:**
  - Milestone 1: [Scope] - [Target date]
  - Milestone 2: [Scope] - [Target date]

## 5. Success Metrics
**Launch success:** [How do we measure if it shipped well?]
**Long-term success:** [How do we know it's valuable?]
**Target adoption:** [What % of target users should adopt?]

## 6. Known Dependencies & Risks
**External dependencies:** [Anything outside our control]
**Engineering risks:** [Technical unknowns]
**Escalation triggers:** [If X happens, we escalate immediately]

## 7. Logistics
**Daily standup:** [Time/format]
**Weekly sync:** [Day/time]
**Decision-making:** [Who decides what?]
**Questions for kickoff:** [Any unresolved questions, phrased as requests for clarification]
```

---

## Cross-References

- [[development-playbook]] — Team mapping and DRI assignments before planning
- [[execution-management]] — How to manage day-to-day work once milestones are set
- [[risk-management]] — How to proactively manage dependency and timeline risks

## Related

→ [[knowledge/graph/product-craft/_moc-product-craft|Product Craft]]
