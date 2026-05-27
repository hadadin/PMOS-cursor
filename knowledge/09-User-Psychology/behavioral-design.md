---
title: Behavioral Design - Fogg Model & Health Scores
tags: [user-psychology, behavioral-design, fogg, habits, health-scores, churn-prediction, uxcel]
sources: [UXCEL Product Management Course - Retention & Growth]
last_updated: 2026-03-31
aliases: ["behavior equals motivation times ability times prompt in the Fogg model"]
---

# Behavioral Design: Fogg Model & Health Scores

The Fogg Behavior Model and health scoring systems provide complementary tools — Fogg explains *why* users act (or don't), while health scores predict *who* is at risk. Together, they power proactive retention.

## Fogg Behavior Model (B = MAP)

BJ Fogg's model: **Behavior = Motivation × Ability × Prompt**

All three must be present simultaneously for a behavior to occur. If any element is missing, the behavior doesn't happen — no matter how strong the other two are.

### Motivation

Motivation operates on three axes:

| Axis | Positive | Negative |
|------|----------|----------|
| **Sensation** | Pleasure | Pain |
| **Anticipation** | Hope | Fear |
| **Belonging** | Social acceptance | Social rejection |

**Design implications:**
- High-motivation users tolerate harder tasks (complex setup flows work for power users)
- Low-motivation users need extremely easy tasks (one-tap actions)
- Motivation is volatile — design for the *minimum* motivation state

### Ability (Simplicity Factors)

Fogg defines ability as the inverse of six simplicity factors:

| Factor | Question | Design Response |
|--------|----------|----------------|
| **Time** | How long does it take? | Reduce steps, show progress |
| **Money** | What's the financial cost? | Free trials, clear pricing |
| **Physical effort** | How much work? | Reduce taps, auto-fill, defaults |
| **Brain cycles** | How much thinking? | Reduce choices, use defaults, simplify copy |
| **Social deviance** | Does it violate norms? | Social proof, testimonials |
| **Non-routine** | How unfamiliar? | Match mental models, progressive disclosure |

**Design rule**: Find the scarcest simplicity factor and fix that one first. Making an already-easy thing easier doesn't change behavior. Making the hardest thing less hard does.

### Prompt (Trigger)

Three types of prompts:

| Prompt Type | When to Use | Example |
|-------------|-------------|---------|
| **Spark** | User has ability but low motivation | Inspirational push notification |
| **Facilitator** | User has motivation but low ability | Simplified UI, wizard, tooltip |
| **Signal** | User has both motivation and ability | Reminder notification, badge |

**Prompt timing**: The prompt must arrive when the user has both motivation and ability. A perfectly designed prompt at the wrong moment fails.

---

## Applying Fogg to Product Design

### Behavior Design Process

1. **Define target behavior** — be specific (e.g., "complete first deposit" not "engage more")
2. **Assess MAP** for the target behavior:
   - Motivation: What drives users toward this behavior?
   - Ability: What makes it easy or hard?
   - Prompt: What triggers the behavior at the right moment?
3. **Identify the bottleneck** — which of M, A, or P is weakest?
4. **Design the intervention** based on the bottleneck:
   - Low motivation → Spark prompt + emotional design
   - Low ability → Simplify the task + facilitator prompt
   - No prompt → Add a well-timed signal
5. **Test and iterate** — measure behavior change, not just clicks

### Fogg + Hook Model Integration

The Hook Model (Trigger → Action → Variable Reward → Investment) maps onto Fogg:

| Hook Stage | Fogg Element |
|-----------|-------------|
| External Trigger | Prompt (spark or signal) |
| Internal Trigger | Motivation (emotion-driven) |
| Action | Ability (must be easy enough) |
| Variable Reward | Motivation (anticipation of reward) |
| Investment | Increases ability and motivation for next cycle |

---

## Health Scores

Health scores predict user risk by combining behavioral signals into a single composite score.

### Building a Health Score

**Step 1: Identify leading indicators**

Select 5–8 behavioral signals that correlate with retention:

| Signal | Example | Weight |
|--------|---------|--------|
| Login frequency | Sessions/week | High |
| Core action completion | Games played, items created | High |
| Feature breadth | Features used this week | Medium |
| Recency | Days since last session | High |
| Support tickets | Tickets filed (negative signal) | Medium |
| Session depth | Time per session, actions per session | Medium |

**Step 2: Define thresholds**

| Tier | Score Range | Characteristics | Action |
|------|-----------|-----------------|--------|
| **Healthy** | 80–100 | Active, engaged, using core features | Nurture, upsell |
| **At-risk** | 40–79 | Declining engagement, fewer sessions | Proactive outreach |
| **Critical** | 0–39 | Dormant or nearly churned | Win-back campaign |

**Step 3: Design interventions per tier**

| Tier | Channel | Message Type | Timing |
|------|---------|-------------|--------|
| Healthy | In-app | Feature discovery, rewards | Weekly |
| At-risk | Push + email | Re-engagement, value reminder | Within 48h of score drop |
| Critical | Email + human | Win-back offer, personal outreach | Within 24h |

### Prediction Approaches

| Method | Data Maturity | Complexity | Accuracy |
|--------|-------------|-----------|----------|
| **Rule-based** | Low (heuristics) | Low | Moderate |
| **Logistic regression** | Medium (structured data) | Medium | Good |
| **Decision trees** | Medium | Medium | Good (interpretable) |
| **Random forests** | High (lots of features) | High | High |

**Start with rule-based** and graduate to ML as your data matures. A simple rule ("no login in 7 days = at-risk") often outperforms premature ML.

---

## Habit Metrics

Once you've designed for behavior change, measure whether habits are forming:

| Metric | What It Measures | Target |
|--------|-----------------|--------|
| **Frequency** | How often users perform the target behavior | Category-dependent |
| **Time between sessions** | Gap between consecutive uses | Decreasing trend |
| **Streak length** | Consecutive days/weeks of engagement | Increasing trend |
| **Unprompted usage** | Sessions without external trigger | Growing share |
| **Internal trigger ratio** | % sessions initiated by user vs. notification | > 50% |

### Anti-Patterns

- **Dark patterns**: Manipulating behavior without delivering user value
- **Notification fatigue**: Over-prompting erodes prompt effectiveness
- **Addiction without value**: Hooks without genuine user benefit
- **False urgency**: Manufactured scarcity that erodes trust

---

## Key Takeaways

1. Fogg B=MAP: All three elements must be present simultaneously
2. Find the scarcest simplicity factor and fix that one — don't optimize what's already easy
3. Prompts must arrive when motivation + ability are present
4. Health scores turn lagging churn into a leading, actionable signal
5. Start with rule-based health scores; graduate to ML as data matures
6. Habit metrics measure whether behavior change is sticking
7. Avoid anti-patterns — sustainable engagement requires genuine user value

---

## Cross-References

- [[elmr-model]] — ELMR provides another lens on motivation (Emotion, Logic, Motivation, Reward)
- [[psych-framework]] — Perceived Value > Perceived Price + Friction complements Fogg
- [[decision-hill]] — Decision Hill visualizes the effort/value tradeoff Fogg describes
- [[churn-reduction]] — Five strategies for reducing churn, informed by health scores
- [[loyalty-gamification]] — Octalysis drives map to Fogg's motivation axes

## Related

→ [[knowledge/graph/product-craft/_moc-product-craft|Product Craft]]
