---
name: acquisition-loops
description: |
  Analyze and design acquisition loops across four categories (Viral, Content, Paid, Sales) with K-factor calculations and loop metrics. Use when optimizing existing channels, evaluating new acquisition strategies, understanding why growth stalled, or stress-testing channel economics.
  TRIGGERS: "How should we acquire users?", "Analyze this channel", "Why is growth slowing?", "Compare acquisition strategies", "What's our viral coefficient?"
topic: growth
subtopic: acquisition
output: Acquisition loop analysis with loop mechanics, metrics per channel, CAC/payback calculations, and optimization recommendations
kb-source: PM-Knowledge-Base/06-Growth/acquisition-loops.md
---

# Acquisition Loops

> **One-liner**: Map self-reinforcing acquisition loops (Viral, Content, Paid, Sales) with K-factor/ROAS/CAC metrics; identify optimization levers and channel-product fit.

---

## When to Use
- **Building growth strategy:** Need to understand which loops are viable; how to combine them
- **Optimizing a channel:** Have an acquisition loop running; want to improve unit economics
- **Diagnosing growth stall:** Growth has plateaued; need to identify saturation or find next loop
- **Allocating budget:** Multiple channels exist; need data-driven allocation across viral/paid/content/sales

---

## Required Inputs
- Product description & target market
- Current acquisition channels (if any) with metrics (volume, CAC, ROAS, payback)
- Product sharing/virality mechanics (if relevant)
- Content & SEO strategy (if relevant)
- Sales model (if relevant)
- Monetization model & unit economics (LTV, payback targets)

---

## The Framework

### Four Loop Categories

#### Category 1: VIRAL LOOPS
**Core concept:** Users generate new users through invitation, word-of-mouth, or exposure

**Three viral types:**

**Type 1A: Organic Viral (Word-of-Mouth)**
- User experiences value → tells friends → friends sign up
- K-factor = (Invitations sent) × (Acceptance rate) × (Signup conversion)
- Example: Slack user → recommends to colleague → colleague adopts

**Type 1B: Casual Contact Viral (Usage Exposure)**
- User creates content/project → non-user sees it → non-user visits → signup
- K-factor = (Non-users exposed per user) × (Visit rate) × (Signup rate)
- Example: Google Docs shared document → recipient visits → signs up

**Type 1C: Incentivized Viral (Referral Program)**
- Product rewards users for successful referrals
- K-factor = (Invitations) × (Acceptance) × (Signup) × (Activation)
- Example: Uber $5 credit per referred ride

**Viral loop metrics:**
- **K-factor:** 1.0 = no growth; 1.5+ = exponential
- **Cycle time:** Days from signup to invite sent
- **Doubling time:** How fast user base doubles

**Optimization levers:**
- Increase product value → more reasons to share
- Reduce friction in sharing (one-click link, pre-filled message)
- Improve acceptance rate (compelling invitation copy)
- Segment advocates (who shares most? Focus on activating them first)

**Red flags:**
- K-factor < 0.3 (viral isn't self-sustaining without other channels)
- No sharing mechanics in product (hard to build virality)

---

#### Category 2: CONTENT LOOPS
**Core concept:** Valuable content attracts new users through search and discovery

**Type 2A: User-Generated Content (UGC)**
- Users create content (reviews, posts, portfolios) → indexed by search → searchers discover → signup
- K-factor = (Content pieces per user/month) × (Monthly searches per piece) × (Searcher-to-signup rate)
- Example: Stack Overflow answer → Google search finds it → developer joins community

**Type 2B: Company-Generated Content (CGC)**
- Company publishes content → ranks in search → attracts leads → signup
- K-factor = (Articles/month) × (Monthly search reach per article) × (Click-to-signup rate)
- Example: HubSpot blog → "inbound marketing" ranking → visitor signs up for trial

**Content loop metrics:**
- **Organic traffic:** Monthly visitors from search
- **Conversion rate:** Content visitor → lead → signup
- **Content ROI:** (New revenue - content cost) / content cost
- **Time to revenue:** Publish date → first conversion (6-12+ months typical)

**Optimization levers:**
- Increase content volume (each piece = long-tail opportunity)
- Improve rankings (SEO optimization, backlinks)
- Better discoverability (internal linking, recommendation engine)
- Optimize signup flow for content visitors

**Red flags:**
- No organic search strategy (can't rank without effort)
- Content takes 6+ months to generate revenue (long payback)
- Low relevance to product value (visitors don't convert)

---

#### Category 3: PAID LOOPS
**Core concept:** Ad spend generates revenue; if ROAS > 1, profits reinvest into more ads → exponential growth

**Paid loop formula:**
```
If ROAS > 1, can scale indefinitely
Sustainable ROAS = 1 / (CAC as % of CLV)

If CLV = $1,000 and CAC target = $100:
ROAS needed = $1,000 / $100 = 10x
```

**Two paid types:**

**Type 3A: Performance Marketing**
- Direct attribution (ad → signup → revenue)
- Metrics: ROAS, CAC, Payback period
- Scaling: Increase budget → more customers (until saturation)

**Type 3B: Brand/Awareness Marketing**
- Builds brand; conversion happens later via organic/direct
- Metrics: Reach, frequency, brand lift, incremental revenue
- Scaling: Longer payback but less saturation

**Paid loop metrics:**
- **ROAS:** Revenue / Ad Spend (2.0 = $2 per $1 spent)
- **CAC:** Total spend / New customers
- **LTV:CAC ratio:** Should be ≥ 3:1
- **Payback period:** CAC / (Monthly ARPU × Gross Margin)

**Optimization levers:**
- Creative testing (10% of budget to new approaches)
- Audience segmentation (different CAC/ROAS by segment)
- Channel diversification (Google, Facebook, LinkedIn, etc.)
- Landing page optimization (higher conversion = lower CAC)

**Red flags:**
- ROAS < 1 (losing money on every acquisition)
- LTV:CAC < 3:1 (unsustainable unit economics)
- Payback > 12 months (ties up cash, slow reinvestment)
- Scaling hits CPM inflation (audience saturation)

---

#### Category 4: SALES LOOPS
**Core concept:** Revenue funds sales headcount → more reps close more deals → more revenue → hire more reps

**Sales loop formula:**
```
Year 1: 2 reps × 10 deals/rep × $50k ACV = $1M revenue
        → Covers salaries + overhead → hire 2 more reps

Year 2: 4 reps × 12 deals/rep × $50k ACV = $2.4M revenue
        → Hire 4 more reps

Year 3: 8 reps × 12 deals/rep × $50k ACV = $4.8M revenue
```

**Two sales types:**

**Type 4A: Inbound Sales Loop**
- Marketing/product generates leads → sales reps close
- Requirements: Efficient lead gen, sales efficiency, repeatable cycle
- Example: HubSpot blog → leads → sales reps close enterprise deals

**Type 4B: Product-Driven Sales Loop**
- Free tier signals high-value accounts → sales outreach → enterprise upgrade
- Requirements: Clear product signals, high intent, enterprise tier available
- Example: Figma free users → sales reaches high-usage teams → sells Team plan

**Sales loop metrics:**
- **Sales quota:** Annual revenue per rep
- **Sales capacity:** (Reps × Quota per rep)
- **Payback period:** (Salary + commission) / (Monthly revenue per rep)
- **Sales efficiency:** Revenue / Sales cost (target 3:1)
- **Win rate:** % of qualified leads closed

**Optimization levers:**
- Improve sales efficiency (shorter cycle, higher close rate)
- Increase ACV (enterprise upsell, premium tier)
- Shorter payback (hire faster with confidence)
- Territory design (focus on high-ROI segments)

**Red flags:**
- ACV < $50k (can't justify sales team)
- Win rate < 20% (qualification broken)
- Sales cycle > 6 months (cash flow risk)
- Payback > 12 months (unsustainable growth rate)

---

## Channel-Product-Model Fit Assessment

**Product-Channel Fit:** Does product structure support this loop?
- **Viral:** Product must have sharing/invitation mechanics
- **Content:** Product must create indexable/discoverable assets
- **Paid:** Product must be monetizable at sufficient price
- **Sales:** Product ACV must justify $100k+/year per rep

**Channel-Model Fit:** Does loop economics support monetization?
- **Viral + Freemium:** Natural fit (low CAC, high volume, small conversion)
- **Paid + SaaS:** Natural fit (high CAC recoverable over LTV)
- **Content + Enterprise:** Natural fit (long decision cycle, high ACV)
- **Sales + Low-price:** Poor fit (CAC > payback period)

---

## Output Template

```markdown
# Acquisition Loop Analysis: [Product Name]

## Executive Summary
[Which loops are viable? Primary strategy? Expected growth rate?]

## Current Acquisition Audit
| Channel | Type | Volume/Month | CAC | ROAS | Payback | Status |
|---------|------|--------------|-----|------|---------|--------|
| [Channel 1] | Viral/Paid/Content/Sales | | | | | |
| [Channel 2] | | | | | | |

## Loop 1: [Primary Loop Name]
### Loop Mechanics
- Input: [What triggers the loop]
- Action: [What user does]
- Output: [Result metric]
- Reinvestment: [How output feeds back to input]

### K-Factor / ROAS / CAC Calculation
[Full formula with baseline numbers]

### Optimization Opportunities
1. [Lever 1] - Expected impact: [X%] uplift
2. [Lever 2] - Expected impact: [X%] uplift

### Constraints & Saturation
- Current saturation: [How close to ceiling?]
- Mitigation: [How to extend runway]

## Loop 2-4: [Secondary Loops]
[Same structure as Loop 1]

## Channel Comparison Matrix
| Channel | K/ROAS/CAC | Ease to Scale | Defensibility | Timeline to Revenue |
|---------|-----------|---------------|-----------|----|
| [Viral] | | | | |
| [Paid] | | | | |
| [Content] | | | | |
| [Sales] | | | | |

## Recommended Strategy
**Primary (70% investment):** [Loop with best unit economics]
**Growth (20% investment):** [Emerging opportunity with higher risk]
**Innovation (10% investment):** [Exploratory, unproven loop]

**Portfolio approach:** Build 2-3 loops in parallel; diversify as core loop saturates

## Risks & Mitigations
▲ [Risk 1 - Assumption]: [Mitigation]
▲ [Risk 2 - Assumption]: [Mitigation]

## Open Questions
- Can we achieve [metric] target with [channel]?
- How does competitive pressure affect [loop]?
- What's the viable K-factor for our market?

## Next 2 Actions
1. [Validate loop hypothesis] (Owner: ?, Timeline: ?)
2. [Run acquisition test] (Owner: ?, Timeline: ?)

**Confidence Level:** [High / Medium / Low]
```

---

## Visual Output
- **Loop inventory table:** All channels with mechanics and key metrics
- **Sensitivity analysis:** How does each metric affect loop output?
- **Channel saturation curves:** Which channels saturate first?
- **Unit economics comparison:** ROAS, CAC, payback side-by-side

---

## Output Conventions
- Mark assumptions with ▲
- Use XaY for frequency metrics
- Ranges over false precision
- Always include K-factor, ROAS, or CAC/payback for each loop
- End with: Risks & Mitigations, Open Questions, Next 2 Actions, Confidence Level

---

## Vault Integration
**Read before generating:**
- `PM-Knowledge-Base/06-Growth/acquisition-loops.md`

**Save output to:** `papaya/projects/[project]/strategy/` or `knowledge/graph/product-craft/growth/`

**Required frontmatter:**
```yaml
type: output
skill: acquisition-loops
tags: [growth, acquisition, channels, loops]
project: [papaya-project-if-applicable]
```

**Link back to:** `[[papaya/_moc-papaya]]`, `[[PM-Knowledge-Base/06-Growth/acquisition-loops]]`
