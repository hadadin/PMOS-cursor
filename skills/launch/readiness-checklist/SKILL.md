---
name: readiness-checklist
description: |
  Create a cross-functional launch readiness checklist covering all teams and functions.
  TRIGGERS: Use before any feature launch, when coordinating across teams for a release, or when building a launch runbook.
topic: launch
subtopic: launch
output: Cross-functional launch checklist with readiness criteria, runbook, and war room plan
kb-source: PM-Knowledge-Base/05-Launch-Iteration/launch-readiness.md
---

# Launch Readiness Checklist

> **One-liner**: Ensure every function is ready before you flip the switch — no surprises on launch day.

---

## When to Use

- Feature is approaching launch and multiple teams need to coordinate
- Building a runbook for a staged or high-risk release
- Need to confirm readiness across Eng, Marketing, Support, Legal, and partners

---

## Required Inputs

- Feature scope and launch date
- All impacted teams and functions
- Risk level (low/medium/high)
- Marketing and communication plans
- Third-party dependencies

---

## The Framework

### Readiness by Function

**Engineering / Product / Design**
- Feature complete and QA'd
- Feature flags configured
- Rollback plan documented and tested
- Performance testing passed
- Monitoring and alerting set up
- Analytics instrumentation verified

**Marketing**
- Launch messaging approved
- Channels and timing confirmed
- Landing pages / app store updates ready
- Retargeting and attribution configured

**Sales / Customer Success**
- Sales enablement materials ready
- CS trained on new feature / known issues
- FAQ and troubleshooting docs prepared

**Customer Support**
- Support scripts and macros updated
- Escalation paths defined
- Capacity plan for launch volume

**General & Administrative**
- Legal review complete
- Privacy / compliance sign-off
- Billing / pricing changes configured
- Security review passed

**Third-Party / Partners**
- Partner APIs tested in production
- SLAs confirmed
- Shared runbooks aligned
- POCs identified and available

### Launch Day Structure

1. **Go/No-Go checkpoint** — 24h before launch, all functions confirm readiness
2. **War room** — Dedicated channel, standup cadence, defined roles
3. **Rollout execution** — Follow staging plan (see staging-releases skill)
4. **Monitoring** — First 4h intensive, then 24h watch period
5. **Post-launch standup** — Day 1 review: metrics, issues, next steps

---

## Output Template

### Launch Readiness: [Feature Name] — Target: [Date]

**Go/No-Go Status**: 🟢 Ready / 🟡 Conditional / 🔴 Not Ready

| Function | Owner | Status | Blockers | Notes |
|----------|-------|--------|----------|-------|
| Eng/PD/Design | [Name] | 🟢/🟡/🔴 | [Any] | [Notes] |
| Marketing | [Name] | 🟢/🟡/🔴 | [Any] | [Notes] |
| Sales/CS | [Name] | 🟢/🟡/🔴 | [Any] | [Notes] |
| Support | [Name] | 🟢/🟡/🔴 | [Any] | [Notes] |
| G&A / Legal | [Name] | 🟢/🟡/🔴 | [Any] | [Notes] |
| Partners / 3P | [Name] | 🟢/🟡/🔴 | [Any] | [Notes] |

### Launch Day Runbook

| Time | Task | Owner | Success Outcome | Deadline |
|------|------|-------|-----------------|----------|
| T-24h | Go/No-Go call | PM | All functions green | [Time] |
| T-0 | Deploy / flip flag | Eng | Feature live for target % | [Time] |
| T+1h | First metrics check | Data | Dashboards showing data | [Time] |
| T+4h | Intensive monitoring review | PM + Eng | No critical issues | [Time] |
| T+24h | Day 1 standup | All | Status + next steps | [Time] |

### War Room Plan
- **Channel**: [Slack channel / meeting link]
- **Standup cadence**: [Every X hours on day 1]
- **Go/No-Go checkpoints**: [When and criteria]
- **Escalation**: [Who to call if things go wrong]

---

## Visual Output

Always produce a readiness status table by function and a launch day runbook timeline.

---

## Output Conventions

- Mark assumptions with ▲
- Mark risks with ⚠
- End with: Open Questions + Next 2 Actions
- Include confidence level (High / Medium / Low)
