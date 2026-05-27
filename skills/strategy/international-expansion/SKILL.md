---
name: international-expansion
description: |
  International expansion decision playbook — structured research, UX risk assessment, decision circles, rollout planning, and learnings for the global playbook.
  TRIGGERS: When evaluating entry into a new market or locale, planning localization, or deciding between local fork vs global defaults.
topic: strategy
subtopic: expansion
output: Expansion playbook with research plan, UX risks, decision framework, rollout plan, and global playbook learnings
kb-source: PM-Knowledge-Base/01-Strategy/product-strategy-map.md
---

# International Expansion — Decision Playbook

> **One-liner**: Structured playbook for evaluating and executing entry into a new locale — forces research before decisions.

---
## When to Use
- Evaluating whether to launch in a new market or region
- Planning localization of an existing product
- Deciding between local fork vs. global defaults vs. do nothing
- Post-expansion: documenting learnings for the global playbook

---
## Required Inputs
- **Target locale:** Market, language, regulatory environment
- **Current product state:** What works globally, what's locale-specific
- **Research available:** Local user interviews, telemetry, competitor data
- **Constraints:** Legal, technical, resourcing, timeline

---
## The Framework

### 1. Research Plan
- Local user interviews (minimum 5-10 representative users)
- Telemetry analysis: existing users from target locale
- Alpha testing with local employees (if available)
- Competitive landscape in target market
- Regulatory and compliance requirements

### 2. UX Risk Assessment
| Risk Area | Key Questions |
|-----------|--------------|
| **Input methods** | Keyboard layouts, IME, RTL support needed? |
| **Cultural norms** | Colors, imagery, humor, formality expectations? |
| **Payment** | Local payment methods, currency, pricing sensitivity? |
| **Legal** | Data residency, consent, local regulations? |
| **Content** | Translation quality, local idioms, measurement units? |

### 3. Decision Framework

| Option | When to Choose |
|--------|---------------|
| **Do nothing** | Market too small, regulatory cost too high, product unfit |
| **Global defaults + toggles** | Core product works; minor adaptations needed |
| **Local fork** | Fundamental UX or business model differences |

Use decision circles: who informs, who recommends, who decides.

### 4. Rollout Plan
- Phased: Alpha (internal) → Beta (limited) → GA
- Metrics: adoption, retention, revenue per locale vs. baseline
- Kill criteria: what would make you pull back

### 5. Global Playbook Learnings
After each expansion, document:
- What was locale-specific vs. universal
- What you'd do differently next time
- Patterns that apply to future expansions

---
## Output Conventions
- Mark all locale assumptions with ▲ (especially regulatory)
- Include confidence level: High / Medium / Low
- End with: Risks, Open Questions, Next 2 Actions

---
## Cross-References
- [[product-strategy-map]] — strategy map for the expanded market
- [[competitive-analysis]] — local competitive landscape
- [[customer-conversation]] — user research in new locale
- [[staging-releases]] — phased rollout mechanics
