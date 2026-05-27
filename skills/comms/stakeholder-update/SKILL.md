---
name: stakeholder-update
description: |
  Generate audience-specific status updates tailored to stakeholder goals and concerns.
  Templates for Executives, Engineering, Customers, and Cross-functional Partners.
  TRIGGERS: Weekly status updates, monthly business reviews, decision announcements, risk escalations.
topic: comms
subtopic: stakeholders
output: Ready-to-send stakeholder update in appropriate format and tone
kb-source:
  - PM-Knowledge-Base/10-Frameworks-Reference/fever.md
  - skills/pm-ai-productivity/SKILL.md
---

# Stakeholder Update

> **One-liner**: Craft audience-specific status updates that lead with what each stakeholder cares about, using their decision-making framework.

---

## When to Use

- **Weekly or bi-weekly status updates** to keep stakeholders aligned
- **Monthly business reviews** (for execs or leadership)
- **Decision announcements** (roadmap changes, feature launches)
- **Risk escalations** (timeline slips, blockers)
- **Progress reports** to customers or partners
- **Multiple stakeholders** with different concerns—customize, don't one-size-fits-all

---

## Required Inputs

- **Audience type** (Executive? Engineering? Customer? Cross-functional?)
- **Current state** (What's happened since last update? Progress on key initiatives)
- **Key metrics or outcomes** (What moved? What didn't?)
- **Blockers or risks** (What needs attention?)
- **Decisions needed** (Is there an ask, or just FYI?)
- **Next milestone** (What's coming?)

---

## The Framework

### Core Principle: Lead with What They Care About

Different stakeholders make decisions differently. Tailor structure and emphasis:

| Stakeholder | Cares Most About | Lead With | Close With |
|---|---|---|---|
| **Executive** | Revenue, growth, retention, cost | Business impact & metrics | Risks & resource needs |
| **Engineering** | Technical correctness, quality, dependencies | What was built & blockers | Engineering questions & tech debt |
| **Customer** | Value delivered, reliability, roadmap | How it helps them, next features | Timeline & how to get support |
| **Cross-functional** (Design, Data, Ops) | Collaboration progress, their domain's impact | What they contributed, what we learned | Feedback & next steps |

---

## Update Templates by Audience

### Template 1: Executive Update

**Audience**: C-suite, board, senior leadership
**Cadence**: Weekly (brief) or Monthly (deep)
**Length**: 3-5 paragraphs, 250 words max
**Tone**: Crisp, data-driven, decision-focused

**Structure:**
1. **Headline** (one sentence impact): "On track for Q1 launch; registration down 8% needs investigation"
2. **Metric snapshot** (key KPIs): DAU, retention, revenue, churn
3. **Progress on top initiatives**: Which roadmap items shipped? Which are on track?
4. **Risks/blockers needing attention**: What could derail us?
5. **Decisions needed**: What do we need approval on?
6. **Next milestone**: When's next review?

**Example:**

```markdown
## Product Update — Week of Mar 24

**Status**: On track. Shipped feature X; investigating registration dip.

**Key Metrics**
- DAU: 125K (+3% vs last week)
- Retention (D7): 42% (-1% vs last week) ← Monitor
- Churn: 2.1% (stable)
- Revenue: $82K (on track for $320K/month)

**Shipped This Week**
- Feature X (launched to 10% of users; early adoption 12%)
- Backend optimization (reduced API latency 30%)

**Risks**
- Registration down 8% WoW; investigating (early signals: tracking code issue on mobile)
- Timeline: On track for Q1 launch if regression fix ships by Thu

**Decisions Needed**
- Approve extended timeline for Feature Y (2 week slip due to dependency on Eng team X)
- Budget for vendor Z ($15K/quarter starting Q2)

**Next Steps**
- Full analysis of registration drop by Wed
- Q1 review meeting Thu 2pm
```

---

### Template 2: Engineering Update

**Audience**: Engineering leads, tech leads, dev teams
**Cadence**: Weekly standup or bi-weekly summary
**Length**: 1-2 pages
**Tone**: Technical, collaborative, clear on blockers

**Structure:**
1. **Shipped this week**: What code went to production? Any bugs or issues?
2. **In progress**: What's being worked on? What's blocked?
3. **Blockers & dependencies**: What's stopping progress? What do we need?
4. **Technical debt**: Known issues affecting velocity?
5. **Questions for engineering**: What risks should we be aware of?
6. **Next week**: What's coming?

**Example:**

```markdown
## Engineering Update — Week of Mar 24

**Shipped**
- Feature X backend (endpoints live, 10% traffic)
- Latency optimization: API now 30% faster
- 5 bugs fixed; 2 regressions found and fixed

**In Progress**
- Feature X frontend (design review complete; dev 60% done)
- Feature Y database migration (spike completed; no blockers identified)
- Tech debt: Refactor authentication module (30% done)

**Blockers**
- Feature Y backend depends on Eng Team X's API (ETA: Mar 29)
- QA capacity (only 2 of 3 QA on team; one on leave)

**Technical Risks**
- Database migration: new schema untested at scale; recommend staging test before prod
- Feature X has 3 known edge cases (documented in ticket X)

**Q for Eng**
- Database migration: should we do blue-green deploy or rollback plan?
- Can we ship Feature X frontend by Mar 28 to hit Q1 launch?

**Next Week**
- Feature X beta → 50% traffic (assuming frontend ready)
- Begin Feature Z design review
```

---

### Template 3: Customer Update

**Audience**: Paying customers, enterprise accounts
**Cadence**: Monthly
**Length**: 1 page
**Tone**: Warm, helpful, feature-focused

**Structure:**
1. **What we shipped for you**: Features or improvements they asked for
2. **How it helps**: Benefit to their specific use case
3. **How to use it**: Link to docs or walkthrough
4. **What's coming**: Next features they care about
5. **Support**: How to get help

**Example:**

```markdown
## March Product Updates — Just for You

Hi [Customer Name],

We shipped three things this month that should help your team move faster:

**1. Batch Import** (You asked for this!)
Now you can import 1M+ records in minutes instead of manually uploading files.
→ How it helps: Your team saves 10+ hours/week on data entry
→ Get started: [Link to docs]

**2. Team Roles & Permissions**
Assign granular permissions (viewer, editor, admin) to control who can do what.
→ How it helps: More flexibility to onboard new team members safely
→ Try it: [Link to feature]

**3. Slack Notifications**
Get alerts in Slack when key metrics change (no more context switching).
→ How it helps: Faster response to issues
→ Enable it: [Link to settings]

**Coming Next**
- Export to CSV/Excel (requested by 20+ customers; shipping early April)
- API for custom integrations (launching Beta; apply here)

**Questions?**
Reply to this email or contact our support team: support@company.com

—[Your name]
```

---

### Template 4: Cross-functional Partner Update

**Audience**: Design, Data/Analytics, Operations, GTM
**Cadence**: Weekly or bi-weekly
**Length**: 1-2 pages
**Tone**: Collaborative, impact-focused

**Structure:**
1. **What shipped & impact**: What your team built; how it's performing
2. **What we learned**: Data insights, user feedback, blockers encountered
3. **What you need from [Partner]**: Feedback, data, designs, ops support
4. **Next milestones**: When we need your input

**Example (to Design team):**

```markdown
## Design Partnership Update — Week of Mar 24

**What We Shipped**
- Feature X (frontend shipping to 10% of users this week)
- Mobile redesign of onboarding (launching next week if no blockers)

**What We Learned**
- Feature X early feedback: 12% adoption in first 2 hours (great!)
- Usability testing revealed 3 confusion points in onboarding (see attached)
- Mobile users 40% slower to activate (design opportunity?)

**What We Need from Design**
- Clarification on Feature Y interaction model (which flow do you prefer? A, B, or C?)
- Design review on Feature Z by Mar 28 (needs to ship by Apr 1)
- Mobile optimization: can we trim the onboarding flow from 5 steps to 3?

**Timeline for Next Week**
- Feature X mobile → 50% traffic (design QA needed by Wed)
- Feature Z design review (Thu meeting at 2pm)
- Onboarding mobile testing (3 users, 1hr; can you observe?)

**Questions for Design**
- Accessibility: should we audit Feature X for a11y before GA?
- Interaction debt: any design patterns we should clean up?
```

---

## Output Conventions

### Structure
- **Lead with headline**: One sentence that summarizes status (on track / at risk / blocked)
- **Show metrics**: Numbers, not just words ("12% adoption" not "strong adoption")
- **Be specific about decisions**: "Approve X by date Y" not "need feedback"
- **End with next steps**: What happens next? When?

### Tone
- **Executives**: Concise, data-first, decision-focused
- **Engineers**: Technical depth, blockers surfaced, clear dependencies
- **Customers**: Benefit-focused, warm, actionable
- **Cross-functional**: Collaborative, what you learned, what you need

### Formatting
- **Bold key metrics** (DAU, conversion, revenue)
- **Use bullet points** for scanability
- **Separate shipped/in-progress/blocked**
- **Mark assumptions with ▲**

### Length Guidelines
- **Weekly executive**: 250 words max (3-4 short paragraphs)
- **Weekly engineering**: 1 page (5-6 sections)
- **Monthly customer**: 1 page (5-6 sections)
- **Cross-functional**: 1-2 pages depending on depth needed

---

## Common Mistakes to Avoid

1. **One-size-fits-all update**: Don't send the same email to execs, eng, and customers. Customize.
2. **No decision request**: "Update" that doesn't ask for anything is noise. Be clear on asks.
3. **Missing metrics**: Execs want numbers. Customers want benefits. Give both.
4. **Too much detail**: Execs don't want technical details. Eng doesn't want roadmap philosophy.
5. **No urgency or timeline**: "We're working on it" is vague. "Ships by Mar 28" is clear.

---

## Example Workflow

**Monday morning** (Week planning):
- Note what shipped and metrics
- Note what's in progress and blockers
- Note what decisions need making

**Friday** (Update time):
- Select appropriate template for each audience
- Customize headline and metrics for their concerns
- Add specific examples and asks
- Send with clear next steps

---

## Related Skills
- [[one-pager]] — Decision-first format for announcing big decisions
- [[adr]] — Architecture Decision Record for technical stakeholders
- [[roam-risk]] — Risk status log for escalating blockers

