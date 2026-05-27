---
name: plg-assessment
description: |
  Assess product-led growth viability using the Four Fits framework: Willingness to Pay, Motivation, Ability, Permission. Identifies whether PLG or sales-led growth is appropriate; outlines PLG-specific activation and monetization strategy.
  TRIGGERS: "Should we do PLG?", "Is our product PLG-fit?", "Design PLG strategy", "Freemium vs sales-assisted", "How do we activate free users?"
topic: growth
subtopic: plg
output: PLG fit assessment scorecard with go/conditional/pivot recommendation and 90-day activation roadmap
kb-source: PM-Knowledge-Base/06-Growth/plg-playbook.md
---

# PLG Fit Assessment

> **One-liner**: Evaluate product-led growth viability across four dimensions (Willingness, Motivation, Ability, Permission); design activation and monetization for PLG winners.

---

## When to Use
- **Model decision:** Starting company or pivoting to PLG; need data-driven recommendation
- **Activation design:** Building freemium or free trial; need to optimize setup → aha → habit
- **Monetization choice:** Choosing between freemium, free trial, reverse trial
- **Segment-specific:** Some segments might be PLG-fit; others need sales (hybrid approach)

---

## Required Inputs
- Product description & core value proposition
- Target customer segments & buyer personas
- Current or planned pricing/monetization model
- Market research or surveys on willingness to pay
- Ability assessment (technical barriers, permissions, expertise needed)
- Activation flow (if existing product)

---

## The Framework

### Four Fits Assessment

#### Fit 1: Willingness to Pay
**Question:** Does this market have a budget and willingness to pay for software (vs. expecting free)?

**Diagnostic signals:**
- What do they currently pay for alternatives?
- Is there an existing software budget for this category?
- Would they prefer free or low-cost solution?

**PLG strength by signal:**
| Signal | PLG Fit |
|--------|---------|
| **"This should be free"** | Poor (low WTP) |
| **No existing budget** | Poor (haven't considered category) |
| **$10-50/month willingness** | Good (SMB/self-serve) |
| **$100+/month willingness** | Excellent (enterprise or high-value) |
| **Budget already allocated** | Excellent (money is committed) |

**Validation methods:**
- Freemium conversion rate > 0.5% signals some WTP
- Survey: "If [feature set] cost $X/month, would you pay?" (>40% yes = good signal)
- Founder sales: Early customers have budget

**PLG-fit verdict:**
- **Green:** Market consistently willing to pay for alternatives; freemium conversion > 1%
- **Yellow:** Willing to pay but price-sensitive; need trial or low-price tier
- **Red:** "Should be free" sentiment; need to educate or pivot segment

---

#### Fit 2: Motivation
**Question:** Can users discover and commit to your product without sales help?

**Motivation levels:**
| Level | User Behavior | PLG Fit | Examples |
|-------|--------------|---------|----------|
| **High** | "I have a problem; actively seeking solution" | Excellent | Dev needs CI/CD; searches for solution |
| **Medium** | "Know I should solve this; might explore" | Good | Manager wants better planning tool; sees recommendation |
| **Low** | "Didn't know I had this problem" | Poor | HR using spreadsheets; needs education |

**Signals of high motivation:**
- ▲ Product name/category appears in active searches
- ▲ User found you organically (content, referral, word-of-mouth)
- ▲ Signup reason mentions urgent pain point
- ▲ User completes setup quickly (<5 min)

**Optimization levers (for medium motivation):**
- Content marketing (educate market about problem)
- Messaging emphasizing urgency ("Stop losing time to manual X")
- Trial with high-touch onboarding for complex products

**PLG-fit verdict:**
- **Green:** High motivation in target segment; self-serve signup converts
- **Yellow:** Medium motivation; need content + email nurture to convert
- **Red:** Low motivation; requires sales education and proof before trial

---

#### Fit 3: Ability
**Question:** Can users activate and get value without IT, support, or expert help?

**Barriers to self-service:**
| Barrier | Impact | Example |
|---------|--------|---------|
| **High technical barrier** | Poor PLG | Requires API integration, custom config |
| **High permission barrier** | Poor PLG | Needs IT/security review, legal approval |
| **High expertise barrier** | Medium PLG | Needs domain knowledge (mitigated by help) |
| **Low barriers** | Excellent PLG | Signup + use in <1 hour |

**Ability assessment checklist:**
- [ ] Can user create account without IT approval?
- [ ] Can user get to "aha moment" in <10 minutes?
- [ ] Is UX intuitive (minimal docs/training needed)?
- [ ] Can user invite teammates without help?
- [ ] Is implementation <1 day (vs. weeks)?

**Time-to-value targets by product type:**
- **Consumer:** <2 minutes (signup → use)
- **Prosumer/SMB SaaS:** <5 minutes (setup → aha)
- **Mid-market SaaS:** <30 minutes (onboarding → first value)
- **Enterprise:** <1 day (implementation → first value)

**Optimization levers (if barriers exist):**
- Smart defaults (pre-fill data, suggest templates)
- Guided setup (progressive disclosure, highlight critical path)
- Help content (tooltips, micro-copy, quick-start guides)
- Support for specific moments (email at setup, in-app tutorial)

**PLG-fit verdict:**
- **Green:** Users to aha in target time; minimal support needed
- **Yellow:** Achievable with good onboarding; some help docs
- **Red:** Requires expert implementation; sales-assisted necessary

---

#### Fit 4: Permission
**Question:** Can users adopt without getting approval from management, IT, legal?

**Permission barriers:**
| Barrier | Impact | PLG Fit |
|---------|--------|---------|
| **Individual contributor tool** | None | Excellent (can use solo) |
| **Team tool (manager approval needed)** | Medium | Good (team can self-select) |
| **Organization tool (C-suite decision)** | High | Poor (needs sales/procurement) |
| **Security-critical** | High | Poor (IT/legal must approve) |

**Self-check questions:**
- Can individual use product without anyone's approval?
- Does product require IT setup/security audit?
- Does purchasing need budget approval?
- Can user commit without manager sign-off?

**Optimization levers (if high permission barriers):**
- Bottom-up adoption (spread from individual → team → org)
- Multi-player mechanics (encourage team adoption early)
- Enterprise tier (once adoption proves value, upgrade)
- Procurement support (purchase order templates, simple licensing)

**PLG-fit verdict:**
- **Green:** Individual or small-team adoption possible
- **Yellow:** Team adoption works; organization adoption requires sales
- **Red:** Enterprise security/legal gates; need sales from start

---

### Overall PLG Fit Scoring

**Rate each fit dimension on 1-5:**
| Dimension | Score | Weight | Interpretation |
|-----------|-------|--------|-----------------|
| Willingness to Pay | [1-5] | 25% | Do they have budget? |
| Motivation | [1-5] | 25% | Do they actively seek solution? |
| Ability | [1-5] | 25% | Can they activate alone? |
| Permission | [1-5] | 25% | Can they adopt without approval? |
| **Weighted Average** | **[X/5]** | 100% | **Recommendation** |

**Recommendation threshold:**
- **4+ (Green):** Go PLG; invest in freemium/free trial + viral
- **2.5-4 (Yellow):** Conditional PLG; hybrid approach (PLG + sales for enterprise)
- **<2.5 (Red):** Pivot strategy; focus on sales-led or narrow PLG segment

---

## PLG-Specific Activation Design

If PLG is viable, design three activation moments:

### Moment 1: Setup (Minimize Friction)
**Goal:** Get user to "ready to use" in <5 minutes

**Tactics:**
- Ask only essentials (workspace name, maybe email)
- Skip: Role, timezone, preferences (ask later)
- Suggest smart defaults (pre-created templates, default channels)
- Progressive disclosure (show advanced options only when relevant)

**Metrics:**
- % of signups completing setup
- Time to completion
- Drop-off points

**Target:** >70% complete setup; <3 minute average

---

### Moment 2: Aha (First Value Realization)
**Goal:** User experiences core value within 5-10 minutes of setup

**Aha moment examples:**
- Slack: Send first message; see it appear in real-time
- Figma: Create first shape; invite collaborator; see live collaboration
- Notion: Create first database; see it appear in multiple views

**Tactics:**
- Make core action obvious (prominent CTA button)
- Use their data/name in aha moment (personalize it)
- Show cascading value (unlock understanding of next feature)
- Celebrate it (congratulations message, animation)

**Metrics:**
- % of new users reaching aha moment
- Time to aha
- Aha → next action conversion

**Target:** >60% reach aha on day 1

---

### Moment 3: Habit (Independent Return)
**Goal:** User returns without external reminder; product becomes habitual

**Tactics:**
- Enable repetition (core action repeatable, creates value each time)
- Streaks & progress visualization
- Strategic notifications (trigger: something happened that needs response)

**Metrics:**
- Day 2 return rate
- Day 7 retention
- Session frequency

**Target:** >40% return day 2; >25% active day 7

---

## Free-to-Paid Conversion Mechanics

### Model 1: Freemium (Limited Free + Paid Upgrade)
**Mechanics:** Free tier valuable but limited (e.g., 3 files, 90-day message history)
**Upgrade trigger:** User hits limit or wants premium feature
**Conversion rate:** 1-3% of free users typical

**Freemium design:**
- Free tier must deliver real value (not just toy)
- Upgrade moment natural (user hits limit, not arbitrary)
- Upgrade not required for core use case

---

### Model 2: Free Trial (Full Product, Limited Time)
**Mechanics:** Full access for 14-30 days; then choose to pay or lose access
**Best for:** Complex products needing usage to appreciate
**Conversion rate:** 5-15% typical

**Trial design:**
- Trial long enough to show value (14 days minimum; 30 if complex)
- Data preserved after trial (user doesn't lose work)
- Payment frictionless (1-click)

---

### Model 3: Reverse Trial (Free Forever + Sales Outreach)
**Mechanics:** User stays free; product usage signals high-value accounts; sales contacts
**Best for:** Free tier creates product advocates; enterprise tier justifies sales effort
**CAC:** Higher than freemium (sales touch) but CLV already established

**Reverse trial design:**
- Clear signals of high-value free users (usage patterns, team invites)
- Sales team trained on product (can articulate upgrade value)
- Enterprise tier available (justifies outreach)

---

## Output Template

```markdown
# PLG Fit Assessment: [Product Name]

## Executive Summary
[PLG recommendation: Go / Conditional / Pivot. Rationale in 2-3 sentences.]

## Four Fits Assessment

### Fit 1: Willingness to Pay (Score: X/5)
**Signals:**
- [Market currently pays for alternatives? $X/month typical]
- [Budget line item exists? Yes / No]
- [Customer willingness survey: X% would pay]

**Assessment:** [Green / Yellow / Red]
[Rationale and evidence]

**Optimization levers (if yellow/red):**
- [Action 1]
- [Action 2]

---

### Fit 2: Motivation (Score: X/5)
**Signals:**
- [Search volume for "problem"? [High / Medium / Low]]
- [Signup reason (urgent pain / nice-to-have)?]
- [How users discover us? [Search / Content / Referral / Ads]]

**Assessment:** [Green / Yellow / Red]
[Rationale and evidence]

**Optimization levers (if yellow/red):**
- [Content strategy to educate market]
- [Messaging to emphasize urgency]

---

### Fit 3: Ability (Score: X/5)
**Barriers:**
- [ ] Technical (API, integration, custom setup)
- [ ] Permission (IT, security, legal approval needed)
- [ ] Expertise (domain knowledge required)

**Time-to-value:** [Current / Target]
- Signup to setup: [X minutes]
- Setup to aha moment: [X minutes]
- Aha to habit: [X days]

**Assessment:** [Green / Yellow / Red]
[Rationale and evidence]

**Optimization levers (if yellow/red):**
- [Smart defaults]
- [Guided setup flow]
- [Help content]

---

### Fit 4: Permission (Score: X/5)
**Approval gates:**
- Individual use: [Can use without approval]
- Team adoption: [Manager approval / Self-selected]
- Organization adoption: [C-suite / Budget approval / IT review required]

**Assessment:** [Green / Yellow / Red]
[Rationale and evidence]

**Optimization levers (if yellow/red):**
- [Bottom-up adoption strategy]
- [Multi-player mechanics]
- [Procurement support]

---

## Overall PLG Fit Score

| Dimension | Score | Weight | Weighted |
|-----------|-------|--------|----------|
| Willingness | X/5 | 25% | |
| Motivation | X/5 | 25% | |
| Ability | X/5 | 25% | |
| Permission | X/5 | 25% | |
| **Average** | | | **X.X/5** |

**Recommendation:** [Go PLG / Conditional PLG / Pivot]

---

## Activation Roadmap (if PLG Viable)

### Moment 1: Setup (Days 1-2)
- [ ] Design for <5 min to completion
- [ ] Smart defaults implemented
- [ ] Skip non-essentials
- **Metric:** >70% complete setup

### Moment 2: Aha (Days 1-3)
- [ ] Core action obvious and prominent
- [ ] Personalized with user data
- [ ] Celebrate moment (copy, animation)
- **Metric:** >60% reach aha on day 1

### Moment 3: Habit (Days 1-7)
- [ ] Core action repeatable and valuable
- [ ] Streaks/progress visualization
- [ ] Strategic notifications (trigger-based, not spam)
- **Metric:** >40% return day 2

---

## Monetization Strategy (for PLG)

**Model selected:** [Freemium / Free Trial / Reverse Trial]

**Value metric:** [What users pay for]

**Free tier:** [Features/usage limits that deliver value]

**Paid tier(s):** [Features that justify upgrade]

**Upgrade trigger:** [When/why user converts]

**Expected conversion:** X% of free users → paid

---

## Risks & Mitigations
▲ [Risk]: [Assumption], Mitigation: [Action]

## Open Questions
- Can we validate [fit dimension]?
- What's our actual free-to-paid conversion?
- How do different segments vary in fit?

## Next 2 Actions
1. [Conduct user interviews on Motivation/Ability] (Owner: ?, Timeline: ?)
2. [Build and test activation flow with 100 users] (Owner: ?, Timeline: ?)

**Confidence Level:** [High / Medium / Low]
```

---

## Visual Output
- **PLG fit scorecard:** 1-5 score per dimension with green/yellow/red status
- **Activation roadmap:** Timeline for setup → aha → habit with metrics
- **Conversion funnel:** Free signups → activated → trial/paid → retained
- **Hybrid model chart:** If conditional PLG, show which segments go PLG vs. sales

---

## Output Conventions
- Mark assumptions with ▲
- Use 1-5 scoring with clear criteria
- Include actual metrics where available
- End with: Overall fit recommendation, Risks & Mitigations, Activation roadmap, Next 2 Actions

---

## Vault Integration
**Read before generating:**
- `PM-Knowledge-Base/06-Growth/plg-playbook.md`

**Save output to:** `papaya/projects/[project]/strategy/` or `knowledge/graph/product-craft/growth/`

**Required frontmatter:**
```yaml
type: output
skill: plg-assessment
tags: [growth, plg, product-led, monetization]
project: [papaya-project-if-applicable]
```

**Link back to:** `[[papaya/_moc-papaya]]`, `[[PM-Knowledge-Base/06-Growth/plg-playbook]]`
