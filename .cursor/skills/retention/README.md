# TOPIC 7: Retention & Engagement — 8 Atomic Skills

## Overview

Eight purpose-built atomic skills for retention & engagement, extracted from Reforge + UXCEL master frameworks. Each skill is self-contained, references the KB, and produces actionable outputs.

**Total code:** 4,148 lines across 8 skills

---

## Skills Directory

### 1. **Retention Bullseye** (`bullseye/SKILL.md`)
**Four-ring retention diagnosis model**

- **Purpose:** Diagnose retention problems using concentric rings: Problem-Persona-Why → Metric → Strategies → Visualization
- **Subtopic:** diagnosis
- **When to use:** Retention declining; need structured root cause analysis; defining retention metric; designing multi-lever retention strategy
- **Output:** Bullseye model analysis with cohort curves, segment breakdown, root causes, prioritized recommendations
- **Key frameworks:** Ring 1 (problem/persona/motivation), Ring 2 (metric selection), Ring 3 (activation/engagement/resurrection strategies), Ring 4 (visualization & monitoring)
- **Lines of code:** 329

---

### 2. **Setup → Aha → Habit** (`setup-aha-habit/SKILL.md`)
**Three activation moments + 4 fits**

- **Purpose:** Design three psychological milestones (Setup, Aha, Habit) that convert signups into engaged users
- **Subtopic:** activation
- **When to use:** Onboarding broken; low D1/D7 activation; reducing drop-off; personalizing first experience by segment
- **Output:** Activation flow with three moments mapped, four fits evaluated, specific actions per moment, success metrics
- **Key frameworks:**
  - 3 Moments: Setup (reduce friction), Aha (celebrate value), Habit (form independent return)
  - 4 Fits: Audience, Promise, Intent, Knowledge
- **Lines of code:** 557

---

### 3. **PNIP Pyramid** (`pnip-pyramid/SKILL.md`)
**Four-layer escalating activation framework**

- **Purpose:** Four layers of escalating force (Product → Notifications → Incentives → People) to activate users from gentle to aggressive
- **Subtopic:** activation
- **When to use:** Designing multi-channel activation; choosing gentle vs. forceful tactics; building re-engagement campaigns; deciding when to escalate to people-based outreach
- **Output:** PNIP strategy with product foundation, notification plan, incentive structure, people approach by segment
- **Key frameworks:**
  - Layer 1: Product (zero force; foundational)
  - Layer 2: Notifications (light push; automation)
  - Layer 3: Incentives (moderate push; monetary or status)
  - Layer 4: People (maximum force; human outreach)
- **Lines of code:** 585

---

### 4. **Onboarding Optimization** (`onboarding-optimization/SKILL.md`)
**Three pillars: Capture, Nurture, Personalize**

- **Purpose:** Three-pillar system to get users to core value faster while building confidence and habit
- **Subtopic:** activation
- **When to use:** Improving D1/D7 activation; reducing signup friction; designing nurture sequences; personalizing by user type; setting up quiz-based paths
- **Output:** Optimized onboarding plan with capture strategy, nurture sequences, personalized paths by segment
- **Key frameworks:**
  - Pillar 1: Capture only critical data (progressive profiling)
  - Pillar 2: Nurture relationship (email sequences, automated triggers)
  - Pillar 3: Personalize experience (quiz-based segmentation)
- **Lines of code:** 508

---

### 5. **Engagement Machine** (`engagement-machine/SKILL.md`)
**Four engagement levers: Use Cases, Frequency, Feature Usage, Intensity**

- **Purpose:** Systematically deepen user value through four complementary levers
- **Subtopic:** engagement
- **When to use:** DAU/MAU stalled; features have low adoption; need to increase engagement across base; designing expansion strategy
- **Output:** Engagement strategy with four levers evaluated, user segment breakdown, prioritized playbook with tactics and metrics
- **Key frameworks:**
  - Lever 1: Adding use cases (expand problems product solves)
  - Lever 2: Increasing frequency (make core action repeatable)
  - Lever 3: Increasing feature usage (breadth of features)
  - Lever 4: Increasing intensity (depth of features, session time)
- **Lines of code:** 576

---

### 6. **Hook Model** (`hook-model/SKILL.md`)
**Four-stage habit loop: Trigger → Action → Variable Reward → Investment**

- **Purpose:** Create psychological compulsion to return through habit loops
- **Subtopic:** engagement
- **When to use:** Designing sticky features; building habit loops; increasing DAU/MAU; creating product dependencies; reducing churn via stickiness
- **Output:** Hook Model loop design with specific mechanics for each stage, measurement plan, habit formation strategy
- **Key frameworks:**
  - Stage 1: Trigger (external: notification; internal: habit/emotion)
  - Stage 2: Action (reduce friction to < 30 sec)
  - Stage 3: Variable reward (unpredictable outcomes create compulsion)
  - Stage 4: Investment (user customizes, creates, accumulates → switching cost)
  - **Measurement:** DAU/MAU ratio (target: 40%+ for daily products)
- **Lines of code:** 503

---

### 7. **Churn Reduction** (`churn-reduction/SKILL.md`)
**Five core strategies: Onboarding, Sticky Features, Personalization, Feedback Loops, Loyalty**

- **Purpose:** Multi-pronged churn prevention across entire user lifecycle
- **Subtopic:** churn
- **When to use:** Retention declining; analyzing why users leave; designing churn prevention plan; optimizing by cohort segment
- **Output:** Churn diagnostic, five-strategy prioritized plan with tactics, timelines, success metrics
- **Key frameworks:**
  - Strategy 1: Onboarding excellence (minimize D1-D7 churn)
  - Strategy 2: Sticky features (create product dependency)
  - Strategy 3: Personalization (tailor to individual)
  - Strategy 4: Feedback loops (systematically improve)
  - Strategy 5: Loyalty programs (reward retention)
- **Lines of code:** 475

---

### 8. **Octalysis Gamification** (`octalysis/SKILL.md`)
**Eight core drives + White/Black Hat ethics**

- **Purpose:** Map eight psychological drives to product mechanics for ethical engagement
- **Subtopic:** loyalty
- **When to use:** Designing loyalty/gamification; understanding user motivation; increasing engagement intensity; evaluating ethical guardrails
- **Output:** Core drive map, white/black hat balance assessment, mechanics per drive, phase design (discovery through endgame), ethical guardrails
- **Key frameworks:**
  - 8 Drives: Epic Meaning, Development, Empowerment, Ownership, Social Influence, Scarcity, Unpredictability, Loss Aversion
  - White Hat (Drives 1-3): Sustainable, empowering
  - Black Hat (Drives 5-8): Manipulative, short-term
  - Implementation levels: Basic → Advanced → Player archetypes
  - 4 Phases: Discovery → Onboarding → Scaffolding → Endgame
- **Lines of code:** 615

---

## Architecture & Cross-References

### Skill Interconnections

**Activation path (Skills 2-4):**
- Start with **Setup-Aha-Habit** (design the core moments)
- Apply **PNIP Pyramid** (add escalating layers of support)
- Optimize with **Onboarding Optimization** (perfect the three pillars)

**Engagement path (Skills 5-6):**
- Expand with **Engagement Machine** (four levers)
- Deepen with **Hook Model** (habit formation)

**Retention holistic view (Skills 1, 7, 8):**
- Diagnose with **Retention Bullseye** (four rings)
- Execute with **Churn Reduction** (five strategies)
- Ethically enhance with **Octalysis** (eight drives)

### Knowledge Base Sources

All skills reference master frameworks:
- `PM-Knowledge-Base/07-Retention-Engagement/retention-bullseye.md`
- `PM-Knowledge-Base/07-Retention-Engagement/activation-framework.md`
- `PM-Knowledge-Base/07-Retention-Engagement/engagement-strategies.md`
- `PM-Knowledge-Base/07-Retention-Engagement/churn-reduction.md`
- `PM-Knowledge-Base/07-Retention-Engagement/loyalty-gamification.md`
- `PM-Knowledge-Base/10-Frameworks-Reference/onboarding-optimization.md`

---

## Usage Flow

### For a Retention Problem
1. **Diagnose:** Use **Retention Bullseye** (Ring 1-4 analysis)
2. **Fix activation:** Use **Setup-Aha-Habit** + **Onboarding Optimization** + **PNIP Pyramid**
3. **Drive engagement:** Use **Engagement Machine** + **Hook Model**
4. **Prevent churn:** Use **Churn Reduction** (5 strategies)
5. **Enhance ethically:** Use **Octalysis** (align with core drives)

### For an Engagement Plateau
1. **Measure:** Run **Engagement Machine** diagnostic (4 levers analysis)
2. **Deepen habits:** Apply **Hook Model** (4 stages)
3. **Motivate:** Map **Octalysis** (which drives to activate)
4. **Monitor:** Track DAU/MAU, feature adoption, churn by segment

### For a Churn Crisis
1. **Diagnose:** Run **Churn Reduction** diagnostic (why are users leaving?)
2. **Prioritize:** Evaluate 5 strategies by impact + effort + speed
3. **Execute:**
   - Fast: Feedback loops, messaging campaigns
   - Medium: Onboarding optimization, personalization
   - Slow: Loyalty programs, sticky features
4. **Measure:** Track D1, D7, D30 retention by segment

---

## Output Conventions (All Skills)

**Every skill output includes:**

1. **Framework section:** Detailed explanation of concepts
2. **Implementation tactics:** Specific, actionable steps
3. **Measurement table:** KPIs with targets
4. **Output template:** Copy-paste structure for analysis
5. **Visual outputs:** Diagrams/charts to communicate
6. **Assumptions marked:** ▲ = assumption (could be wrong)
7. **Risks flagged:** ⚠ = risk (could go wrong)
8. **End section:** Risks, Open Questions, Next 2 Actions
9. **Confidence level:** High / Medium / Low

---

## Key Statistics

| Metric | Value |
|--------|-------|
| **Total skills** | 8 |
| **Total lines of code** | 4,148 |
| **Average lines per skill** | 519 |
| **Frameworks covered** | 15+ master frameworks |
| **Cross-references** | ~40 internal links |
| **Output templates** | 8 (one per skill) |

---

## Design Principles

These skills follow four principles:

1. **Atomic:** Each skill is self-contained and independently useful
2. **Referenced:** Each skill grounds output in master KB frameworks
3. **Actionable:** Every skill produces templates and concrete next steps
4. **Interconnected:** Skills reference each other (no siloed knowledge)

---

## Installation & Use

```bash
# Copy entire retention folder to .claude/skills/
cp -r atomic-skills/retention ~/.claude/skills/

# Each skill is independently callable:
/retention/bullseye
/retention/setup-aha-habit
/retention/pnip-pyramid
/retention/onboarding-optimization
/retention/engagement-machine
/retention/hook-model
/retention/churn-reduction
/retention/octalysis
```

---

## Next Steps

- **Link to project:** Update `papaya/projects/[project]/` MOCs to reference these skills
- **Template outputs:** Store in `papaya/projects/[project]/retention/` when executed
- **Feedback loop:** Track which skills produce highest-quality outputs; iterate on templates

---

*Created: March 2026*
*Framework sources: Reforge (Retention + Engagement, Growth), UXCEL (Engagement), Yu-kai Chou (Octalysis)*
