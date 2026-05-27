# Feature Launch

Module: [[PM Foundations/Module 4 - Launch]]
Course: [[PM Foundations]]

---

Operational guide for taking a feature from development-complete to value delivered and measured.

---

## Launch Readiness

Before releasing, confirm readiness across four dimensions:

**Product readiness**
- Acceptance criteria met and signed off
- Edge cases tested
- Rollback plan documented

**Instrumentation readiness**
- Tracking events fire correctly for the key actions you are measuring
- Dashboards built before launch, not after
- Baseline metrics captured (so you have a "before" to compare against)

**Support readiness**
- Support team briefed on what the feature does and what errors look like
- FAQ drafted
- Escalation path defined for critical bugs

**Stakeholder readiness**
- Dependent teams notified of ship date and what changes for them
- Launch communication drafted (internal announcement, release notes, customer-facing copy if applicable)

A feature that ships without instrumentation cannot be evaluated. That is the most common and most preventable launch failure.

---

## Staged Releases

Release to 100% of users only when you have confirmed the feature works and metrics are moving as expected.

Standard staging approach:
1. **Internal / dogfood** — release to your own team or internal users. Catches obvious breakage.
2. **1-5% canary** — release to a small percentage of real users. Monitor for error rates, latency, unexpected behavior.
3. **10-25% ramp** — if canary is clean, expand. Re-check metrics.
4. **Full rollout** — release to all users.

At each stage: define the threshold for proceeding vs. pausing. "Error rate below 0.5%" is a gate. "Looks okay" is not.

Staged releases require feature flags. If the feature cannot be toggled on/off independently, staging is not possible.

---

## Defining Success Before Launch

Success criteria must be defined before launch, not after.

For each feature, document:
- **Primary metric**: the one metric this feature is designed to move
- **Secondary metrics**: directional signals (should move, but not the primary test)
- **Guardrail metrics**: metrics that must not regress (e.g., load time, error rate, a downstream metric the feature should not harm)
- **Measurement window**: how long you will wait before evaluating (typically 2-4 weeks minimum for behavior change)

Success criteria defined after launch are reverse-engineered to fit the result. They are not useful.

---

## TARS Evaluation Framework

TARS is the structured approach for evaluating whether a feature delivered value after it has been live long enough to measure.

**T — Target**: What was the goal? What metric were you trying to move, and by how much?

**A — Actual**: What actually happened? What did the metric do?

**R — Reason**: Why did it move (or not move) that way? Diagnose the gap between target and actual.

**S — So What**: What does this mean for the next decision? Ship as-is, iterate, kill and replace, change the target?

TARS is not a blame framework — it is a learning framework. The output is a decision and a set of hypotheses to test next.

Common TARS outcomes:
- **Target met**: validate the assumption, apply the learning to the next feature
- **Target partially met**: identify the constraint (adoption lower than expected? value per user lower than expected?), design the iteration
- **Target missed**: diagnose root cause before deciding to iterate — was the problem the execution or the hypothesis?
- **Guardrail regressed**: deprioritize all other work, fix the regression first

---

## Post-Launch Communication

After evaluating performance, close the loop with stakeholders.

What to communicate:
- What shipped
- What the target was
- What actually happened
- What the next step is

This is not a performance review — it is a shared update that builds trust and demonstrates you are running a disciplined process. Stakeholders who get consistent, honest post-launch updates are more likely to fund the next investment.

---

## Sub-topics

- Launch readiness checklist
- Feature flag strategy for staged rollouts
- Writing pre-launch success criteria
- TARS evaluation template
- Post-launch stakeholder communication
