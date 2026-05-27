---
name: discovery-thematic-analysis
description: |
  Systematic 6-step thematic analysis process for extracting themes from large qualitative datasets (surveys, support tickets, feedback). Scales beyond interview synthesis for larger research efforts.

  TRIGGERS: Use when analyzing 50+ survey responses, mining support ticket data, synthesizing feedback from multiple channels, or conducting large-scale qualitative research.
topic: discovery
subtopic: research
output: Thematic codebook, theme hierarchy, prevalence counts, implications document
kb-source: PM-Knowledge-Base/02-Discovery-Validation/interview-synthesis.md
---

# Thematic Analysis (6-Step Framework)

> **One-liner**: Systematically code and analyze large qualitative datasets (surveys, feedback, support tickets) across 6 phases to extract patterns, themes, and actionable insights.

---

## When to Use

- Analyzing 50+ survey responses with open-ended questions
- Mining support tickets or customer feedback at scale
- Synthesizing feedback from multiple channels (email, chat, reviews)
- Large research studies with many participants
- Need systematic approach to avoid bias in theme extraction
- Building evidence for feature prioritization across customer base

---

## Required Inputs

- **Qualitative data source**: Survey responses, support tickets, feedback transcripts, review data
- **Volume**: Number of data points (50+)
- **Research question**: What are you trying to understand? (E.g., "Why do users churn?")
- **Data collection period**: When was this data gathered?
- **Any contextual metadata**: User segment, product stage, geography (if relevant)
- **Prior hypotheses**: What did you initially think you'd find?

---

## The 6-Step Framework

### Step 1: Familiarization (Data Immersion)

**Purpose**: Get to know your data through active engagement.

**Process**:
1. Read all responses/tickets at least twice
2. Take notes on initial impressions
3. Jot down recurring words or phrases
4. Notice your emotional reactions to certain responses
5. Flag extreme cases (very positive, very negative, very unusual)

**Deliverable**:
- List of initial observations and key impressions
- Count of extreme cases
- List of words/phrases that appear frequently

**Time allocation**: 10–15% of total analysis time

**Example**:
```
Initial observations from 60 support tickets:
- "Frustrated" or "frustrated" appears in 23 tickets (38%)
- Users mention "export" in 18 tickets
- Time-related complaints (slow, takes time, manual) in 31 tickets (52%)
- New users (week 1–2) have different complaints than active users
- Extreme cases: 3 very positive ("saved us hours"), 5 angry (churn indicators)
```

---

### Step 2: Initial Coding (Line-by-Line)

**Purpose**: Tag each meaningful passage with a descriptive code.

**Process**:
1. Take each response/ticket
2. Go line-by-line
3. Assign codes to meaningful passages (not every line)
4. A single passage can have multiple codes
5. Create codes as you go (emergent coding)

**Codes are short labels**:
- Use natural language (not jargon)
- Be specific ("export takes too long" not "workflow issue")
- Invent new codes as you discover new meanings

**Example codes**:
```
Data export takes too long
Users don't know about feature
Lacks real-time updates
Hard to collaborate across teams
Can't customize for our use case
Integration with Slack broken
Onboarding assumes too much knowledge
Data accuracy concerns
Pricing not transparent
Support takes 48+ hours
```

**What to code**:
- Problems users mention
- Workarounds they use
- Emotional language ("love," "frustrated," "confusing")
- Comparisons to competitors
- Requests or suggestions
- Context about their use case

**What NOT to code**:
- General statements ("Nice product")
- Redundant passages (already coded this problem)
- Greeting/closing language

**Output**: A list of 20–60 initial codes with example passages

**Time allocation**: 30–40% of total analysis time

---

### Step 3: Organizing into Themes

**Purpose**: Group related codes into broader themes.

**Process**:
1. Review all codes you've created
2. Look for codes that are related or similar
3. Group them under broader theme headers
4. Create a hierarchy: Parent theme → Sub-themes → Codes

**Example theme hierarchy**:
```
THEME A: Data & Reporting
├─ Data export takes too long
├─ Export functionality is limited
├─ Lacks real-time visibility
├─ Data accuracy concerns
├─ Can't customize reports
└─ Reporting requires manual work

THEME B: Collaboration & Teamwork
├─ Hard to collaborate across teams
├─ Notifications don't work well
├─ Lacks team visibility
├─ Comments/feedback mechanism weak
└─ Share functionality limited

THEME C: Usability & Onboarding
├─ Onboarding assumes too much knowledge
├─ Complex setup process
├─ Feature discovery is hard
├─ Help documentation lacking
└─ Steep learning curve
```

**Decision points**:
- How specific should parent themes be? (Usually 4–8 parent themes)
- Should a code go in multiple themes? (Generally no—choose best fit)
- When to collapse codes? (When they're saying the same thing)

**Output**: Theme hierarchy with 4–8 parent themes and 3–6 sub-themes each

**Time allocation**: 15–20% of total analysis time

---

### Step 4: Defining & Naming Themes

**Purpose**: Create clear definitions so everyone understands what each theme means.

**For each parent theme, document**:
- **Name**: Clear, descriptive label
- **Definition**: What does this theme include and exclude?
- **Codes included**: Sub-themes and codes under this theme
- **Example quotes**: 2–3 representative passages
- **How it matters**: Why is this theme important to the business?

**Example theme definition**:
```
THEME: Data & Reporting Burden
Definition: All feedback related to difficulty in getting, analyzing, or sharing data. Includes complaints about export speed, data accuracy, inability to customize reports, and the effort required to pull together insights. Excludes: requests for new analysis types (that's "Feature Requests" theme).

Codes included:
- Data export takes too long
- Export functionality is limited
- Data accuracy concerns
- Requires manual consolidation
- Real-time visibility lacking

Example quotes:
"Spend 2 hours every Monday consolidating reports from three systems"
"Export is great but takes forever for large datasets"
"The numbers never match. We're second-guessing our decisions"

Why it matters:
Users report spending 5+ hours/week on data work. Reducing this burden could improve engagement and reduce churn in mid-market segment.
```

**Output**: Definitions for each parent theme (1-page per theme)

**Time allocation**: 10–15% of total analysis time

---

### Step 5: Counting Prevalence

**Purpose**: Understand how common each theme is across your data.

**Process**:
1. Go through all responses again
2. For each response, mark which themes appear
3. Count frequency of each theme
4. Calculate percentages
5. Note any segment patterns (Different segments have different themes?)

**Example prevalence table**:
```
| Theme | # Responses | % | Segment Pattern |
|-------|-------------|---|-----------------|
| Data & Reporting | 31 | 52% | Primarily mid-market ops teams |
| Collaboration | 18 | 30% | Enterprise + mid-market |
| Usability | 24 | 40% | New users (week 1–2) |
| Pricing | 12 | 20% | Startups and small teams |
| Integration gaps | 15 | 25% | Technical users |
| Feature requests | 28 | 47% | Active users, all segments |
```

**Interpretation**:
- **50%+ prevalence**: Widespread issue, many users affected
- **30–50% prevalence**: Significant issue, but not universal
- **10–30% prevalence**: Notable but not dominant
- **<10% prevalence**: Edge cases, important for segments but not mainstream

**Output**: Prevalence table with percentages and segment patterns

**Time allocation**: 10–15% of total analysis time

---

### Step 6: Interpreting & Implications

**Purpose**: Translate themes into business insights and decisions.

**Process**:
1. For each high-prevalence theme, ask:
   - **What does this mean?** (What's the underlying issue?)
   - **Why does it matter?** (What's the business impact?)
   - **Who is affected?** (Segment analysis)
   - **What should we do?** (Implications for product)

2. Create 2–3 recommendation tiers:
   - **Must address** (High prevalence + High impact)
   - **Should address** (Medium prevalence + Medium impact)
   - **Could address** (Lower prevalence or impact)

**Example implications**:
```
THEME: Data & Reporting Burden (52% prevalence, highest impact)
├─ What: Users spend 5+ hours/week consolidating data manually
├─ Why: Creates bottleneck for decision-making; frustration risk
├─ Who: Mid-market ops teams, all segments to some degree
├─ Impact: If solved, could reduce churn in mid-market segment
└─ Action: MUST ADDRESS — Design for easier export/consolidation

THEME: Usability & Onboarding (40% prevalence)
├─ What: New users struggle with complex setup
├─ Why: Delays activation, increases churn in first 2 weeks
├─ Who: All new users, especially non-technical
├─ Impact: Improves activation metrics
└─ Action: SHOULD ADDRESS — Simplify onboarding flow

THEME: Pricing (20% prevalence)
├─ What: Startups don't see value for cost
├─ Why: Price-sensitive segment can't afford
├─ Who: Early-stage startups, small teams
├─ Impact: Unlock new segment if addressed
└─ Action: COULD ADDRESS — Consider freemium or lower-tier pricing
```

**Output**: Implications document with recommendations and priorities

**Time allocation**: 10–15% of total analysis time

---

## Output Template

### Thematic Analysis Report (Markdown)

```markdown
# Thematic Analysis Report

## Research Overview
- **Data source**: [Type: surveys, support tickets, etc.]
- **Total responses**: [N]
- **Collection period**: [Dates]
- **Research question**: [What were you studying?]
- **Segments represented**: [List segments]

## Methodology
- **Analysis approach**: 6-step thematic analysis (Braun & Clarke)
- **Coding process**: Initial codes → Themes → Hierarchies
- **Quality checks**: [Inter-rater agreement, if applicable]

## Theme Hierarchy

### THEME 1: [Name]
**Definition**: [What this theme includes and excludes]

Sub-themes:
- [Sub-theme A]
- [Sub-theme B]
- [Sub-theme C]

**Prevalence**: X/60 responses (Y%)
**Segment pattern**: [Primarily affects which segment?]

**Example quotes**:
"[Representative quote 1]"
"[Representative quote 2]"

**Codes included**:
- Code A
- Code B
- Code C

### THEME 2: [Name]
[Similar structure]

## Prevalence Summary

| Theme | N | % | Segment | Priority |
|-------|---|---|---------|----------|
| [Theme 1] | 31 | 52% | Mid-market | MUST |
| [Theme 2] | 24 | 40% | New users | SHOULD |
| [Theme 3] | 18 | 30% | Enterprise | COULD |

## Key Insights

### Insight 1: [High-level finding]
- What: [Describe the pattern]
- Evidence: [X responses, Y% prevalence]
- Segment: [Who is affected?]
- Business impact: [Why does it matter?]

### Insight 2: [High-level finding]
[Similar structure]

## Implications & Recommendations

### MUST ADDRESS
- [Recommendation based on high-prevalence, high-impact theme]
- [Action: What should we do?]

### SHOULD ADDRESS
- [Recommendation based on medium-prevalence theme]
- [Action: What should we do?]

### COULD ADDRESS
- [Recommendation based on lower-prevalence but strategic theme]
- [Action: What should we do?]

## Limitations

- [Sample size considerations]
- [Selection bias in respondent pool]
- [Segment gaps]
- [Recency of data]

## Next Steps

### Next 2 Actions
1. [Follow-up action]
2. [Next phase]

### Open Questions
- [What we still need to learn]
```

---

## Visual Output

**Theme Prevalence Chart**:
```
Data & Reporting      ███████████████████████████████░ 52% (31/60)
Feature Requests      ██████████████████████░░░░░░░░░ 47% (28/60)
Usability & Onboarding ███████████████████░░░░░░░░░░░░ 40% (24/60)
Collaboration         ████████████░░░░░░░░░░░░░░░░░░░ 30% (18/60)
Integration Gaps      ████████████░░░░░░░░░░░░░░░░░░░ 25% (15/60)
Pricing               ██████░░░░░░░░░░░░░░░░░░░░░░░░░ 20% (12/60)
```

**Theme Hierarchy**:
```
Root: Customer Feedback (60 responses)
├─ THEME A: Data & Reporting (52%)
│  ├─ Export speed
│  ├─ Data accuracy
│  ├─ Real-time visibility
│  └─ Custom reporting
├─ THEME B: Usability (40%)
│  ├─ Onboarding complexity
│  ├─ Feature discovery
│  └─ Documentation gaps
└─ THEME C: Collaboration (30%)
   ├─ Team visibility
   └─ Comments/feedback
```

---

## Output Conventions

- Mark assumptions with ▲ (E.g., "▲ Assumes survey respondents are representative of user base")
- Use percentages with actual counts (X% (N/Total))
- Include segment patterns for each theme
- Bold theme names for scannability
- End with: **Limitations** + **Next 2 Actions** + **Open Questions**
- Always cite example quotes to back up themes

---

## Common Pitfalls

### 1. Over-Coding
Coding too many passages, losing signal in noise.

**How to avoid**: Code only meaningful passages. If everything is coded, nothing is emphasized.

### 2. Starting with Predetermined Themes
Forcing data into expected themes instead of letting them emerge.

**How to avoid**: Start with emergent coding (Step 2), then organize. Don't start with a hypothesis.

### 3. Ignoring Negative Cases
Focusing only on common patterns and ignoring contradictions.

**How to avoid**: Note edge cases and contradictions. They often reveal important nuance.

### 4. Confusing Prevalence with Importance
High prevalence doesn't always mean high impact.

**How to avoid**: Assess both prevalence AND business impact. A rare issue affecting critical path might matter more than a common annoyance.

### 5. Not Documenting Decisions
Making coding and theme decisions without explaining them.

**How to avoid**: Write theme definitions that justify why codes are grouped. This helps others understand your logic.

---

## Related Frameworks

- [[interview-synthesis]] — For smaller interview datasets (8–12 interviews)
- [[customer-conversation]] — How to gather qualitative data at scale
- [[opportunity-validation]] — Using themes to validate feature opportunities
- [[thematic-analysis]] — Next level: coding and theme hierarchies

---

**Last Updated**: 2026-03-29
**Status**: Active
