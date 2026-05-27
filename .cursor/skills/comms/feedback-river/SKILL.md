---
name: feedback-river
description: |
  Feedback River + FSOR (Feedback System of Record) framework. Capture feedback from all sources,
  categorize, prioritize, and route to roadmap decisions without loudest-voice bias.
  TRIGGERS: When setting up feedback processes, monthly feedback reviews, roadmap planning, combating loudest-voice bias.
topic: comms
subtopic: feedback
output: FSOR database schema + intake process + monthly summary report
kb-source:
  - PM-Knowledge-Base/10-Frameworks-Reference/feedback-management.md
---

# Feedback River & FSOR: System of Record for Feedback

> **One-liner**: Capture feedback from all sources into a system of record that prevents loudest-voice bias in roadmap decisions.

---

## When to Use

- **Setting up feedback infrastructure**: Creating a new feedback system (Notion database, spreadsheet, Dovetail)
- **Monthly feedback reviews**: Aggregating the month's feedback to inform roadmap
- **Roadmap planning**: Using feedback data (not just vocal customers) to prioritize
- **Identifying hot topics**: What feedback appears across multiple sources?
- **Deal blockers**: Which features are blocking customer deals?
- **Activation problems**: Where are new users dropping off?

---

## Required Inputs

- **Feedback sources available** (support tickets, interviews, surveys, analytics, sales calls, social, help docs)
- **Feedback intake process** (how does feedback get captured?)
- **Categorization system** (how do we organize feedback?)
- **Stakeholders who consume feedback** (who makes roadmap decisions?)
- **Cadence** (weekly capture, monthly review, quarterly roadmap planning)

---

## The Framework

### The Feedback River: Seven Tributaries

Feedback flows in from many sources. Without channeling intelligently, it becomes chaos or loudest-voice bias.

```
                Support Tickets
                Interviews
                Surveys
                Analytics ──→ Feedback River ──→ System of Record ──→ Roadmap
                Sales Calls
                Social Media
                Help Documentation
```

#### Source 1: Support Tickets
**What it is**: Issues users submit to customer support
**Why it matters**: Represents active user pain; high intent to solve problem
**Bias**: Over-represents unhappy users; underrepresents power users

**How to capture:**
- Tag all support tickets with feature area and request type (bug / feature / UX)
- Weekly: Pull top 5 new feature requests from support queue
- Count: "Export to PDF" appears in 12 support tickets = 12 votes

#### Source 2: User Interviews & Listening Sessions
**What it is**: Qualitative conversations with users
**Why it matters**: Rich context and "why" behind problems
**Bias**: Self-selecting (users willing to talk); small sample size

**How to capture:**
- Monthly: Conduct 1-2 interviews with target user segments
- Document themes: "I spend 30 min/day syncing data manually" = workflow problem
- Count: If 4 out of 10 interviews mention this = 4 votes

#### Source 3: Surveys
**What it is**: Quantitative feedback at scale
**Why it matters**: Statistically representative of broader user base
**Bias**: Low response rate; leading questions shape answers

**How to capture:**
- Quarterly: Pulse survey to user base
- Q: "What's your biggest challenge?" (open-ended, not leading)
- Count: 65 out of 500 respondents want feature X = 65 votes

#### Source 4: Analytics & Behavioral Data
**What it is**: How users actually behave (not what they say)
**Why it matters**: Unbiased, real behavior
**Bias**: Says "what" but not "why"

**How to capture:**
- Weekly: Review dashboards for anomalies
- "70% of users skip the tutorial" = activation problem
- "Feature X only used by 5% of users" = adoption gap
- Count: Implicit feedback; need investigation

#### Source 5: Sales Calls
**What it is**: Deal blockers and feature requests from prospects/customers
**Why it matters**: Direct path to revenue and customer satisfaction
**Bias**: Represents high-value customers; may not be typical

**How to capture:**
- Weekly: Sales team submits feature requests + deal impact
- "Customer Y needs SSO to switch from Competitor" = enterprise requirement
- Count: "SSO blocks 3 deals worth $500K" = high-weight feedback

#### Source 6: Social Media & Online Reviews
**What it is**: Public sentiment and complaints
**Why it matters**: Representative of user perception; influences brand
**Bias**: Extreme sentiments over-represented

**How to capture:**
- Daily scan (or automated monitoring): Twitter, ProductHunt, Reddit, G2 reviews
- Flag: Major complaints, sentiment shifts, viral praise/criticism
- Count: Each major mention = 1 vote (not weighted by audience size)

#### Source 7: Help Documentation & FAQ Searches
**What it is**: Questions users have when self-serving
**Why it matters**: Shows where product is confusing
**Bias**: Only captures users trying to self-serve

**How to capture:**
- Monthly: Review help doc search analytics
- "How do I set up automation?" searched 100 times/week = UX problem
- Count: High-search terms indicate documentation gaps or product confusion

---

### The FSOR (Feedback System of Record)

Central repository where all feedback is logged, categorized, and prioritized.

**Why FSOR matters:**
- Single source of truth (not scattered across Slack, emails, Jira)
- Prevents loudest-voice bias (all feedback weighted equally, then analyzed)
- Enables data-driven roadmap (not just "this customer is vocal")
- Tribal knowledge captured (not dependent on one person)

#### FSOR Database Schema

**For each piece of feedback, capture:**

| Field | Type | Purpose | Example |
|---|---|---|---|
| **Date** | Date | When received | 2026-03-24 |
| **Source** | Select: Support / Interview / Survey / Sales / Analytics / Social / Docs | Where it came from | Support |
| **User/Company** | Text | Who submitted it | john@acme.com, Acme Corp |
| **Segment** | Select: New / Active / Power / Enterprise / SMB / Churned | User type | Enterprise |
| **Feedback** | Text | What they said (verbatim) | "Can't export to PDF" |
| **Problem** | Text | Underlying problem (not the solution) | "Users need to share reports; PDF export is one way" |
| **Feature Area** | Select: [Your product areas] | Which part of product? | Export |
| **Type** | Select: Feature Request / Bug / UX Issue / Documentation / Strategic | Category | Feature Request |
| **Frequency** | Number | How many times have we heard this? | 15 |
| **Impact** | Select: High / Medium / Low | How many users affected? Revenue impact? | High (15 enterprise customers want it) |
| **Alignment** | Select: Yes / Partially / No | Fits current roadmap? | Yes (aligns with reporting initiative) |
| **Status** | Select: Open / Planned / In Progress / Shipped / Rejected | What stage? | Planned Q2 |
| **Notes** | Text | Discussion, context | "Multiple enterprise deals blocked" |

#### FSOR Implementation Options

**Option 1: Spreadsheet (Simple)**
- Minimal overhead
- Limited filtering/sorting capabilities
- Works for <100 feedback items/quarter

```
Date | Source | User | Feedback | Type | Feature Area | Frequency | Impact | Status | Notes
2026-03-24 | Support | john@acme.com | Can't export to PDF | Feature | Export | 15 | High | Planned Q2 | Enterprise blocker
```

**Option 2: Notion Database (Flexible)**
- Custom views (hot topics, enterprise blockers, by segment)
- Filtering and sorting
- Team collaboration
- Good for 100-500 items/quarter

**Option 3: Dedicated Tool (Scalable)**
- **Tools**: Dovetail, Productboard, Taska
- Automatic categorization, cross-source analytics
- Weighted prioritization
- Reports and dashboards
- $XXX-$XXXX/month but scales with volume

---

### FSOR Workflow

#### Weekly Capture
**Monday morning (30 min):**
- Pull support tickets from last week
- Extract top 5 feature requests
- Log into FSOR with categorization

**Tuesday-Wednesday (1 hour):**
- Conduct 1 user interview (or listen to recording)
- Extract feedback items
- Log into FSOR

**Thursday (30 min):**
- Review analytics dashboard
- Note anomalies or new trends
- Log observations into FSOR

**Friday (15 min):**
- Glance at FSOR this week
- Flag any new hot topics
- Mention in weekly sync with team

#### Monthly Review (1-2 hours)
**Goals**: Identify hot topics, deal blockers, segment-specific issues, trends

**Process:**
1. Filter FSOR by this month
2. Sort by frequency × impact
3. Identify top 10 issues
4. Discuss: Growing/shrinking needs? Alignment to roadmap?
5. Share findings with leadership
6. Use insights to influence roadmap

**Output**: Monthly Feedback Summary Report (see below)

---

### Monthly Feedback Summary Report

```markdown
# Feedback Summary — [Month]

**Reporting period**: [Dates]
**Total feedback items**: [Number]
**Sources**: [Which sources? Volume from each?]
**Contributors**: [Who provided input?]

---

## Hot Topics (Ranked by Frequency × Impact)

### 1. Export to PDF
- **Votes**: 15 (12 support tickets + 3 sales)
- **Segment**: 100% Enterprise
- **Impact**: High ($500K+ revenue blocked)
- **Status**: Planned Q2
- **Insight**: All enterprise customers want this; SMB doesn't care

### 2. Team collaboration features
- **Votes**: 28 (8 support + 5 interviews + 15 survey responses)
- **Segment**: 70% Enterprise, 30% SMB
- **Impact**: Medium (nice-to-have, not deal blocker)
- **Status**: On roadmap Q3
- **Insight**: Growing request (20 votes in Q1 → 28 in Q2)

### 3. API integration
- **Votes**: 12 (4 sales + 3 interviews + 5 support)
- **Segment**: 100% Enterprise + Advanced SMB
- **Impact**: Medium (2 deals blocked waiting for API)
- **Status**: On roadmap Q2
- **Insight**: Enterprise users want to automate workflows

---

## Deal Blockers
[List features blocking customer deals with revenue impact]

**Export to PDF**: 3 deals, $500K revenue at risk
**Team roles/permissions**: 1 deal, $200K revenue at risk

---

## Segment-Specific Issues

### Enterprise customers (10 accounts)
- Top request: Export to PDF (10/10 want it)
- Top request: API (9/10 want it)
- Top request: Team permissions (8/10 want it)

### SMB customers (50 accounts)
- Top request: In-app tutorial (25/50 want it)
- Top request: Bulk import (15/50 want it)
- Top request: Team collaboration (15/50 want it)

### New users (first 7 days)
- Top blocker: Onboarding clarity (mentioned 8/10 new user interviews)
- Top blocker: First success is hard (6/10 abandon before first success)

---

## Activation Problems
[Issues affecting onboarding/early experience]

**"Can't figure out how to get started"**
- 8 support tickets
- 6 out of 10 new user interviews
- Analytics: 40% drop-off at onboarding step 2
- Status: Design review for improved tutorial; launches next week

---

## Trends (Growing/Shrinking)

### Growing
- "Team collaboration" (5 votes Q1 → 28 votes Q2) — **growing trend**
- "Bulk import" (2 votes Q1 → 15 votes Q2) — **growing**

### Shrinking
- "Need offline mode" (20 votes Q1 → 0 votes Q2) — **no longer mentioned**
- "Add dark mode" (12 votes Q1 → 3 votes Q2) — **decreasing**

---

## Recommendations for Roadmap

Based on feedback data, we recommend:

### Immediate (Next 30 days)
- [ ] Ship improved onboarding tutorial (blocks 6 new users)
- [ ] Activate planned Q2 initiatives (deal blockers)

### Q2 Focus
- [ ] Export to PDF (15 votes, $500K impact)
- [ ] API integration (12 votes, 2 deals blocked)
- [ ] Bulk import (15 votes, growing trend)

### Q3 Focus
- [ ] Team collaboration (28 votes, growing trend)
- [ ] Advanced team permissions (8 votes from enterprise)

### De-prioritize
- [ ] Dark mode (declining interest, 3 votes)
- [ ] Offline mode (0 current demand)

---

## Methodology Notes
- Feedback frequency = # of unique mentions across all sources
- Enterprise deals weighted 10x impact
- New user feedback weighted for activation impact
- Trending = feedback growth QoQ

---

## Follow-ups
- Why is "team collaboration" growing? (Market signal or product gap?)
- Which features would most improve DAU/retention? (Run analysis)
- Are we ignoring any segments? (Compare feedback sources)
```

---

## Common Pitfalls & How to Avoid Them

### Pitfall 1: Cherry-Picking
**Problem**: Only listening to feedback that supports your direction

**Prevention**: Use FSOR. All feedback captured equally. Use frequency × impact, not gut feel.

### Pitfall 2: Loudest-Voice Bias
**Problem**: One vocal customer dominates roadmap

**Prevention**: Weight by impact (deal size, user count, frequency). Vocal != important.

### Pitfall 3: Support Bias
**Problem**: Only listening to support tickets (biased toward unhappy users)

**Prevention**: Include interviews, surveys, analytics, sales. Mix sources.

### Pitfall 4: Power-User Bias
**Problem**: Listening only to power users; ignoring new user needs

**Prevention**: Segment feedback by user type. Capture new user problems separately.

### Pitfall 5: Feature-Request Fallacy
**Problem**: Building what users ask for, not solving problems

**Prevention**: Capture "problem statement" not just "solution they suggest"
- Problem: "I spend 30 min/day syncing data"
- Solution they suggest: "Auto-sync every hour"
- Better solution: "API integration" (solves their problem differently)

---

## Output Conventions

- **Frequency**: Actual count ("12 mentions") not relative ("many")
- **Impact**: Business metrics ("3 deals blocked", "8% of enterprise customers") not vague
- **Source mix**: Include multiple sources to validate signal
- **Monthly cadence**: Regular rhythm prevents feedback rot
- **Decisions documented**: Why did we prioritize X over Y?

---

## FSOR Template

```markdown
# Feedback Entry

**Date Received**: YYYY-MM-DD
**Source**: [Support / Interview / Survey / Sales / Analytics / Social]
**User**: [Name, Company, Segment]

## Content
**Verbatim feedback**: "[Exact quote]"
**Problem statement**: [What underlying problem is this revealing?]
**User context**: [What were they trying to do when they hit this?]

## Analysis
**Type**: [Feature / Bug / UX / Documentation / Strategic]
**Feature area**: [Which product area?]
**Frequency**: This is the [#] time we're hearing this
**Impact**: [Low / Medium / High]
**Estimated users affected**: [Number]
**Revenue impact**: [$X or deal value]

## Roadmap Status
**Fits current roadmap?**: [Yes / No / Partially]
**Why/Why not?**: [Reasoning]
**Status**: [Open / Planned (Quarter X) / In Progress / Shipped / Rejected]

## Discussion
[Notes, context, related feedback]
```

---

## Related Skills
- [[stakeholder-update]] — Communicate feedback findings to leadership
- [[one-pager]] — Propose roadmap changes based on feedback data
- [[fever]] — Use feedback to validate features before building

