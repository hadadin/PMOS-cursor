---
name: instrumentation-plan
description: |
  Define event taxonomy, specify tracking requirements, and design measurement infrastructure for a feature or product area. Ensures you collect the right data before launch.
  TRIGGERS: "Plan tracking for [feature]", "Design instrumentation", "What events should we track", "Create a measurement plan", "Before launching, what should we measure"
topic: data
subtopic: instrumentation
output: Markdown with event taxonomy, tracking spec, dashboard designs, and data quality checks
kb-source: PM-Knowledge-Base/08-Data-Analytics/instrumentation.md
---

# Instrumentation Plan: Event Definition & Tracking Strategy

> **One-liner**: Before you build or launch, define what events you'll track, how you'll measure them, and how you'll detect if something is wrong with the data.

---

## When to Use

- About to launch a new feature and need to define tracking
- Current instrumentation is incomplete or has gaps
- Want to design measurement infrastructure for a product area
- Coordinating tracking needs with engineering
- Need to validate data quality before making decisions

---

## Required Inputs

- **Feature/product area**: What are you instrumenting? (e.g., "new saved searches feature", "push notification system")
- **Success criteria**: How will you measure if this succeeds? (e.g., "users save 100k searches/month")
- **User flows**: What are the key user journeys? (e.g., "discover → save → use → export")
- **Stakeholder questions**: What does leadership need to know? (e.g., "Is this feature being used?")
- **Current gaps**: What are you NOT measuring today?

---

## The Framework

### Step 1: Define the Event Taxonomy

Create naming conventions and event structure before implementation.

**Naming convention:**
- Pattern: `{entity}_{action}` or `{context}_{entity}_{action}`
- Use past tense: `user_signed_up` not `user_signs_up`
- Lowercase + underscore: `feature_x_button_clicked`

**Core events to always track:**

| Event Type | Purpose | Example |
|-----------|---------|---------|
| **Feature discovery** | Did users see the feature? | `feature_x_banner_shown` |
| **Feature adoption** | Did they try it? | `feature_x_button_clicked` |
| **Feature usage** | Did they use it meaningfully? | `feature_x_action_completed` |
| **Feature engagement** | Do they keep using it? | `feature_x_opened` (repeat usage) |
| **Drop-off/errors** | Where are they failing? | `feature_x_error_occurred` |

### Step 2: Design Event Specifications

For each event, define exactly when it fires and what properties to capture.

**Event spec template:**

```markdown
### Event: feature_x_button_clicked

**Trigger:** User clicks "Save to Feature X" button

**Properties Required:**
- user_id (who)
- timestamp (when)
- feature_name: "saved_search" (what context)
- button_location: "header" | "sidebar" | "results" (where)

**Properties Optional:**
- search_query (what they're saving)
- results_count (context)
- device_type (mobile/desktop)

**Example payload:**
{
  event: "feature_x_button_clicked",
  user_id: "user_12345",
  timestamp: "2026-03-28T14:32:00Z",
  feature_name: "saved_search",
  button_location: "header",
  search_query: "blue jeans",
  results_count: 1250,
  device_type: "mobile"
}

**Why tracked:** Measure adoption rate and identify which surfaces drive discovery

**Expected volume:** 50K-100K events/day (based on 50K DAU with 1-2% click rate)

**Owner:** Frontend engineering (Jane Doe)

**Priority:** P1 (critical for launch)
```

### Step 3: Complete Event Taxonomy Table

List all events needed, organized by funnel stage.

| Stage | Event Name | Trigger | Key Properties | Owner | Priority | Status |
|-------|-----------|---------|---|---|---|---|
| **Exposure** | `feature_x_shown` | User sees Feature X | user_id, feature_name, location | Eng | P1 | ✓ Implemented |
| **Awareness** | `feature_x_button_clicked` | Click on Feature X CTA | user_id, feature_name, button_location | Eng | P1 | ✓ Implemented |
| **Activation** | `feature_x_flow_started` | User initiates Feature X action | user_id, feature_name | Eng | P1 | Pending |
| **Activation** | `feature_x_action_completed` | User successfully completes action | user_id, feature_name, success_bool | Eng | P1 | Pending |
| **Engagement** | `feature_x_opened` (repeat) | User opens saved search | user_id, feature_name, days_since_save | Eng | P2 | Not planned |
| **Business Impact** | `user_upgraded_plan` | User upgrades (triggered by Feature X?) | user_id, feature_name (if applicable), plan_type | Billing | P2 | Pending |

### Step 4: Data Quality Checks

Before launch, define how you'll validate data is flowing correctly.

**Daily validation queries:**

```sql
-- Check event volume is reasonable
SELECT DATE(timestamp), COUNT(*) as event_count
FROM events
WHERE event_name = 'feature_x_button_clicked'
GROUP BY DATE(timestamp)
ORDER BY timestamp DESC;

-- Alert if event count drops >20% from baseline
-- Baseline: 50K events/day → Alert if <40K

-- Check for missing required properties
SELECT COUNT(*) as invalid_events
FROM events
WHERE event_name = 'feature_x_button_clicked'
AND (user_id IS NULL OR feature_name IS NULL);

-- Alert if >1% of events missing required properties

-- Check for data spikes/anomalies
SELECT timestamp, COUNT(*) as event_count
FROM events
WHERE event_name = 'feature_x_button_clicked'
GROUP BY timestamp
HAVING event_count > 100  -- Alert on sudden spikes
ORDER BY event_count DESC;
```

**Quality metrics to monitor:**

| Check | Threshold | Owner | Cadence | Action if Failed |
|-------|-----------|-------|---------|-----------------|
| Event volume within 20% of baseline | 40K-60K events/day | Eng | Daily | Investigate SDK; check for bugs |
| No NULL values in required fields | <1% of events | Data | Daily | Null value audit; fix property capture |
| Property value distributions are reasonable | No impossible values | Data | Weekly | Review allowed values; fix enum |
| No duplicate events | <0.5% duplicates | Data | Weekly | Deduplication in pipeline |

### Step 5: Dashboard Specifications

Design the dashboards that will answer key questions.

**Real-time Dashboard (Updated hourly):**

*Purpose*: Detect issues during/after launch

```markdown
### Feature X Real-Time Dashboard

| Panel | Metric | Alert Threshold |
|-------|--------|-----------------|
| **Adoption** | Button clicks this hour | < 50/hour → investigate |
| **Errors** | Error events this hour | > 10 → escalate |
| **Completion** | % of flows completed successfully | < 80% → escalate |
| **Device split** | Mobile vs desktop adoption | <40% mobile → flag for mobile team |
```

**Weekly Review Dashboard (Updated daily, reviewed weekly):**

*Purpose*: Track feature health and trends

```markdown
### Feature X Weekly Dashboard

| Panel | Metric | Target |
|-------|--------|--------|
| **Adoption curve** | % of DAU who clicked Feature X | Week 1: 5%, Week 2: 10%, Week 3: 15% |
| **Completion rate** | % who start a flow and complete it | >80% |
| **Repeat engagement** | % of Day-1 users active on Feature X by Day-7 | >40% |
| **Error rate** | % of flows ending in error | <5% |
| **Time-to-completion** | Median minutes from start to completion | <2 min |
```

**Deep-Dive Analysis Queries:**

*Purpose*: Answer specific product questions

```sql
-- Who is adopting?
SELECT user_cohort, device_type, platform,
       COUNT(DISTINCT user_id) as adopters,
       COUNT(DISTINCT user_id) / total_users as adoption_rate
FROM events
WHERE event_name = 'feature_x_button_clicked'
GROUP BY user_cohort, device_type, platform;

-- How quickly do they complete?
SELECT PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY time_to_completion)
FROM (
  SELECT user_id,
         MIN(CASE WHEN event_name = 'feature_x_flow_started' THEN timestamp END) as start_time,
         MIN(CASE WHEN event_name = 'feature_x_action_completed' THEN timestamp END) as end_time,
         EXTRACT(EPOCH FROM (end_time - start_time)) / 60 as time_to_completion
  FROM events
  GROUP BY user_id
);

-- Do early adopters have higher retention?
SELECT adopter_status, d7_retention, d30_retention
FROM user_cohort_behavior
WHERE cohort = 'week_1'
GROUP BY adopter_status;
```

### Step 6: Rollout Instrumentation Plan

Define what you track at each stage.

| Rollout Stage | % Users | Duration | Events to Track | Key Question | Go/No-Go Criteria |
|---|---|---|---|---|---|
| **Canary (5%)** | 5% | 3 days | Discovery, adoption, errors | Is the feature stable? Does it crash? | <0.1% crash rate; no critical errors |
| **Beta (25%)** | 25% | 1 week | All events | Is feature being used? Do flows work? | >5% adoption; >75% completion rate |
| **Ramp (50%)** | 50% | 1 week | All events + segment analysis | Who benefits most? Revenue impact? | Positive impact in all major segments |
| **Full (100%)** | 100% | Ongoing | All events + long-term impact | Is this a sustainable win? | D7 retention impact positive or neutral |

---

## Output Template

```markdown
# Instrumentation Plan: [Feature Name]

## Success Criteria (What We're Measuring)
- Primary: [Metric] should reach [target]
- Secondary: [Diagnostic metric] should show [pattern]
- Guardrail: [Metric] should not drop below [threshold]

---

## Event Taxonomy

### Core Events

#### Event: feature_x_banner_shown
- **Trigger:** [When it fires]
- **Properties:** [Required] user_id, timestamp, location [Optional] device_type
- **Why tracked:** Measure feature exposure
- **Owner:** [Team]
- **Priority:** P1

#### Event: feature_x_button_clicked
- **Trigger:** [When it fires]
- **Properties:** [Required] [Optional]
- **Why tracked:** Measure adoption
- **Owner:** [Team]
- **Priority:** P1

#### Event: feature_x_action_completed
- **Trigger:** [When it fires]
- **Properties:** [Required] [Optional]
- **Why tracked:** Measure actual usage
- **Owner:** [Team]
- **Priority:** P1

---

## Tracking Requirements & Implementation

| Event | Implemented By | Timeline | Status |
|-------|---|---|---|
| feature_x_banner_shown | Frontend Eng | By launch | ✓ |
| feature_x_button_clicked | Frontend Eng | By launch | ✓ |
| feature_x_action_completed | Backend Eng | By launch | Pending |
| feature_x_error_occurred | Backend Eng | By launch | Pending |

---

## Dashboard Specifications

### Real-Time Dashboard (Hourly)
- Event volume and rates
- Error detection
- Segment performance
- Anomalies

### Weekly Review Dashboard
- Adoption curve (% of DAU over time)
- Completion rates
- Time-to-completion
- Retention impact (D1, D7)

### Deep-Dive Queries
- [Query 1]: [What question it answers]
- [Query 2]: [What question it answers]

---

## Data Quality Checks

| Check | Threshold | Cadence | Owner |
|-------|-----------|---------|-------|
| Event volume within 20% of baseline | 40K-60K/day | Daily | Engineering |
| <1% NULL in required fields | <1% | Daily | Data |
| No duplicates | <0.5% | Weekly | Data |

---

## Rollout Instrumentation

| Stage | % Users | Key Events | Success Criteria |
|-------|---------|-----------|-----------------|
| Canary | 5% | Critical events only | <0.1% crash rate |
| Beta | 25% | All core events | >5% adoption |
| Ramp | 50% | All events | Positive segment analysis |
| Full | 100% | All events + archive | D7 retention impact measured |

---

## Privacy & Compliance
- All events GDPR/CCPA compliant
- PII excluded from properties
- User consent tracked and respected
- Data retention policy: [X days/months]

---

## Implementation Timeline
- [Date]: Events documented and reviewed
- [Date]: Engineering implements events
- [Date]: Data validation complete
- [Date]: Launch

---

## Risks & Watch-outs
▲ [Assumption 1]
⚠ [Risk 1]

## Open Questions
- What's the expected event volume?
- Which segments matter most for analysis?

## Next 2 Actions
1. [Action—often: Coordinate with engineering on implementation]
2. [Action—often: Build dashboards before launch]
```

---

## Quality Checklist

Before launch:
- [ ] Every user flow has at least one tracking point
- [ ] Events follow naming convention (`entity_action` pattern)
- [ ] Required properties defined for each event
- [ ] Data quality checks in place (volume alerts, NULL checks)
- [ ] Dashboards built and tested
- [ ] Owner assigned to each event
- [ ] Privacy/compliance reviewed
- [ ] Assumptions marked with ▲
- [ ] 2-week data validation before declaring "ready"

---

## Visual Output

Event flow diagram:
```
User discovers → User clicks → User starts flow → User completes
     ↓               ↓              ↓                  ↓
feature_shown   button_clicked   flow_started   action_completed
   (exposure)      (adoption)    (engagement)     (impact)
```

---

## Output Conventions

- Mark assumptions with ▲
- Mark risks with ⚠
- Event spec table is organized by user journey stage
- Rollout stage table includes clear Go/No-Go criteria
- End with: Data Quality Validation Plan + Next 2 Actions
- Confidence Level (High / Medium / Low)
