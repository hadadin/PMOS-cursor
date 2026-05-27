---
tags: [frameworks, feedback, product-strategy, roadmap, user-research]
sources: [Mastering PM]
aliases: ["a feedback system of record prevents loudest-voice bias in roadmap decisions"]
---

# Feedback Management: The Feedback River and System of Record

## Overview
Feedback is everywhere—support tickets, surveys, interviews, analytics, sales calls, social media. Without a system to capture, categorize, and prioritize it, you'll make decisions based on whichever voice is loudest, not which feedback has the most impact.

**Core Purpose**: Create a single source of truth for all feedback that enables data-driven roadmap decisions.

---

## The Feedback River

### Concept: Continuous Stream
Feedback flows into your organization continuously from many sources. Like a river, it needs to be channeled intelligently or it becomes chaos.

```
                    Support Tickets
                    Interviews
                    Surveys
                    Analytics ──→ Feedback River ──→ System of Record ──→ Roadmap
                    Sales Calls
                    Social Media
                    Customer Reviews
                    Help Desk
```

### Feedback Sources (The Tributaries)

#### 1. Support Tickets
**What it is:** Issues users submit to customer support
**Why it matters:** Represents active user pain; high intent
**Bias:** Over-represents unhappy users; under-represents power users

**Example:** "Can't export to PDF" = feature request hidden in support ticket

#### 2. Interviews & Listening Sessions
**What it is:** Qualitative conversations with users
**Why it matters:** Rich context and "why" behind problems
**Bias:** Self-selecting (users willing to talk); small sample size

**Example:** "I have to manually sync data every morning" = workflow problem

#### 3. Surveys
**What it is:** Quantitative feedback at scale
**Why it matters:** Statistically representative of broader user base
**Bias:** Low response rate; leading questions shape answers

**Example:** "Would you want feature X?" → Yes/No distributed across user base

#### 4. Analytics & Behavioral Data
**What it is:** How users actually behave (not what they say)
**Why it matters:** Unbiased, real behavior
**Bias:** Says what but not why

**Example:** "70% of users skip the tutorial" = activation problem

#### 5. Sales Calls
**What it is:** Deal blockers and feature requests from prospects/customers
**Why it matters:** Direct path to revenue and customer satisfaction
**Bias:** Represents high-value customers; may not be typical users

**Example:** "We need SSO to switch from [Competitor]" = enterprise requirement

#### 6. Social Media & Online Reviews
**What it is:** Public sentiment and complaints
**Why it matters:** Representative of user perception; influences brand
**Bias:** Extreme sentiments over-represented

**Example:** "Your product is terrible because X" = public complaint

#### 7. Help Documentation & FAQs
**What it is:** Questions users have when self-serving
**Why it matters:** Shows where product is confusing
**Bias:** Only captures users trying to self-serve; misses those who give up

**Example:** "How do I set up automation?" repeated 100x/week = UX problem

### Setting Up Feedback Collection

#### 1. Support System
- **Tool:** Help desk software (Zendesk, Intercom, Slack channel)
- **Process:** All support requests logged with category, severity, user info
- **Frequency:** Real-time

#### 2. Interview Program
- **Cadence:** 1-2 interviews per week with random/targeted users
- **Method:** 30-min conversation + screen recording
- **Capture:** Notes, recording, themes extracted

#### 3. Survey Program
- **Cadence:** Monthly or quarterly pulse survey
- **Method:** 2-3 questions, target 10%+ response rate
- **Questions:** "What's your biggest challenge?" (open-ended)

#### 4. Analytics Dashboards
- **Metrics:** Adoption, engagement, churn, drop-off points
- **Cadence:** Weekly review
- **Action:** Flag anomalies for investigation

#### 5. Sales Feedback Channel
- **Process:** Sales team submits feature requests + deal impact
- **Frequency:** Weekly or as deals close
- **Template:** Problem, customer, revenue impact, timeline

#### 6. Social Media Monitoring
- **Tool:** Mention monitoring or manual Twitter/Reddit check
- **Cadence:** Daily scan
- **Action:** Flag major sentiment shifts or viral complaints

#### 7. Help Documentation Analytics
- **Tool:** Search analytics from docs
- **Cadence:** Monthly review
- **Action:** High-search terms = documentation gaps or UX problems

---

## System of Record (FSOR)

### Concept
A single repository where all feedback is logged, categorized, and prioritized. This becomes the source of truth for roadmap decisions.

### FSOR Structure

**For each piece of feedback, capture:**

1. **Source metadata**
   - Where it came from (support ticket, interview, etc.)
   - Who submitted it (user ID, company, segment)
   - When it came in (date)

2. **Content**
   - Original feedback verbatim (or summary)
   - Problem statement (not the solution)
   - User context (what were they doing when they ran into this?)

3. **Categorization**
   - **Type:** Feature request, bug, UX issue, missing documentation, strategic input
   - **Feature area:** Which product area does it relate to?
   - **Segment:** Which user type (new user, power user, enterprise, etc.)
   - **Severity:** Critical, high, medium, low

4. **Analysis**
   - **Frequency:** How many times have we heard this? (1x, 2-5x, 5-10x, 10+x)
   - **Impact:** How many users affected? Revenue impact?
   - **Alignment:** Does this fit our roadmap/vision? (Yes/No)

5. **Status**
   - **Open, In Progress, Complete, Rejected**
   - **Roadmap status:** If planned, when?
   - **Notes:** Discussion, prioritization reasoning

### FSOR Implementation

#### Option 1: Spreadsheet (Simple)
```
Date | Source | User | Feedback | Type | Feature Area | Frequency | Impact | Segment | Status | Notes
2024-01-15 | Support | john@company.com | Can't export to PDF | Feature | Export | 15x | High | Enterprise | Open | High demand from enterprise customers
2024-01-16 | Interview | Jane | "I spend 30 min/day syncing data manually" | Feature | Automation | 1x | Medium | SMB | Open | Workflow inefficiency; high pain point
```

#### Option 2: Notion Database (Flexible)
- Create Notion database with fields for each metadata point
- Enable filtering/sorting by type, feature area, frequency, impact
- Build views for "Hot topics," "Enterprise blockers," "Strategic initiatives"

#### Option 3: Dedicated Tool (Scalable)
- **Tools:** Dovetail, Productboard, Taska
- **Benefits:** Automate categorization, cross-source analytics, weighted prioritization
- **Cost:** $XXX-$XXXX/month

### Categorization Definitions

**Feedback Types:**

| Type | Definition | Example |
|------|-----------|---------|
| **Feature Request** | Users want a new capability | "Add SSO login" |
| **Bug** | Something is broken | "Export button crashes the app" |
| **UX Issue** | Feature works but is confusing | "I couldn't find the import button" |
| **Documentation** | Information is missing or unclear | "How do I set up automation?" |
| **Strategic Input** | Feedback about direction/vision | "You should focus on mobile" |

**Feature Areas:**
Match to your product structure (e.g., Onboarding, Automation, Reporting, API, etc.)

**Segments:**
- New users (first 7 days)
- Active users (engaged, using weekly+)
- Power users (top 10% by usage)
- Enterprise customers
- SMB customers
- Churned users
- etc.

### Frequency Tracking

**How to count:**

1. **Support tickets:** 1 ticket = 1 vote
2. **Interviews:** 1 mention in interview = 1 vote
3. **Survey:** Each person who selects "issue X" = 1 vote
4. **Analytics:** "Feature is only used by 5% of users" = implicit feedback about adoption gap
5. **Sales:** "Deal blocked on SSO" = 1 vote + revenue weight

**Frequency example:**
```
SSO Feature:
- Support tickets: 8
- Sales blocked deals: 3 (worth $500K revenue)
- Interviews: 4 out of 10 mentioned
- Survey: 65 out of 500 respondents want it
- Total: 80 votes + $500K deal impact
```

---

## Using Feedback to Inform Roadmap

### 1. Identify Hot Topics
Feedback that appears across multiple sources is high-confidence signal.

**Example:**
```
Export to PDF appears in:
- 12 support tickets
- 3 sales calls
- 5 interview mentions
- Survey: 45% of enterprise users want it

→ High confidence: This is a real need
```

### 2. Identify Deal Blockers
Feature requests with direct revenue impact.

**Example:**
```
SSO Login:
- 3 deals blocked: $500K potential revenue
- 5 support tickets
- 4 interview mentions

→ Priority: High (revenue impact)
```

### 3. Identify Segment-Specific Issues
Feature that matters to one segment but not others.

**Example:**
```
Feature: "Batch import data"
- Enterprise users: 30 votes
- SMB users: 2 votes
- Free users: 0 votes

→ Decision: Build for enterprise; defer for other segments
```

### 4. Identify Activation Problems
Feedback pointing to onboarding/early experience issues.

**Example:**
```
"Can't figure out how to get started" appears in:
- 8 support tickets
- 6 out of 10 interview mentions
- Analytics: 40% drop-off at step 2 of onboarding

→ Priority: High (affects top-of-funnel)
```

### 5. Track Trends Over Time
Feedback changing over time indicates shifting needs.

**Example:**
```
"Add team collaboration" feedback:
- Q1: 5 votes
- Q2: 12 votes
- Q3: 28 votes
- Q4: 52 votes

→ Trend: Growing need; probably should prioritize
```

---

## Common Pitfalls & Biases

> [!warning] Feedback Pitfalls
> - **Cherry-picking:** Only listening to feedback that supports your direction
> - **Recency bias:** Over-weighting recent feedback
> - **Loudest-voice bias:** Prioritizing vocal customers over majority
> - **Support bias:** Only listening to support tickets (over-represents unhappy users)
> - **Power-user bias:** Listening only to power users; ignoring new user needs
> - **Feature-request fallacy:** Building what users ask for, not solving problems they have
> - **Frequency error:** Treating one loud customer as 10 customers
> - **Self-selection bias:** Ignoring users who don't reach out (silent majority)

### Preventing Bias

**1. Diversify sources**
- Don't rely on just support tickets or sales
- Include interviews, surveys, and behavioral data
- Listen to power users AND churned users

**2. Weight by impact**
- $500K deal blocker > feature request from free user
- "Affects 10K users" > "affects 1 user"
- Direct revenue impact > hypothetical value

**3. Triangulate signals**
- Feature request only counts if it appears in 2+ sources
- Isolated feedback from 1 person = low signal

**4. Quantify where possible**
- "Many users want X" → How many? 5? 50? 500?
- "This is blocking growth" → Which metric? By how much?

**5. Separate problems from solutions**
- Problem: "Spend too long on manual data entry"
- Solution they suggest: "Auto-complete data fields"
- You might solve problem differently: "API integration"
- Don't build the solution; solve the problem

---

## Feedback Management Workflow

### Weekly Process

**Monday:**
- Review support tickets from previous week
- Extract top 5 new issues/requests
- Log into FSOR with categorization

**Tuesday-Wednesday:**
- Conduct 1-2 user interviews
- Capture themes and extract feedback items
- Log into FSOR

**Thursday:**
- Review analytics and behavioral patterns
- Note any anomalies or changes from baseline
- Log strategic observations into FSOR

**Friday:**
- Review this week's feedback summary
- Identify new hot topics or trends
- Share insights with team

### Monthly Review

**Monthly Feedback Sync (1 hour):**
- Review all feedback from the month
- Identify top 10 issues by frequency × impact
- Discuss trends: growing/shrinking needs?
- Influence roadmap: should priorities change based on feedback?
- Share findings with stakeholders

### Quarterly Roadmap Planning

**Use feedback FSOR to:**
- Validate planned initiatives (are they addressing real feedback?)
- Identify gaps (are we ignoring important feedback?)
- Prioritize Q's initiatives using feedback data
- Communicate reasoning to stakeholders ("We're building X because Y users/deals are blocked")

---

## FSOR Template

### Feedback Entry

```
# Feedback: [Summary/Title]

## Metadata
**Date Received:** YYYY-MM-DD
**Source:** Support / Interview / Survey / Sales / Analytics / Social
**User:** [Name, Company, Segment]
**Frequency:** This is the [1st / 2nd / 5th / 10th] time we're hearing this

## Content
**Original Feedback:** [Verbatim or direct quote]
**Problem Statement:** [What underlying problem is this revealing?]
**User Context:** [What were they trying to do when they hit this?]

## Analysis
**Type:** Feature Request / Bug / UX Issue / Documentation / Strategic
**Feature Area:** [Which area of product?]
**Segment:** [New User / Power User / Enterprise / SMB / etc.]
**Impact:** Low / Medium / High
**Estimated Users Affected:** X
**Revenue Impact:** $X

## Roadmap Alignment
**Fits Current Roadmap?** Yes / No / Partially
**Why/Why Not:** [Reasoning]
**Status:** Open / Planned (Quarter X) / In Progress / Complete / Rejected
**Rejection Reason (if applicable):** [Why not building this?]

## Discussion
[Notes on discussions with team, customer context, etc.]
```

### FSOR Summary Report (Monthly)

```
# Feedback Summary: [Month]

## Hot Topics (Frequency × Impact)
1. [Issue 1] - XX votes, $X impact, [Status]
2. [Issue 2] - XX votes, [Status]
3. [Issue 3] - XX votes, [Status]

## Deal Blockers
[List features blocking deals with revenue impact]

## Segment-Specific Issues
[Issues affecting specific segments]

## Activation Problems
[Issues affecting onboarding/early experience]

## Trends (Feedback Growing/Shrinking)
[Topics increasing/decreasing in frequency]

## Recommendations for Roadmap
[Based on feedback data, what should we prioritize?]
```

---

## Cross-References
[[4d-roadmaps]] — How to use feedback to build your roadmap
[[okr-loops]] — Connecting feedback to OKR setting
[[fever]] — Validating feedback with user research during feature discovery

## Related
→ [[knowledge/graph/product-craft/_moc-product-craft|Product Craft]]

