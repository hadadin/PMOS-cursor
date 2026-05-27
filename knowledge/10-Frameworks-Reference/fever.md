---
tags: [frameworks, feature-development, product-process, decision-gates, validation]
sources: [Reforge Frameworks]
aliases: ["FEVER is five stages from feature discovery through rollout that kill bad ideas early"]
---

# FEVER: Feature Development and Validation Framework

## Overview
FEVER (Feature discovery, Evaluation, Validation, Execution, Rollout) is a five-stage framework for taking an idea from concept through launch. It ensures you validate assumptions at each stage before committing significant effort.

**Core Purpose**: Structured validation at each stage to kill bad ideas early and accelerate good ones.

---

## The Five Stages

### Stage 1: Feature Discovery
**Question:** Is this worth pursuing at all?

**Goals:**
- Validate that a real problem exists (not assumed)
- Validate that the target users actually want a solution
- Validate market fit and competitive advantage
- Validate strategic alignment with company goals
- Understand stickiness potential (will users keep using it?)
- Confirm measurability (can we define success?)

**Validation methods:**

#### 1.1 Problem Validation
Does the problem actually exist? Is it big enough to solve?

**Activities:**
- Interview 5-10 target users about their workflows
- Ask: "How do you currently solve this? What's frustrating about it?"
- Measure frequency: "How often does this happen?"
- Measure impact: "How much time/money does it cost you?"

**Decision criteria:**
- At least 3 out of 5 users mention this problem unprompted
- Problem occurs at least weekly (daily for consumer)
- Problem costs > $X per user per year (or > Y hours of time)

**Red flags:**
- Users don't understand the problem when explained
- They've learned to live with the problem (low urgency)
- They don't prioritize this over other needs

#### 1.2 Need Validation
Would users actually want the solution we're thinking of?

**Activities:**
- Show low-fidelity mockups or describe the solution
- Ask: "Would this solve your problem? Would you use it?"
- Probe: "What would need to change for you to adopt this?"
- Measure willingness: "How much would you pay?" or "How likely to use? (0-10)"

**Decision criteria:**
- 6+ out of 10 users rate solution 7+/10 likelihood to use
- At least 2 out of 5 users mention specific willingness to pay
- Users can articulate how they'd use it in their workflow

**Red flags:**
- Users say "It's nice to have" (low priority)
- Users have concerns you can't address
- No clear mental model of how they'd use it

#### 1.3 Market Fit & Competitive Advantage
Is there a market? Are we building something differentiated?

**Activities:**
- Competitive analysis: Who else is solving this? How?
- TAM (Total Addressable Market): How many potential users are there?
- Positioning: What's our unique advantage?

**Decision criteria:**
- TAM > $XXM annually or > Y million users
- Clear differentiation vs competitors (not just faster/cheaper clone)
- Feature aligns with company strategy and strengths

**Red flags:**
- Huge competitor already dominates (unless we have clear advantage)
- TAM is small (nice-to-have for niche)
- No clear differentiation from existing solutions

#### 1.4 Strategic Alignment
Does this fit our product vision and roadmap?

**Activities:**
- Does this feature pull us closer to our 5-year vision?
- Does it attract the customer profile we want?
- Does it block or enable other roadmap items?

**Decision criteria:**
- Feature moves us toward vision
- Brings in ideal customer profile or deepens moat
- Doesn't conflict with higher priorities

**Red flags:**
- Feature seems random vs our vision
- Attracts customer segment we're trying to avoid
- Blocks a higher-priority initiative

#### 1.5 Stickiness Potential
Will users keep using this after initial novelty wears off?

**Activities:**
- Is this solving a recurring problem (weekly, daily)?
- Will it become a habit?
- Does it deliver value on repeat use, or one-time value?

**Decision criteria:**
- Users will engage at least weekly
- Repeated use delivers compounding value
- Difficulty of uninstalling/not using it is high

**Red flags:**
- One-time value (novelty wears off)
- Low frequency of use
- Entrant cost high; switching cost low

#### 1.6 Measurability
Can we define and measure success?

**Activities:**
- What metric would we improve? (Retention? Engagement? Revenue?)
- How would we measure adoption?
- What's the baseline, target, and success threshold?

**Decision criteria:**
- At least one clear primary metric
- Baseline is defined
- Target lift is 5%+ (worth the effort)

**Red flags:**
- Can only measure "user satisfaction" (too soft)
- No clear business metric impact
- Success threshold is too ambitious (100%+ lift)

**Stage 1 Gate Decision:**
✓ **Go**: All validation criteria met. Proceed to Evaluation.
→ **Learn More**: Gaps in evidence. Run targeted research before next stage.
✗ **Kill**: Evidence shows low probability of success. Invest elsewhere.

---

### Stage 2: Evaluation
**Question:** Is this technically and operationally feasible?

**Goals:**
- Evaluate impact on existing product (will we break things?)
- Identify technical challenges and effort estimates
- Confirm effort is proportional to benefit
- Define UX/interaction model
- Establish KPIs and success criteria

**Validation methods:**

#### 2.1 Product Impact Analysis
Will this feature conflict with or degrade existing features?

**Activities:**
- Review feature dependencies
- Test against existing workflows (will users be confused?)
- Check for scope creep or technical debt introduction

**Decision criteria:**
- No conflicts with existing features
- Clear separation/integration points with existing product
- Enhancement, not disruption, of current flows

**Red flags:**
- Feature requires redesigning core UI/workflow
- Creates technical debt
- Will confuse existing users

#### 2.2 Technical Assessment
Is this technically feasible? What's the effort?

**Activities:**
- Engineering estimates (T-shirt sizing: S/M/L/XL)
- Risk assessment: Unknown unknowns?
- Infrastructure changes needed?
- Third-party dependencies or integrations?

**Decision criteria:**
- Effort is Small-to-Large (not "Enormous")
- Technical risks are understood and mitigatable
- Infrastructure can scale to projected usage
- No critical path dependencies

**Red flags:**
- Massive replatforming required
- New technology needs to be learned/built
- Multiple third-party APIs with unknown reliability
- "We've never done this before" + tight timeline

#### 2.3 Effort Estimation
What's required to ship this?

**Activities:**
- Break feature into components
- Engineering: development + testing time
- Design: mockups, flows, interactions
- QA: test cases, edge cases
- Launch: documentation, marketing, support training

**Decision criteria:**
- Total effort is proportional to expected benefit
- Resources are available in planned timeframe
- Effort doesn't displace higher-priority work

**Red flags:**
- Massive effort for small expected benefit
- Requires hiring or extended timeline
- Complexity suggests phased approach is better

#### 2.4 UX Integration
How does this feature fit into the existing experience?

**Activities:**
- Wireflows and interaction design
- Navigation: where does user discover this?
- New UI vs repurposed UI?
- First-time user education

**Decision criteria:**
- Clear entry points to feature in existing UI
- Doesn't overwhelm existing experience
- First-time-use is intuitive or well-guided

**Red flags:**
- Feature requires major UI redesign
- Navigation is buried or unclear
- First-time users won't understand

#### 2.5 KPI Definition
How will we measure success?

**Activities:**
- Primary KPI: Direct metric the feature is expected to move
- Secondary KPIs: Leading indicators and side effects to monitor
- Success threshold: What's an acceptable result?
- Guardrail metrics: What shouldn't degrade?

**Decision criteria:**
- Primary KPI is clear and measurable
- Baseline established (current state defined)
- Target set (realistic but ambitious)
- Guardrails defined (churn shouldn't increase, etc.)

**Red flags:**
- Metric is unmeasurable ("better UX")
- No clear connection between feature and metric
- Success threshold is undefined

**Stage 2 Gate Decision:**
✓ **Go**: Feasible, effort is justified, clear KPIs. Proceed to Validation.
→ **Redesign**: Too complex or high-effort. Descope and return to Evaluation.
✗ **Kill**: Not feasible or effort is unjustifiable. Invest in different feature.

---

### Stage 3: Validation
**Question:** Does this actually solve the problem we think it does?

**Goals:**
- Validate the solution with real users (not assumptions)
- Test that users actually understand the feature
- Identify unintended problems
- Assess user comprehension
- Compare against alternatives if needed
- Identify unforeseen roadblocks

**Validation methods:**

#### 3.1 Prototype Testing
Do users understand what we're building?

**Activities:**
- Create prototype (wireframe, clickable mock, or live alpha)
- Recruit 5-8 target users for testing
- Watch them use it; observe confusion points
- Ask: "What's this for? How would you use it?"

**Decision criteria:**
- 6+ out of 8 users understand the feature's purpose
- 5+ out of 8 can use it without instruction (or minimal instruction)
- No major confusion points
- Users see value ("This would help me")

**Red flags:**
- Users are confused about purpose
- Instructions needed to use core feature
- Users don't see how they'd use it
- Uses it, but in unexpected/unintended way

#### 3.2 Comprehension Testing
Do users understand the value?

**Activities:**
- After using prototype, ask: "What's this feature do?"
- Ask: "How would you use this in your workflow?"
- Ask: "Would this solve your [original problem]?"

**Decision criteria:**
- 7+ out of 8 can explain back the purpose in their own words
- 6+ out of 8 can articulate how they'd use it
- 5+ out of 8 confirm it solves their problem

**Red flags:**
- Users describe it differently than intended
- Users can't see where/when they'd use it
- Users don't think it solves the problem

#### 3.3 Alternatives Comparison
Is this better than existing solutions?

**Activities:**
- Show how users currently solve the problem
- Show your solution
- Ask: "Which would you prefer? Why?"
- Ask: "Would you switch from [current] to [solution]?"

**Decision criteria:**
- 6+ out of 8 prefer your solution
- 5+ out of 8 would switch/adopt
- Clear articulation of why it's better

**Red flags:**
- Users prefer current workaround
- No clear differentiation
- Only marginally better (not worth switching)

#### 3.4 Barrier & Roadblock Testing
What would prevent adoption?

**Activities:**
- Ask: "What would prevent you from using this?"
- Ask: "What would need to change for you to adopt this?"
- Ask: "What concerns do you have?"

**Decision criteria:**
- No insurmountable barriers
- Concerns are addressable in design/roadmap
- Users see clear value despite barriers

**Red flags:**
- Multiple users cite same barrier (e.g., "Doesn't integrate with [system we use]")
- Barriers are outside product scope (e.g., requires new process from organization)
- Users remain unconvinced despite addressing concerns

**Stage 3 Gate Decision:**
✓ **Go**: User validation passed. Feature solves problem. Proceed to Execution.
→ **Iterate**: Feedback shows need for design changes. Refine and re-test.
✗ **Kill**: Validation shows feature doesn't solve problem or has unforeseen blockers.

---

### Stage 4: Execution
**Question:** Can we build and ship this without breaking things?

**Goals:**
- Build the feature
- Ensure quality (no bugs, performance)
- Prepare organization for launch
- Document success metrics and measurement plan
- Create rollout strategy

**Validation methods:**

#### 4.1 Development Quality
Is the feature production-ready?

**Activities:**
- Code review and standards compliance
- Unit testing and integration testing
- Manual QA: happy path, edge cases, error states
- Performance testing: load times, scalability
- Security testing: data handling, permissions

**Decision criteria:**
- Passes all test cases
- Performance meets standards
- No security vulnerabilities
- Error handling is graceful

**Red flags:**
- Bugs in core functionality
- Performance issues at scale
- Data handling problems

#### 4.2 Launch Preparation
Is the organization ready to launch?

**Activities:**
- Documentation for users
- Support training
- Marketing/messaging prepared
- Monitoring and alerting set up
- Rollout plan defined

**Decision criteria:**
- Docs are clear and complete
- Support team trained
- Marketing aligned on messaging
- Monitoring in place

**Red flags:**
- Docs are incomplete or confusing
- Support team unprepared for questions
- Conflicting messaging to different audiences

#### 4.3 Success Metric Instrumentation
Can we measure success?

**Activities:**
- Events/logging implemented
- Dashboards created
- Baselines established
- Success thresholds defined in code/alerts

**Decision criteria:**
- All KPIs are instrumented
- Dashboards show real-time data
- Baselines are established
- Alerts fire when thresholds are missed

**Red flags:**
- Key events missing from instrumentation
- Dashboards not yet built
- Can't calculate baseline metrics

**Stage 4 Gate Decision:**
✓ **Launch**: Feature is production-ready, org is prepared, metrics are in place. Proceed to Rollout.
→ **Delay**: Blockers can be fixed. Fix and re-test before launch.
✗ **Revert**: Critical issues found. Plan to fix post-launch or cancel rollout.

---

### Stage 5: Rollout
**Question:** How do we release this safely and maximize adoption?

**Goals:**
- Roll out safely (minimize risk)
- Maximize adoption (users discover and use it)
- Monitor for problems
- Measure impact vs success criteria
- Plan iteration based on results

**Rollout strategy:**

#### 5.1 Phased Rollout
- **Canary (1-5%)**: Early roll-out to small slice of users. Monitor for crashes/errors.
- **Beta (10-25%)**: Roll out to larger group. Measure adoption and impact metrics.
- **General Availability (100%)**: Roll out to all users.

**Decision criteria at each phase:**
- Canary: No crashes, no error spikes, no data issues
- Beta: Adoption rate 20%+, impact metrics show promise, no major support issues
- GA: All KPIs on track, no blockers, org ready to support at scale

#### 5.2 Announcement Strategy
How do users learn about the feature?

**Tactics:**
- In-app banner or email
- Prominent UI changes/highlights
- Help documentation
- Community posts, webinars
- Sales team outreach (for enterprise)

**Decision criteria:**
- 30%+ of users are aware of feature within 1 week
- Awareness correlates with adoption rate

#### 5.3 Monitoring & Support
Are we catching issues early?

**Activities:**
- Daily monitoring of KPIs
- Support ticket review
- User feedback collection (surveys, interviews)
- Quick-fix deployment plan

**Decision criteria:**
- Issues identified within 24 hours
- Critical issues have rollback plan
- Support team can handle volume

#### 5.4 Results Analysis & Next Steps
Did the feature succeed?

**Activities:**
- Measure impact vs success criteria at 1 week, 1 month, 1 quarter
- Segment analysis: which users adopted? which didn't? why?
- Compare to predicted impact
- Identify optimization opportunities

**Decision criteria:**
- Primary KPI on track toward target
- Adoption rate meets expectations
- No unintended negative consequences
- Clear next actions

**Stage 5 Gate Decision:**
✓ **Success**: Feature hitting KPIs. Move to optimization/iteration.
→ **On Track**: Early signals good but metrics still ramping. Continue monitoring.
✗ **Problem**: Feature not moving KPIs. Investigate root cause and iterate.

---

## FEVER Decision Gates & Artifact

### Gate Checklist

```
🔵 DISCOVERY GATE
□ Problem is validated (3+ users mention)
□ Need is validated (6+/10 likelihood)
□ Market fit & competitive advantage clear
□ Strategic alignment confirmed
□ Stickiness potential is high
□ Measurability confirmed

→ DECISION: GO / LEARN MORE / KILL

🔵 EVALUATION GATE
□ Product impact analysis complete
□ Technical feasibility confirmed
□ Effort estimation complete
□ UX design is clear
□ KPIs and success criteria defined

→ DECISION: GO / REDESIGN / KILL

🔵 VALIDATION GATE
□ Prototype testing passed (6+/8 understand)
□ Comprehension testing passed
□ Alternatives comparison favorable
□ Barriers and roadblocks identified/addressable

→ DECISION: GO / ITERATE / KILL

🔵 EXECUTION GATE
□ Development quality passed QA
□ Launch preparation complete
□ Success metric instrumentation complete
□ Rollout plan defined

→ DECISION: LAUNCH / DELAY / REVERT

🔵 ROLLOUT GATE
□ Canary phase: No crashes or errors
□ Beta phase: Adoption 20%+, KPI promise shown
□ General availability: Ready for scale

→ DECISION: FULL ROLLOUT / ITERATE / PAUSE
```

---

## FEVER Template/Artifact

### Feature Brief (Stage 1-2)

```
# Feature: [Name]

## Discovery Validation
**Problem:** [User problem statement]
**User research:** [5+ interviews summary; % who mentioned problem]
**Need validation:** [Prototype testing; % likelihood to use]
**Market fit:** [TAM, competitive analysis]
**Strategic fit:** [How does this align with 5-year vision?]
**Stickiness:** [Recurring use? Habit formation?]
**Measurability:** [Primary KPI, baseline, target]

## Evaluation Summary
**Product impact:** [How does it integrate/change existing flows?]
**Technical effort:** [T-shirt size: S/M/L/XL]
**Design approach:** [Mockups, interaction model]
**Launch effort:** [Support training, docs, marketing]
**Success criteria:** [KPI targets, guardrails]

## Decision: [GO/LEARN MORE/KILL]
**Rationale:** [Why this decision?]
**Next steps:** [What needs to happen next?]
```

### Validation Report (Stage 3)

```
# Validation Report: [Feature]

## Prototype Testing (5-8 users)
**Findings:** [Summary of how users responded to prototype]
**Understanding rate:** [% who understood purpose]
**Usability:** [% who could use without instruction]
**Confusion points:** [Where did users get stuck?]

## Comprehension Testing
**Ability to articulate purpose:** [% accurate explanation]
**Use case identification:** [% could describe how they'd use it]
**Problem fit:** [% confirmed it solves original problem]

## Alternatives Comparison
**Competitive advantage:** [Why is our solution better?]
**Switch likelihood:** [% would switch from current solution]
**Key differentiators:** [What makes us better?]

## Barriers & Roadblocks
**Major barriers:** [What prevents adoption?]
**Addressable?:** [Yes/No; how?]
**Unaddressable barriers:** [What's outside scope?]

## Decision: [GO/ITERATE/KILL]
**Rationale:** [Why this decision?]
**Iteration plan (if applicable):** [What to change?]
```

### Launch Report (Stage 5)

```
# Launch Report: [Feature]

## Rollout Progress
**Canary (5%):** [Date, results, issues]
**Beta (25%):** [Date, results, adoption rate, KPI progress]
**GA (100%):** [Date, results, adoption vs target]

## KPI Performance
**Primary KPI:** [Target: X%, Actual: Y%]
**Secondary metrics:** [List with current status]
**Guardrail metrics:** [Confirm no degradation]

## Segment Analysis
**High adoption segments:** [Which users adopted most? Why?]
**Low adoption segments:** [Which users didn't adopt? Why?]
**Unexpected usage patterns:** [How are users using it differently?]

## Support & Issues
**Top support tickets:** [Common questions/issues]
**Critical bugs:** [Severity, fix status]
**User feedback:** [Common requests, complaints, praise]

## Next Steps
**Optimization opportunities:** [Based on usage patterns]
**Iteration priorities:** [What to improve next?]
**Long-term roadmap:** [How does this fit future work?]
```

---

## Cross-References
[[opportunity-validation]] — Deep-dive user research methods for Stage 1
[[tars-evaluation]] — Post-launch evaluation framework (Stage 5 deep-dive)
[[instrumentation]] — How to instrument KPIs and success metrics (Stage 4-5)
[[experimentation]] — A/B testing during Rollout (Stage 5)

## Related
→ [[knowledge/graph/product-craft/_moc-product-craft|Product Craft]]

