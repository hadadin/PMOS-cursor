---
tags: [TARS, metrics, evaluation, adoption, retention, satisfaction]
sources: [PM Foundations - Launch, Frameworks]
created: 2026-03-28
aliases: ["TARS measures post-launch success through target adoption retention and satisfaction"]
---

# TARS Evaluation: Measuring Feature Success

The TARS framework is a four-part measurement system for evaluating whether a feature is successful post-launch.

**TARS** = **T**arget, **A**doption, **R**etention, **S**atisfaction

Each tier answers a different question about feature performance and guides where to focus next.

---

## T — Target: Who Are We Building For?

Before you measure anything, define your target user and estimate how many people this is relevant to.

### Defining the Target

**Be specific:**
- Bad: "All users"
- Good: "Users with 10+ bookmarks" or "Users in finance industry" or "Mobile users on iOS 14+"

**Why specificity matters:**
- You'll measure adoption only among people who actually need the feature
- A feature used by 5% of a specific segment might be great (solves a real need)
- That same feature used by 5% of all users might be a failure (nobody cares)

### Target Size Estimation

**How to estimate:**
1. Define the specific segment (see above)
2. Look at your analytics: What % of users fit that definition?
3. Multiply: Total users × % in target = target size
4. Document your assumptions

**Example:**
```
Target: "Users with 10+ bookmarks who use search at least weekly"
Analytics:
  - 1M total users
  - 15% have 10+ bookmarks = 150K users
  - Of those, 60% search weekly = 90K users
Target size: 90K users
```

### Why Size Matters for Success

A feature might achieve:
- **5% adoption of a 1M user base** = 50K users (success!)
- **5% adoption of a 100K user target** = 5K users (success!)
- **5% adoption of a 1M user base** when target was actually 100K users = failure! (misaligned)

**The key:** Only measure adoption against your actual target, not your entire user base.

---

## A — Adoption: Did Users Try It?

**Question:** What % of target users activated the feature at least once?

**Formula:**
```
Adoption % = (Users who used feature at least once / Target users) × 100
```

### Adoption Thresholds

What's "good" depends on your feature type:

| Feature Type | Good Adoption | Great Adoption | Note |
|---|---|---|---|
| Obvious value (new search) | 30%+ | 60%+ | Users should naturally discover |
| Requires activation (premium feature) | 15%+ | 40%+ | Requires intent to enable |
| Passive (behind a feature flag) | 5%+ | 20%+ | Users may not know it exists |
| Optional (nice-to-have) | 5%+ | 15%+ | Niche feature, okay if low |

### Important: High Adoption ≠ High Quality

**Example:**
- Feature ships
- 50% adoption in first week (amazing!)
- 90% of users turn it off after trying (bad)

**Truth:** Users tried it (high adoption) but didn't stick with it (low retention).

This is valuable data ("We know what's wrong" → iterate) but not success.

### Diagnosing Low Adoption

If adoption is below your target:

**Problem 1: Awareness**
- Users don't know it exists
- Solution: Better discoverability (UI cues, notification, onboarding)
- How to confirm: Survey or interview users; ask "Did you know about X?"

**Problem 2: Discoverability**
- Users know it exists but can't find it
- Solution: Make it more visible (higher in menu, featured, more prominent)
- How to confirm: Watch session recordings; do users search for it? Get lost looking for it?

**Problem 3: Friction**
- Users can find it but it's hard to use
- Solution: Simplify flow, reduce clicks, better copy
- How to confirm: Track where users drop off; do they hit the button but not complete flow?

**Problem 4: Value Proposition**
- Users use it but don't understand why they need it
- Solution: Clearer messaging about what problem it solves
- How to confirm: User interviews or surveys; ask "What did you think it would do?"

---

## R — Retention: Do Users Keep Using It?

**Question:** Of users who tried the feature, what % continue to use it?

**Formula:**
```
Retention % = (Users still using feature at time T / Users who tried feature) × 100
```

**Time T depends on your feature:**
- Daily feature: Retention at 7 days, 30 days
- Weekly feature: Retention at 30 days, 90 days
- Monthly feature: Retention at 90 days
- One-time feature (import data): Retention at 30 days (should be ~0% for one-time)

### Retention Thresholds

What's "good" depends on natural usage frequency:

| Feature | Frequency | Good Retention @ 7d | Good Retention @ 30d |
|---|---|---|---|
| Search | Daily | 60%+ | 40%+ |
| Settings/Preferences | One-time | N/A | 100% (they already used it) |
| Analytics dashboard | Weekly | 50%+ | 30%+ |
| Export | Monthly | 20%+ | 10%+ |
| Optional Premium | Weekly | 40%+ | 20%+ |

### Retention Tells You About Value

**High retention:** Feature solves a real, recurring problem. Users come back.

**Low retention:** Feature doesn't stick. Reasons:
1. **Problem solved once:** Some features are one-time (data import). Low retention is okay.
2. **Value fades:** Feature was cool, but users don't need it regularly
3. **Competing solution:** Users found a better way (manual workaround, competitor)
4. **Confusing:** Users don't understand how to use it regularly

### Diagnosing Low Retention

If retention is below your target:

**Check 1: Is this a one-time feature?**
- If yes, retention should be ~0% (user tried it once, done)
- If no, proceed

**Check 2: When do users stop using it?**
- Immediately after first use? (not useful)
- After 3 uses? (value fades, or they found alternative)
- Gradually over time? (normal; but if too fast, something's wrong)

**Check 3: Who retains vs who churns?**
- Power users retain, casual users churn? (feature is for advanced users; okay)
- Random churn? (feature is hard to use, find, or remember)
- Specific segment churns? (feature doesn't work for them; improve or redesign)

---

## S — Satisfaction: Do Users Like It?

**Question:** Of retained users, what % report high satisfaction?

**Formula:**
```
Satisfaction % = (Users rating feature 4-5/5 / Retained users) × 100
```

### Measuring Satisfaction

**In-product survey (best):**
- Timing: After user completes an action with the feature (not interrupting)
- Question: "How would you rate this feature?" (1-5 scale)
- Optional: "What would improve this?"
- Sample: Show to 20-30% of users (enough data, not annoying)

**Email survey (okay):**
- Timing: 1 week after user first tried feature
- Length: 2-3 questions max
- Response rate: Usually 5-15%

**Qualitative feedback (valuable but not complete):**
- User interviews: 5-10 users, deep dive
- Support tickets: Complaints vs praise ratio
- Public reviews/feedback: If available

### Satisfaction Thresholds

**Good satisfaction:** 60%+ rate feature 4-5/5

**Okay:** 40-60% rate 4-5/5 (room to improve)

**Bad:** < 40% rate 4-5/5 (feature needs significant rework)

### Satisfaction ≠ Usefulness

**Example:**
- Feature is useful (users keep using it) but hard to use (low satisfaction)
- Feature is delightful (high satisfaction) but niche (low adoption)

Both are okay; they tell you what to fix next:
- Low satisfaction + high retention: Polish and simplify
- High satisfaction + low retention: Improve discoverability or value prop

---

## The TARS Process: Measurement Workflow

### Step 1: Qualitative Feature Map (Pre-Launch)

Before you launch, categorize your feature:

- **Is this a core value driver?** (Direct problem solution, big user base)
- **Is this a niche feature?** (Solves a specific problem, small user base)
- **Is this a hidden detractor?** (Solves a problem, but we're the only ones who know it)

**Why:** This tells you what success looks like. Core drivers need high adoption. Niche features can have low adoption and still be successful.

### Step 2: Estimate Target

Define and size your target (see T section above).

### Step 3: Measure Adoption (Launch → Week 2)

- Track: "What % of target tried the feature?"
- If low: Improve discoverability/awareness
- If high: Proceed to retention

### Step 4: Analyze Retention (Week 2 → Week 4-6)

- Track: "What % of adopters are still using?"
- If high: Users find value; proceed to satisfaction
- If low: Investigate why; revisit feature design

### Step 5: Gauge Satisfaction (Ongoing)

- Track: "What % of retained users rate it well?"
- If high: Feature is successful
- If low: What specific issues? Fix them

### Step 6: Classify Feature

Based on TARS outcomes:

| Outcome | Classification | Action |
|---|---|---|
| High adoption, high retention, high satisfaction | Core Value Driver | Invest in improvements, expand to more users |
| Low adoption, high retention (if used), high satisfaction | Niche Feature | Keep it, improve discovery for right segment |
| High adoption, low retention, high satisfaction | Honeymoon Feature | Investigate: is the value temporary? (if so, okay; if not, fix) |
| High adoption, low retention, low satisfaction | Failed Feature | Redesign or deprecate |
| Low adoption, low retention (if used), low satisfaction | Hidden Detractor | Fix or remove |

---

## Connecting TARS to Business Outcomes

TARS measures if users like the feature. Business metrics measure if it moves the needle.

### Example Connections

| Business Metric | Connection |
|---|---|
| Revenue | Feature adoption → users who pay for premium features |
| Engagement | Feature retention → daily/weekly active users |
| Churn | Feature satisfaction → users who stay (don't churn) |
| Support Load | Feature adoption (awareness) → support tickets (confusion) |
| Competitive Positioning | Feature satisfaction → Net Promoter Score, competitive wins |

**Key insight:** A feature can have great TARS numbers (users love it) but not move business metrics (wrong target, small market). That's okay—you've learned something. But if TARS is low AND business metrics don't move, the feature is a failure.

---

## TARS Reporting Template

Use this to document TARS evaluation post-launch:

```
# [Feature Name] TARS Evaluation (30 days post-launch)

## Target
Target segment: [Specific description]
Target size: [Number] users
Assumptions: [What could be wrong about our estimate?]

## Adoption
Adoption rate: [X]%
Target: [Y]% (reason for target)
Status: [Green/Yellow/Red]
Diagnosis (if low): [Awareness/Discoverability/Friction/Value]

## Retention
Retention @ 7d: [X]%
Retention @ 30d: [X]%
Target: [Y]% (reason for target)
Status: [Green/Yellow/Red]
Diagnosis (if low): [One-time/fades/alternative exists/confusing]

## Satisfaction
Satisfaction (% rating 4-5): [X]%
Target: [Y]% (reason for target)
Sample size: [N] ratings
Status: [Green/Yellow/Red]
Common feedback: [What are retained users saying?]

## Overall Classification
[Core Value Driver / Niche Feature / Honeymoon Feature / Failed Feature / Hidden Detractor]

## Next Steps
Based on TARS, recommend:
- [Action 1: Iterate based on feedback]
- [Action 2: Invest or deprioritize]
- [Action 3: Timeline for next check-in]
```

---

## Cross-References

- [[business-value-analysis]] — Connecting feature performance to business outcomes
- [[retrospectives]] — Team retrospective after TARS evaluation complete

## Related

→ [[knowledge/graph/product-craft/_moc-product-craft|Product Craft]]
