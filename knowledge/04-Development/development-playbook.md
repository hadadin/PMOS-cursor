---
tags: [development, team-management, stakeholders, DRI]
sources: [PM Foundations - Feature Development]
created: 2026-03-28
aliases: ["the development playbook organizes team structures and manages dependencies"]
---

# Development Playbook

A comprehensive framework for organizing team structures, identifying key responsibilities, and managing dependencies during feature development.

## Team Mapping: The Foundation

Before execution begins, establish clarity on who owns what. Poor team mapping leads to duplicated effort, missed tasks, and accountability gaps.

### Three Key Activities to Map

#### 1. Preparation
- Requirements refinement and specification writing
- Design and technical design documentation
- Estimation and task breakdown
- Stakeholder alignment on approach

**Why it matters:** Gaps here cascade into execution delays and mid-project pivots.

#### 2. Execution
- Daily development work
- Code reviews and quality checks
- Integration and testing
- Deployment and rollout activities

**Why it matters:** Clear execution ownership prevents bottlenecks and conflicting decisions.

#### 3. Risk Management
- Identifying emerging risks and dependencies
- Escalating blockers proactively
- Managing trade-off discussions
- Adjusting plans when assumptions change

**Why it matters:** Reactive risk management costs days or weeks; proactive identification buys time.

### Assigning DRIs (Directly Responsible Individuals)

For each activity and key decision, assign a single DRI. A DRI does not mean they do all the work—it means they own the outcome.

**DRI Responsibilities:**
- Ensure the activity gets done (delegate as needed)
- Escalate blockers within 24 hours
- Communicate status and blockers regularly
- Own the quality of the output

**Anti-pattern:** "This will be handled by the team" → usually means no one owns it.

## Stakeholder Map Creation for Transparency

Create a simple matrix showing:
- **Who:** Each stakeholder/function
- **Interest:** Why they care (shipping speed, quality, user satisfaction, cost, etc.)
- **Involvement:** What decisions need their input, what updates they need to receive
- **Cadence:** Weekly sync, milestone reviews, decision gates only, etc.

### Example Structure

| Stakeholder | Interest | Involvement | Cadence |
|---|---|---|---|
| Engineering Lead | Delivery date, quality | Tech design review, risk escalation | Daily standup, weekly planning |
| Design Lead | User experience, usability | Mockup feedback, launch readiness | Bi-weekly design review |
| Marketing Lead | Launch timing, messaging clarity | Feature description, go-to-market decision | Weekly standup, milestone check-in |
| Sales Lead | Customer needs alignment, enablement timing | Requirements input, launch readiness | Bi-weekly, final launch review |
| Customer Success | Support scalability, customer impact | Edge case understanding, FAQ prep | Pre-launch review |

### Why This Matters

A stakeholder map prevents:
- Surprise objections at launch
- Unclear decision-making
- Duplicated communication efforts
- Team feeling caught off-guard

## Gap Handling: Skill Overlap & Escalation

### Skill Overlap Assessment

During preparation, assess:
1. **Does the team have all required skills?** (engineering, design, QA, data, ops, etc.)
2. **Is anyone overloaded?** (single points of failure)
3. **Are there knowledge silos?** (if one person leaves, can the work continue?)

**Action if gap found:**
- Early: backfill with hiring or ramp new team members
- Mid-project: reduce scope or extend timeline
- Last resort: bring in contractor or consultant

### Escalation Criteria

Escalate immediately if:
- **Timeline risk:** Task dependency delays the critical path by >3 days
- **Scope risk:** Must-have feature is at risk of not shipping
- **Quality risk:** Known technical debt or untested areas could cause incidents
- **Alignment risk:** Stakeholder consensus breaking down
- **Dependency risk:** External team/vendor unable to deliver

**Escalation path:** Team lead → function lead → product leadership (not skip-level without trying team lead first)

## Reforge Benchmark: Typical DRI Assignments

Based on common feature development projects:

| Activity | Typical DRI | Supporting Roles |
|---|---|---|
| **Requirements & Specs** | PM | Design, Engineering Lead, Stakeholders |
| **Technical Design** | Engineering Lead | PM, other engineers for review |
| **Design & UX** | Design Lead | PM for requirements clarity, QA for edge cases |
| **Execution (Engineering)** | Tech Lead / Senior Engineer | Team members, QA, DevOps for deployment |
| **Risk Management & Escalation** | PM | Engineering Lead, Design Lead (collaborative) |
| **Quality & Launch Readiness** | QA Lead | Engineering, Product, Operations |
| **Stakeholder Communication** | PM | Function leads for their domains |
| **Post-Launch Analysis** | PM | Data/Analytics, Design (qualitative feedback) |

### Key Principle

The PM owns the outcome (ship on time, hit quality, achieve goals) but not all the work. The PM is orchestrating, not doing. If a PM is writing code or doing detailed design work, something is wrong with the team structure.

## Team Health Indicators

Monitor these signals of team clarity:

- **Green:** DRIs are known, decisions are made without ambiguity, blockers surface early
- **Yellow:** Some "we'll figure it out" conversations, occasional unclear ownership, blockers surface late
- **Red:** Constant confusion on who owns what, decisions stall, duplicate work, constant rework

If consistently yellow or red, reset the team map before proceeding.

---

## Cross-References

- [[milestone-planning]] — How to structure milestones once team roles are clear
- [[execution-management]] — How to execute once the team is set
- [[risk-management]] — How to manage risks collaboratively across DRIs

## Related

→ [[knowledge/graph/product-craft/_moc-product-craft|Product Craft]]
→ [[papaya/teams/helix/_moc-helix|Team Helix]]
