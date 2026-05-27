---
name: discovery-customer-conversation
description: |
  Structured guide for planning and executing targeted customer conversations that validate assumptions and surface user problems. Creates conversation guides with 4-part structure (Warm-Up → Context → Core → Wrap-Up).

  TRIGGERS: Use when planning customer interviews, validating hypotheses, understanding user workflows, gathering decision-making context, or testing assumptions before building.
topic: discovery
subtopic: research
output: Conversation guide, participant recruiting plan, debrief template
kb-source: PM-Knowledge-Base/02-Discovery-Validation/customer-conversations.md
---

# Customer Conversation Framework

> **One-liner**: Design and execute structured customer conversations that validate hypotheses and uncover user context through 4-part conversation flows (Warm-Up → Context → Core → Wrap-Up).

---

## When to Use

- Planning 8–12 customer interviews to validate a specific hypothesis
- Need to understand how users currently solve a problem
- Want to test assumptions about user workflows or pain points
- Building validation research for a feature opportunity
- Gathering context before making a product decision

---

## Required Inputs

- **Decision framing**: What specific decision are you making with this research?
- **Hypothesis**: What do you believe about users? (E.g., "Users abandon setup because it takes too long")
- **Target audience description**: Role/title, company size, product adoption stage, specific behaviors
- **Conversation duration**: Realistic time per interview (typically 45–90 minutes)
- **Number of conversations planned**: How many interviews will you conduct? (Recommend 8–12 minimum)

---

## The Framework

### Phase 1: Decision Framing (Before You Start)

**Purpose**: Get absolute clarity on what decision this conversation informs.

**Process**:
1. State your hypothesis clearly (not as a question)
2. Define what data would confirm or refute it
3. List the 3–5 must-answer questions
4. Write question language that's open and non-leading

**Strong framing example:**
"We believe users abandon our product during day 3 because setup takes too long. We want to understand if this is true and what specifically slows them down."

**Weak framing example:**
"Tell me about your experience with our product" (too vague, no decision anchor)

---

### Phase 2: Target Audience Description

**Purpose**: Recruit the right people for your conversation.

**What to define**:
- Role/title (End user? Administrator? Manager?)
- Company size or industry
- Product adoption stage (New? 1 month in? Active? Churned?)
- Usage pattern (Power users? Occasional? Abandoned?)
- Specific problem context (E.g., "Users who tried bulk import and gave up")

**Example audience**:
"End users at companies 50–500 people who signed up for Product X in the last 90 days but haven't completed their first workflow by day 7"

**Recruitment approach**:
- In-app intercept (Pop-up for recent users)
- Email list (Active users matching criteria)
- Sales outreach (Talk to recent prospects)
- Support channels (Help desk sees real problems)

---

### Phase 3: Conversation Guide Structure (The 4 Parts)

#### Warm-Up (3–5 minutes)
**Purpose**: Build rapport and context-set.

**What to cover**:
- Thank them for their time
- Explain you're learning from customers (not selling)
- "This isn't a sales conversation—we just want to understand how you work"
- Ask permission to take notes

**Example language**:
"Thanks for taking time to chat with us today. We're talking to customers who've been using Product X to understand what's working and what's not. I'm going to take some notes so I remember everything you say. Nothing here is a sales pitch—we just want to learn from your experience."

**What to avoid**:
- Long company background
- Product demo or sales positioning
- Questions that put them on the spot

---

#### Context (6–8 minutes)
**Purpose**: Understand their situation before the problem.

**What to cover**:
- Background on their role/company
- Current workflow related to the topic
- Key people or constraints they work within
- Pain points they face broadly

**Example questions**:
- "What's your role at [Company]?"
- "Walk me through your typical week—what do you work on?"
- "Who do you collaborate with most on X?"
- "What's been your biggest challenge in this area over the past 3 months?"

**Why this matters**:
- Grounds the conversation in their reality
- Makes later "problem" questions more meaningful
- Reveals constraints they operate within

---

#### Core Questions (50%+ of time)
**Purpose**: Get detailed stories and behaviors around your hypothesis.

**Structure**: Use a story-based approach rather than direct questions.

**Example conversation path for "activation problem" hypothesis**:

1. **Recent past**: "Tell me about the last time you [problem context]. What happened?"
   - Listen for: Initial goals, first actions, where they got confused

2. **Current workaround**: "How are you solving this today?"
   - Listen for: The effort required, workarounds, tools they're using

3. **Friction points**: "What's the most annoying part of that process?"
   - Listen for: Specific pain, time spent, emotional frustration

4. **Alternatives**: "Have you tried other solutions for this?"
   - Listen for: What they've tried, why it didn't work, what they'd want instead

5. **Frequency**: "How often does this situation come up?"
   - Listen for: Is this daily, weekly, rare? Confirms problem severity

---

#### Wrap-Up (2–5 minutes)
**Purpose**: Offer appreciation and permission to follow up.

**What to cover**:
- "Is there anything else you think we should know about this?"
- Open-ended permission: "Would it be okay if we followed up with you after we make some changes?"
- Thank them genuinely for their time

**What to avoid**:
- Asking for feedback on your solution
- Pitching what you might build
- Making promises

---

### Phase 4: Question Quality Checklist

Before launching, test these attributes:

**1. Short and Simple**
- One idea per question
- Avoid compound questions ("Do you like X and have you tried Y?")
- Avoid leading questions ("Don't you find X frustrating?")

**Bad**: "Isn't it frustrating when you can't easily export all your customer data and have to do it manually?"
**Good**: "Tell me about the last time you needed to export customer data."

**2. Open-Ended**
- Enable storytelling, not yes/no answers
- Start with: "Tell me about...", "Walk me through...", "Describe..."
- Avoid: "Do you...?", "Have you...?", "Would you...?"

**Bad**: "Do you struggle with reporting?"
**Good**: "How do you currently create reports? Walk me through your last one."

**3. Focused on Behaviors & Specifics**
- Ask about recent, concrete experiences
- Avoid opinions and hypotheticals
- Enable participants to draw from memory

**Bad**: "Would you use a collaboration feature?"
**Good**: "Tell me about the last time you needed to work with someone else on a project. What happened?"

**4. Non-Leading**
- Don't signal the answer you want
- Avoid: "Our new feature would solve X, right?"
- Ask open questions and listen for what emerges

**Bad**: "Do you agree that bulk import would save you time?"
**Good**: "How much time do you spend importing records today? Walk me through your last import."

---

### Phase 5: Pilot Before Full Launch

**Process**:
1. Schedule 2–3 conversations with target audience
2. Run exactly as you'd run at scale
3. Debrief after each one:
   - Did their answers match your hypothesis?
   - Did any questions fall flat?
   - Did you discover new topics to explore?
4. Update guide based on learnings
5. Then launch full conversation series

**Success criteria for pilot**:
- You can articulate the key themes emerging
- Your hypothesis is being tested (not just gathering general stories)
- Conversations feel natural, not forced
- You have 3–5 follow-up questions you always ask

---

## Output Template

### Conversation Guide (Markdown)

```markdown
# Conversation Guide: [Hypothesis]

## Decision Framing
[Your specific decision and hypothesis]

## Target Audience
[Segment description and recruitment approach]

## Warm-Up (3-5 min)
[Opening language and rapport-building approach]

## Context Questions (6-8 min)
[Questions about role, workflow, constraints]

## Core Questions (50%+ of time)
[Story-based questions in sequence, with listening cues]

## Wrap-Up (2-5 min)
[Closing language and permission to follow up]

## Note-Taking Template
[Structured template for capturing observations during interview]

## Debrief Checklist
- [ ] User profile captured
- [ ] Key observations noted
- [ ] Problems identified and quoted
- [ ] Workaround described with effort level
- [ ] Surprises or contradictions flagged
```

### Recruiting Plan (Markdown)

```markdown
# Recruiting Plan

## Target Profile
[Specific audience attributes and why they matter]

## Recruitment Source
[Where will you find these people? How will you screen?]

## Screener Questions (Hidden Criteria)
[5-8 questions to identify right participants, with trap items]

## Interview Logistics
- Duration: [Minutes]
- Incentive: [Payment/gift]
- Location: [In-person/Zoom/Phone]
- Availability: [When you want to conduct]

## Success Criteria
[How will you know you recruited the right people?]
```

### Debrief Template (Markdown)

```markdown
# Interview Debrief: [Name/ID]

## Profile
- Role/Company: [...]
- Experience level: [...]
- Key constraints: [...]

## Observations
- [Observation about how they work]
- [Observation about what they value]
- [Observation about their constraints]

## Problems Identified
1. [Problem] - Context: [when does it come up?]
   - Frequency: [Daily/Weekly/Monthly]
   - Emotional load: [Frustrated/Resigned/Angry]
   - Workaround: [Current solution and effort]

2. [Problem] - [Similar structure]

## Direct Quotes (Key evidence)
"[Quote revealing emotional weight or pain]"
"[Quote about current workaround]"

## Surprises/Red Flags
- [Contradiction to hypothesis]
- [Unexpected learning]

## Interview Quality Notes
- [How engaged was the participant?]
- [Did they have relevant experience?]
```

---

## Visual Output

**Conversation Guide Map**:
```
Warm-Up (3-5 min)          Context (6-8 min)      Core Questions (50%+)      Wrap-Up (2-5 min)
├─ Thank you              ├─ Role/background     ├─ Recent past              ├─ Anything else?
├─ No sales pitch         ├─ Current workflow    ├─ Current workaround       ├─ Follow-up permission
├─ Explain learning       ├─ Key people          ├─ Friction points          └─ Thank you
├─ Ask to take notes      ├─ Constraints         ├─ Alternatives
└─ Get permission         └─ Broad pain points   ├─ Frequency
                                                 └─ [Follow-up threads]
```

---

## Output Conventions

- Mark assumptions with ▲ (E.g., "▲ Assumes 45-minute availability")
- Cite evidence sources when referencing prior research
- Use direct participant quotes in debrief to show emotional weight
- End with: **Next 2 Actions** + **Open Questions** + **Confidence Level**
- Include risk section: What could go wrong with recruiting? Question design?

---

## Common Pitfalls to Avoid

### 1. Confirmation Bias
Hearing only what confirms your hypothesis.

**How to avoid**: Actively listen for contradictions. Ask follow-up questions on unexpected answers.

### 2. Vague Hypothesis
"Tell me about your experience" with no anchor.

**How to avoid**: Define a specific, testable hypothesis before writing questions.

### 3. Leading Questions
"Don't you find X frustrating?" signals the answer you want.

**How to avoid**: Use the question quality checklist above. Test with a colleague first.

### 4. Jumping to Solutions
"Would you want a feature that does X?"

**How to avoid**: Ask about current behaviors and workarounds, not hypothetical features.

### 5. Too Few Conversations
One story is not a pattern.

**How to avoid**: Conduct 8–12 minimum. Look for patterns across interviews, not single stories.

---

## Related Frameworks

- [[interview-synthesis]] — How to cluster and analyze conversation findings
- [[opportunity-validation]] — Using conversations to validate opportunity
- [[thematic-analysis]] — Extracting themes from conversation data

---

**Last Updated**: 2026-03-29
**Status**: Active
