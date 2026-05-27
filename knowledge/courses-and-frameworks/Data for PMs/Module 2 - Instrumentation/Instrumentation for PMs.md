# Instrumentation for PMs

Module: [[Data for PMs/Module 2 - Instrumentation]]
Course: [[Data for PMs]]

---

How to define what you need to measure, when to do it, and how to avoid data blind spots at launch.

---

## Why Instrumentation Is a PM Problem

A common misconception: instrumentation is an engineering concern. The PM writes the spec; engineering builds the feature and adds tracking.

The problem: engineers track what is easy to track, which is not always what the PM needs to measure. Events that would answer the PM's key questions — did users discover this feature, did they complete the flow, where did they drop off — are often not tracked because no one made them explicit.

The rule: instrumentation is defined in the spec, not discovered after launch. If a question is not answered by tracked data at launch, it will not be answered until the next sprint.

---

## Event Taxonomy

Tracking events fall into three categories:

**Action events**: a user does something. The subject is the user, the verb is the action, the object is what they acted on.
- Examples: `clicked_upgrade_button`, `completed_onboarding_step_3`, `submitted_form`
- Naming convention: `[object]_[action]` or `[action]_[object]`. Pick one and standardize.

**State events**: something changes in the system. Not necessarily triggered by a direct user action.
- Examples: `account_created`, `trial_expired`, `payment_failed`

**Impression events**: a user saw something. Needed to calculate conversion rates.
- Examples: `upgrade_modal_shown`, `feature_banner_viewed`

Without impression events, you cannot calculate conversion rates. You can count clicks but not click-through rates.

---

## Instrumentation Planning: New Features

Instrumentation for a new feature should be defined in the feature spec, in the same section as acceptance criteria.

For each user interaction that matters, define:
- **Event name** (using standardized naming)
- **When it fires** (the exact trigger — on click? on page load? on form submission?)
- **Properties** (the metadata that travels with the event: user ID, feature variant, timestamp, any relevant context)
- **Why it is needed** (which success metric does this event feed?)

Process:
1. Walk through the user flow step by step
2. At each step, ask: what question do I need to answer about this step post-launch?
3. Define the event that answers that question
4. Add it to the spec as a tracking requirement, not an engineering suggestion

Common tracking gaps that cause problems:
- Not tracking the start of a funnel (can count completions but not drop-off rate)
- Not tracking impressions (can count actions but not conversion)
- Not including variant or experiment ID as a property (cannot segment by experiment arm)
- Not defining tracking for edge cases (error states, empty states, mobile vs. desktop divergence)

---

## Instrumentation Audit: Existing Features

For features already in production, do a tracking audit before trying to analyze behavior.

Audit process:
1. List the questions you need to answer (what are users doing, where are they dropping off, which segment is behaving differently?)
2. For each question, identify the event(s) that would answer it
3. Verify those events exist and fire correctly (check your analytics tool — do event counts match rough expected volumes?)
4. Identify gaps — questions you cannot answer with existing tracking
5. Prioritize gaps by decision importance, then add to engineering backlog

Tracking audits are unglamorous. They are also high-leverage — a 2-hour audit can reveal that the key metric you have been reporting is double-counting, or that the funnel step you think has 20% conversion is actually 60% because the denominator is wrong.

---

## Event Properties: The Difference Between Good and Great Data

An event without properties is a count. An event with properties is an analysis.

Always include at minimum:
- **User or account ID** — to join to other data sources
- **Timestamp** — to analyze over time
- **Platform** — to segment by device
- **Feature version or experiment variant** — to filter to the right cohort

Add context-specific properties based on the decision you need to make. For a checkout flow: cart value, item count, payment method. For onboarding: user role, company size, acquisition source. These turn "users dropped off at step 3" into "users with more than 5 items dropped off at step 3 at twice the rate — likely a UX issue specific to cart complexity."

---

## Validating Instrumentation Before Launch

Instrumentation bugs are often invisible at launch and catastrophic in retrospect. Validate before shipping:

- **Fire events manually**: go through the flow yourself and verify events appear in your analytics tool in real time
- **Check property values**: open the event in your analytics tool and confirm the properties are populated correctly
- **Test edge cases**: what happens if the user abandons mid-flow? Does the event still fire? Do any duplicate events fire?
- **Volume sanity check**: 48 hours after launch, compare event counts to known baselines (e.g., if 1,000 users viewed the page and conversion should be ~30%, are you seeing ~300 completion events?)

---

## Sub-topics

- Instrumentation spec template
- Event naming conventions
- Tracking audit checklist
- Common instrumentation bugs and how to catch them
