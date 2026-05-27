# Retention Mechanics

Back to: [[Retention & Engagement]]

---

Choosing the right retention metric, visualizing retention correctly, and analyzing what the data is actually telling you.

---

## Choosing a Retention Metric

The retention metric must reflect what "retained" actually means for your product.

**Criteria for the right metric:**
- Tied to natural use frequency — a weekly product uses weekly retention, not daily
- Reflects the core value exchange — the metric captures whether the user is getting the value the product promises
- Durable — the metric holds its meaning as the product evolves

**Process for choosing:**
1. Define the primary persona
2. Identify what the natural behavior looks like for an engaged user
3. Determine the natural frequency of that behavior (daily, weekly, monthly)
4. Define "retained" as: did the user perform that behavior in the expected window?

**Common mistakes:**
- Using DAU for products with natural weekly or monthly use cycles
- Using session count when sessions are not the meaningful unit (depth matters more than frequency)
- Using a metric that is easily gamed (logins, not meaningful actions)

---

## Visualizing Retention

**Retention curves**
Plot the percentage of a cohort still active at each time period after first use. The shape of the curve tells you more than any single number.

Curve shapes:
- **Flattening curve**: A segment of users finds durable value. The flat line represents the stable retained base. Good.
- **Declining to zero**: No user finds durable value. Acquisition is filling a leaky bucket. Fundamental product problem.
- **Smiling curve**: Early drop followed by re-engagement. Indicates users who churn can be re-activated.

**Cohort analysis**
Segment cohorts by: acquisition channel, sign-up period, product version, user segment. Differences between cohorts reveal what is driving and hurting retention.

---

## Analyzing Retention

**Natural behavior use cases**
Not all users have the same natural frequency. Identify the use cases that drive the highest retention and focus the product on reinforcing them.

**What to look for in the data:**
- Where in the lifecycle does the drop-off steepen? (Day 1? Day 7? Day 30?)
- Which segments retain significantly better or worse than average?
- Does retention differ by acquisition channel? By feature usage?

**Connecting analysis to action:**
- Drop-off at Day 1 → Activation problem (Setup or Aha Moment failure)
- Drop-off at Day 7-30 → Habit formation failure (Habit Moment not reached)
- Ongoing gradual decline → Engagement depth problem or competitive churn

---

## Improving Retention

Match improvement strategy to the ring and the point of failure:

| Problem | Ring | Strategy |
|---------|------|----------|
| Wrong users retaining | Inner Ring | Redefine persona; change acquisition targeting |
| Metric doesn't match behavior | Middle Ring | Rechoose the metric |
| Day 1 drop-off | Outer Ring | Fix activation (Setup → Aha) |
| Day 7-30 drop-off | Outer Ring | Fix habit formation (Aha → Habit) |
| Ongoing gradual decline | Outer Ring | Engagement strategies, notification optimization |

---

## Sub-topics

- Natural use frequency and how to determine it
- Retention curve shapes and interpretation
- Cohort segmentation — which cuts matter most
- Day 1 vs Day 30 drop-off — different diagnoses, different fixes
- Connecting retention data to roadmap priorities
