---
tags: [launch, cross-functional, checklist, readiness]
sources: [PM Foundations - Launch]
created: 2026-03-28
aliases: ["launch readiness means every function is prepared not just engineering"]
---

# Launch Readiness: Cross-Functional Checklist

Before launching, every function needs to be prepared. A launch is not just engineering shipping code—it's the entire organization supporting the feature.

## The Cross-Functional Launch Checklist

Use this checklist to track readiness across all functions. Customize per project, but these are the core categories.

### Engineering, Product & Design (EPD)

**Testing & Quality Assurance**
- [ ] QA sign-off: All critical and high-priority bugs fixed or documented
- [ ] Beta feedback addressed: Known issues prioritized/fixed/deferred
- [ ] Edge cases identified: What happens when X fails? (No internet, bad data, etc.)
- [ ] Performance tested: Load testing completed; P99 latency acceptable
- [ ] Data validation: Ensure data integrity (no corrupted records, missing fields)
- [ ] Rollback plan: Can we reverse if critical issue found? (tested)
- [ ] Deployment runbook: Step-by-step deployment instructions, rollback steps

**Monitoring & Observability**
- [ ] Dashboards deployed: Can we see feature usage, errors, performance in real-time?
- [ ] Alerts configured: Will we know immediately if something breaks?
- [ ] User behavior logging: Can we track adoption and usage patterns?
- [ ] Error tracking: Are errors visible in Sentry/DataDog/etc.?
- [ ] Database monitoring: Track queries, slow operations, capacity
- [ ] Infrastructure monitoring: CPU, memory, disk on servers running feature

**Documentation & Handoff**
- [ ] Engineering documentation: Code docs, architecture docs for future maintainers
- [ ] Runbook for support: What are common issues and how to debug?
- [ ] Known limitations documented: What doesn't work? Why? When will it be fixed?

### Marketing

**Launch Communications**
- [ ] Press release (if external): Final version approved by leadership
- [ ] Launch announcement (internal): Slack message, email, or all-hands
- [ ] Launch event (optional): Demo, webinar, or product tour
- [ ] Launch landing page (if applicable): Ready to drive traffic

**Customer-Facing Content**
- [ ] Feature description: Clear, 1-2 sentence summary, benefits not features
- [ ] Visual assets: Screenshots, GIFs, videos of the feature in action
- [ ] Use cases: 2-3 concrete examples of how customers use it
- [ ] Positioning: How does this compare to competitors? What's the unique value?

**Launch Timeline & Coordination**
- [ ] Launch date locked: Everyone agrees on the date
- [ ] Marketing timeline: Blog post, social media, ads (if applicable)
- [ ] PR strategy: Are we reaching out to press? When?
- [ ] Partner coordination: Any partners who need to know? (integrations, resellers)

### Sales

**Sales Enablement**
- [ ] Sales materials updated: Pitch deck, one-pagers
- [ ] Sales training: Have salespeople used the feature? Do they understand positioning?
- [ ] Competitive positioning: How do we position against competitors?
- [ ] Objection handling: What will customers ask? How do we answer?
- [ ] Demo scripts: Can sales demo the feature in 2-3 minutes?

**Customer Communication**
- [ ] Early access program: Are there customers who should see it first?
- [ ] Customer feedback channel: How do we collect feedback post-launch?
- [ ] Customer success coordination: Are large accounts being notified early?
- [ ] Feedback routing: Where do feature requests/complaints go? (Slack channel? email?)

### Customer Service / Support

**Support Readiness**
- [ ] FAQ written: Answers to common questions users will ask
- [ ] Help articles/docs: Knowledge base articles, tutorials
- [ ] Video tutorials (optional): Walkthroughs for complex features
- [ ] Support training: Have support reps used the feature? Do they know how to help?
- [ ] Escalation path: If a customer's issue isn't covered, who do they talk to?

**Support Tooling**
- [ ] Help widget updated: Support docs are searchable in product
- [ ] Chat/email templates: Standard responses for common questions
- [ ] Tracking: How do we track support requests? (Zendesk, Jira, etc.)
- [ ] Metrics: How do we measure support load? (tickets, resolution time, CSAT)

### General & Administration (G&A)

**Legal & Compliance**
- [ ] Legal review: Terms of service, privacy policy updates (if needed)
- [ ] Data handling: Compliant with GDPR, CCPA, other regulations?
- [ ] Accessibility: ADA/WCAG compliant (if applicable)
- [ ] Security review: Any new security risks? Penetration testing?

**Finance**
- [ ] Pricing strategy: If this is a paid feature, pricing locked
- [ ] Revenue impact: How does this affect monetization? Forecasts updated?
- [ ] Cost impact: Infrastructure costs estimated?
- [ ] Budget approved: Any special costs? Budget secured?

**Communications & Company Alignment**
- [ ] Executive alignment: Leadership knows the launch date and plan
- [ ] All-hands briefing: Company understands why this matters
- [ ] Customer success briefing: Account managers understand positioning
- [ ] Public/investor positioning: If public company, have we updated guidance?

### Third-Party Dependencies

**Platform & External APIs**
- [ ] API stability: Third-party APIs are performing well (test in staging)
- [ ] Rate limits: Are we hitting rate limits? Can we handle expected load?
- [ ] Documentation: Third-party docs are clear; no surprises during implementation
- [ ] Support contacts: Do we have a contact at the third party if something breaks?

**Partner Integration**
- [ ] Partner sign-off: Have partners reviewed the integration?
- [ ] Partner training: Do partners understand how to use/support this?
- [ ] Partner communication: When are partners being told? How?
- [ ] SLA/contracts: Any new agreements needed? Signed?

---

## Launch Readiness Process

### Customize the Checklist

**By feature complexity:**
- **Simple feature:** 30-40% of checklist applies
- **Medium feature:** 70-80% of checklist applies
- **Complex feature or new product:** 100% of checklist applies

**By function:**
- Marketing-heavy launch: Expand marketing section
- Partner integration: Expand third-party section
- Regulatory feature: Expand G&A section

**Red flag:** If you're skipping entire sections, you're risking a bad launch.

### Identify Individuals Early

For each checklist item, assign an owner **3-4 weeks before launch**.

Example:
```
EPD — Dashboards deployed
Owner: Sarah (Data Engineer)
Target: 2 weeks before GA
Status: In Progress (dashboard skeleton built, working on error tracking)
```

### Confirm Deadlines

Create a launch readiness timeline:

**4 weeks before GA:**
- Checklist created
- Owners assigned for each item
- Dependencies identified
- First status review (40% complete expected)

**2 weeks before GA:**
- Second status review (80% complete expected)
- Blockers escalated
- Any items at risk get attention
- Dry run: staging environment complete, full test of process

**1 week before GA:**
- Final status review (100% on critical path items, 90%+ overall)
- Deployment runbook reviewed and rehearsed
- Support team trained and ready
- Launch plan finalized

**Day before GA:**
- Final checklist review (all items complete or accepted risk)
- Deployment plan confirmed
- Everyone knows their role
- Monitoring and alerts tested

**GA Day:**
- Deploy during low-traffic window (if possible)
- Have war room available (Slack channel, video call)
- Monitor actively (first hour, then every 15 min)
- Communicate status to stakeholders

### Regular QA: Status Review Cadence

**Weekly launch readiness meetings (starting 4 weeks out):**
- Duration: 30 minutes
- Attendees: PM (facilitator), function leads (or their representatives)
- Format:
  - 2 min: Quick status (track on a shared doc or tool)
  - 20 min: Deep dive on items at risk (not all items, just the worrisome ones)
  - 5 min: Blockers and escalations
  - 3 min: Confirm next week's status

**Owner responsibilities:**
- Update status before meeting (not during)
- Escalate blockers proactively (don't wait for the meeting)
- Flag dependencies that might slip

**PM responsibilities:**
- Facilitate meetings
- Escalate items at risk to leadership
- Make tradeoff decisions if something can't be done
- Coordinate function leads if there are dependencies

---

## Handling Misalignment: What If Someone Isn't Ready?

**Scenario:** Marketing says they need 3 more weeks to prepare; engineering says the feature is ready to go today.

**Options:**
1. **Delay launch:** Everyone waits for marketing (loses momentum)
2. **Quiet launch:** Ship to small audience while marketing prepares (partial rollout extended)
3. **Staged approach:** Engineering ships, marketing ramps up over time
4. **Split launch:** Some features go out on time; marketing-heavy features wait

**Process:**
1. Call it out immediately ("Marketing and engineering have different timelines")
2. Understand why ("Marketing wants a press release and blog post before launch")
3. Evaluate options with leadership
4. Make a decision
5. Document it

**Key principle:** Don't launch with a function unprepared. It always backfires. But don't delay everything for one function either. Find a middle ground.

---

## Launch Day Runbook

### Before You Deploy

**Deployment freeze window:**
- [ ] Confirmed: No other deployments happening during your window
- [ ] Confirmed: Support team is available and trained
- [ ] Confirmed: Monitoring dashboards are live
- [ ] Confirmed: Rollback plan is tested
- [ ] Confirmed: Key stakeholders know the plan and timeline

### During Deployment (First Hour)

**Monitoring checklist:**
- [ ] Error rate normal (< 0.01%)
- [ ] Latency normal (no spike in response time)
- [ ] Database performance normal (no new slow queries)
- [ ] No unexpected database growth
- [ ] Infrastructure health normal (CPU, memory, disk)

**Communication:**
- [ ] Every 15 min: Slack status message (Green / Yellow / Red)
- [ ] Any unexpected issue: Immediate escalation to on-call
- [ ] If rollback needed: Execute in < 5 min

### During Launch (First 24 Hours)

**Monitoring checklist:**
- [ ] Error rates stay low
- [ ] No data corruption
- [ ] Support tickets trending normal (not spiking)
- [ ] Feature adoption tracking correctly
- [ ] Performance remains stable

**Communication:**
- [ ] Daily status to stakeholders (morning + EOD)
- [ ] Any issues: Escalate immediately
- [ ] Customer feedback: Route to product/engineering

### Post-Launch (First Week)

**Ongoing monitoring:**
- [ ] Daily metrics review (adoption, retention, errors)
- [ ] Daily support ticket review (patterns? volume?)
- [ ] Address critical bugs immediately
- [ ] Plan iteration for issues that aren't critical
- [ ] Stakeholder updates (weekly)

---

## Cross-References

- [[staging-releases]] — How to use staging (alpha/beta/partial rollout) before GA
- [[tars-evaluation]] — Measuring feature success post-launch

## Related

→ [[knowledge/graph/product-craft/_moc-product-craft|Product Craft]]
