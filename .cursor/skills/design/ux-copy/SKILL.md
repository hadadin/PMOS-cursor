---
name: ux-copy
description: |
  Plan UX copy and microcopy strategy across a feature. Use the Copy Task template to define messaging, tone, content hierarchy, constraints, CTAs, and ensure clear communication at every user touchpoint.
  TRIGGERS: Writing UX copy, planning messaging strategy, defining microcopy, copy brief, CTA text, error messages, help text, onboarding copy
topic: design
subtopic: copy
output: Copy task document with all 9 sections, messaging strategy, copy specifications
kb-source: UX Copy Task Template (uploaded source)
---

# UX Copy

> **One-liner**: UX copy (and microcopy) are critical design elements that guide users, reduce errors, and communicate brand voice at every touchpoint.

---

## When to Use

- Planning messaging strategy for a feature (After [[iterative-convergence]])
- Writing copy briefs for designers and writers
- Defining tone, voice, and messaging across user flows
- Documenting CTAs, error messages, help text, and confirmations
- Ensuring consistency of brand voice and tone

---

## Required Inputs

- **Feature context** (What are users trying to do?)
- **Target audience** (Who's using this feature?)
- **User scenarios** (When do they see this copy?)
- **Brand voice guidelines** (Friendly? Professional? Playful?)
- **Key messages** (What do we want them to understand?)
- **Constraints** (Character limits? Legal/compliance requirements?)

---

## The Framework: Copy Task Template (9 Sections)

### Section 1: Goal & Objective

#### Primary Goal
- What are we trying to achieve with this copy?
- Example: "Reduce user confusion in onboarding by clarifying next steps"

#### Desired User Action/Feeling
- What should the user do after reading this?
- How should they feel?
- Example: "User confidently clicks 'Create Account' understanding the benefits"

#### Success Metrics
- How will we measure if this copy works?
- Example: "Conversion rate ≥80%, confidence score ≥4/5"

---

### Section 2: Audience & Tone

#### Target Audience
- Who is reading this copy?
- Segment characteristics (New user? Power user? Non-technical?)
- Example: "Non-technical small business owners, first time using [product]"

#### User's Mindset/Scenario
- What's the user's emotional state when they see this?
- What are they trying to accomplish?
- Example: "Overwhelmed by setup requirements, wants quick win to prove value"

#### Brand Voice & Tone
- How do we speak to our audience?
- Personality: Friendly? Professional? Playful? Technical?
- Example: "Encouraging, empowering, jargon-free, warm"

#### Key Adjectives
- 3-5 words that describe our tone
- Example: "Helpful, clear, confident, friendly, human"

---

### Section 3: Placement & User Journey

#### Component(s)
- Where does this copy appear?
- UI element (Button? Modal? Tooltip? Error message?)
- Example: "Modal headline, body text, CTA button"

#### User Flow Location
- At what point in the user journey does this appear?
- How does it relate to other copy nearby?
- Example: "After user creates account, before first task creation"

#### Triggering Event
- What causes this copy to appear?
- User action? System state? Time?
- Example: "User clicks 'Create First Task', system shows modal"

---

### Section 4: Message & Content Requirements

#### Primary Message
- The core message this copy must communicate
- What's the "north star" of this communication?
- Example: "Creating your first task is simple and takes 30 seconds"

#### Secondary Message(s)
- Supporting messages that reinforce the primary
- Example: "You can always edit or delete tasks later"

#### Information Hierarchy
- What should users see first, second, third?
- Use progressive disclosure to avoid overwhelm
- Example:
  1. Primary message (Headline)
  2. Quick benefit (Subheader)
  3. Action (Button)
  4. Optional details (Small text)

#### Key Terms to Include/Avoid
**Include:**
- Brand terminology users know
- Action words (Create, Add, Start, Complete)
- Positive language

**Avoid:**
- Jargon (Use plain language)
- Negative phrasing ("Don't fail" → "You'll succeed")
- Ambiguous words (What does "Submit" mean exactly?)

---

### Section 5: Calls to Action (CTAs)

#### Primary CTA
- The main action we want the user to take
- Should be clear, specific, action-oriented
- Example: "Create My First Task" (Not: "Submit" or "OK")

#### Secondary CTA(s)
- Alternative actions (Cancel, Skip, Learn More)
- Example: "Not now" / "Learn more" / "See examples"

#### Link / Button Text
- Exact text for buttons and links
- Specificity matters: "Sign up for free" vs "Sign up"
- Example:
  - Primary button: "Create My First Task"
  - Secondary link: "Skip for now"

---

### Section 6: Constraints & Mandatories

#### Character Limits
- Maximum character counts for critical elements
- Remember: Buttons, labels, error messages have space constraints
- Example:
  - Button text: 25 characters max
  - Headline: 50 characters max
  - Body text: 120 characters max

#### Legal / Compliance Notes
- Any legal language required?
- Disclaimers, disclosures, consent language?
- Example: "Must include: 'This is a demo account' disclaimer"

#### Technical Constraints
- Are there technical limitations?
- Localization expansion space (Some languages take 30%+ more space)
- Example: "Plan for 30% longer German copy, 20% longer French"

---

### Section 7: Deliverables

#### Format
- How will this copy be delivered?
- Document, spreadsheet, design file, CMS?
- Example: "Google Sheet with all copy strings, notes, approvals"

#### Strings Needed
- List all distinct copy elements
- Example:
  - Headline: "Create your first task"
  - Subheader: "Take your first step. Tasks keep you organized."
  - Button: "Create My First Task"
  - Helper text: "Pro tip: You can always edit this later"
  - Success message: "Task created! Great start."

---

### Section 8: References & Examples

#### Internal Examples (Good)
- Copy from your product that exemplifies the tone
- Example: "See 'Welcome' modal in settings for our encouraging tone"

#### External Inspiration
- Competitors or products with similar messaging
- Example: "Slack onboarding uses friendly, progressive disclosure"

---

### Section 9: Additional Notes

- Any other context needed?
- Approvals required (Legal? Brand? Leadership?)
- Timeline for copy finalization
- Owner and stakeholders

---

## Output Template

```markdown
# UX Copy Task: [Feature Name]

## 1. Goal & Objective

**Primary Goal:**
[What are we trying to achieve?]

**Desired User Action/Feeling:**
[What should they do? How should they feel?]

**Success Metrics:**
[How do we measure success?]

---

## 2. Audience & Tone

**Target Audience:**
[Who is reading this?]

**User's Mindset/Scenario:**
[Emotional state? What are they trying to accomplish?]

**Brand Voice & Tone:**
[How do we speak to them?]

**Key Adjectives:**
[3-5 words describing our tone]

---

## 3. Placement & User Journey

**Component(s):**
[Where does this copy appear? UI element?]

**User Flow Location:**
[At what point in the journey?]

**Triggering Event:**
[What causes this to appear?]

---

## 4. Message & Content Requirements

**Primary Message:**
[Core message to communicate]

**Secondary Message(s):**
[Supporting messages]

**Information Hierarchy:**
1. [First thing users see]
2. [Second]
3. [Third]
4. [Optional details]

**Key Terms to Include/Avoid:**
- Include: [...]
- Avoid: [...]

---

## 5. Calls to Action (CTAs)

**Primary CTA:**
[Main action we want]

**Secondary CTA(s):**
[Alternatives: Cancel, Skip, Learn More]

**Link / Button Text:**
- Primary button: "[Exact text]"
- Secondary link: "[Exact text]"

---

## 6. Constraints & Mandatories

**Character Limits:**
- Button: [X characters]
- Headline: [X characters]
- Body: [X characters]

**Legal / Compliance Notes:**
[Any required disclaimers or language?]

**Technical Constraints:**
[Localization expansion, space limits, etc.]

---

## 7. Deliverables

**Format:**
[How will this be delivered?]

**Strings Needed:**
| Component | Text | Notes |
|-----------|------|-------|
| Headline | [Copy] | [Context] |
| Subheader | [Copy] | [Context] |
| Button | [Copy] | [Context] |
| Helper text | [Copy] | [Context] |
| Success message | [Copy] | [Context] |

---

## 8. References & Examples

**Internal Examples (Good):**
[Where can they see our tone in action?]

**External Inspiration:**
[Competitors or products with similar messaging]

---

## 9. Additional Notes

- Approvals required: [Legal? Brand? Leadership?]
- Timeline: [When is copy due?]
- Owner: [Who's responsible?]
- Stakeholders: [Who needs to review?]

---

## Copy Strings (Final)

| Copy Element | Text | Character Count | Status |
|--------------|------|-----------------|--------|
| Headline | [Final copy] | [Count] | [Approved] |
| Subheader | [Final copy] | [Count] | [Approved] |
| [...]| [...] | [...] | [...] |
```

---

## Microcopy Examples

Microcopy is small copy that helps users at critical moments. Examples:

**Error messages** (Instead of "Error 400")
- Bad: "Invalid input"
- Good: "Please enter a valid email address (e.g., name@example.com)"

**Loading states**
- Bad: "Loading…"
- Good: "Finding nearby restaurants… (usually takes 3-5 seconds)"

**Empty states**
- Bad: "No items"
- Good: "No tasks yet. Create one to get started → [Create Task]"

**Confirmations**
- Bad: "Are you sure?"
- Good: "Deleting this project will remove all [X] tasks. This can't be undone. [Delete] [Cancel]"

**Helpers/Tooltips**
- Bad: "Required field"
- Good: "We'll send your password reset link here. Make sure this is an email you check regularly."

---

## Copy Best Practices

### 1. Be Specific
- ❌ "Save"
- ✓ "Save changes"
- ✓ "Save to your library"

### 2. Use Active Voice
- ❌ "Errors should be avoided"
- ✓ "Fix the errors below and try again"

### 3. Avoid Jargon
- ❌ "Implement authentication protocol"
- ✓ "Sign in with your email and password"

### 4. Progressive Disclosure
- Show minimal copy first, reveal details on demand
- Headline → Helper text → "Learn more" link

### 5. Consistent Terminology
- If you call it "Project" on one screen, call it "Project" everywhere
- Build a glossary: "We call them [X], not [Y]"

### 6. Tone Consistency
- Professional, friendly, playful — pick one and stick to it
- Every copy element should sound like the same person/brand

### 7. Mobile Considerations
- Shorter sentences (Smaller screens)
- Fewer words (People scan on mobile)
- Test at small screen size

---

## Common Copy Challenges

### Challenge: Explaining Complex Features Clearly

**Problem:** Feature is complex, copy is too long or jargon-filled

**Solution:**
1. Break into headline + subheader + "learn more"
2. Use analogy: "Like [familiar thing], but [how it's different]"
3. Lead with benefit, not feature: "Save 2 hours per week" not "Advanced scheduling algorithm"

### Challenge: Balancing Brand Voice with Clarity

**Problem:** Voice is too playful, users don't understand. Voice is too formal, users feel distant.

**Solution:**
- Test with actual users (Does the tone help or hurt understanding?)
- Brand voice ≤ Clarity. Always choose clear over branded.
- Example: "Let's get rolling" is fun, but "Let's start" is clearer.

### Challenge: Character Limits

**Problem:** Copy is too long for button/tooltip/label

**Solution:**
1. Cut adjectives first ("Create a new task" → "Create task")
2. Use acronyms if well-known ("FAQ" vs "Frequently Asked Questions")
3. Move detail to tooltip/help text ("Create task" + tooltip with full explanation)

---

## Visual Output

- **Copy task document** — All 9 sections filled out, approved
- **Copy strings spreadsheet** — All text with character counts, approvals
- **Copy style guide** — Examples of tone, common phrases, terminology glossary

---

## Output Conventions

- Mark assumptions with ▲
- Mark risks with ⚠ (What if legal disagrees? What if translation breaks?)
- Include approval signatures from: Design, Brand, Legal (if needed)
- Link to Figma mockups showing copy placement
- Document all feedback and revisions
- End with: Next 2 Actions + Open Questions

---

## Tips

- Write copy early (Don't wait until design is done)
- Test with actual users (Does it make sense to them?)
- Make it conversational (Write like you speak)
- Edit ruthlessly (Shorter is usually better)
- Remember: Users scan, not read (Make important info pop)
- Consider all user scenarios (Success, error, empty, loading)

---

## Related Skills

→ [[wireframing]] — Wireframes need realistic copy, not lorem ipsum
→ [[design-approval]] — Copy is part of design approval
→ [[prd]] — PRD references copy requirements in UX section
