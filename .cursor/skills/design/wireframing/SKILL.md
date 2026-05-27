---
name: wireframing
description: |
  Master wireframing fundamentals from the Uxcel course. Plan fidelity progression (low → medium → high), text strategy, wireflows, annotations, mobile/responsive patterns, and developer handoff. Includes 14 frameworks for all wireframing scenarios.
  TRIGGERS: Creating wireframes, planning fidelity, wireframing strategy, text in wireframes, wireflows, mobile wireframes, responsive design, developer handoff specs, wireframe testing
topic: design
subtopic: wireframing
output: Wireframing foundations brief, fidelity plan, annotated wireframes, handoff specs
kb-source: Wireframing course - 14 frameworks from Uxcel, PM-Knowledge-Base/03-Design/journey-maps-blueprints.md
---

# Wireframing

> **One-liner**: Wireframing is low-cost exploration that validates information architecture, interaction patterns, and flow before high-fidelity design.

---

## When to Use

- After [[iterative-convergence]] to plan wireframing approach before full design
- Starting low-fidelity exploration (Sketches, simple boxes)
- Transitioning between fidelity levels (Low → Medium → High)
- Planning text/copy requirements across screens
- Documenting flows and interaction patterns for team
- Creating developer handoff specifications

---

## Required Inputs

- **Problem to solve** (From [[constrained-divergence]])
- **Solution concept** (From [[iterative-convergence]])
- **Target platforms** (iOS, Android, web, responsive)
- **Key flows** (Primary, secondary, edge cases)
- **Timeline** (How many weeks for wireframing?)
- **Team** (Who's reviewing? Who's building after?)

---

## The Framework: 14 Wireframing Approaches

### Approach 1: Wireframing Foundations & Fidelity

**Use when:** Kicking off wireframing phase for a feature

**Output:**

#### Goals & Scope
- Problems to solve
- Primary users
- Constraints (brand, perf, legal)

#### Fidelity Plan

**Low-fi (Purpose → Deliverables → Exit Criteria)**
- Quick structure, B/W boxes/lines, placeholder copy
- Purpose: Explore information architecture, test flows
- Deliverables: Sketches, rough wireframes, flow diagrams
- Exit criteria: Confirm layout makes sense, no major changes needed before mid-fi

**Mid-fi (Purpose → Deliverables → Exit Criteria)**
- Grayscale hierarchy, realistic text, refined layouts
- Purpose: Validate interactions, test with users
- Deliverables: Grayscale wireframes, annotated flows, interaction specs
- Exit criteria: User testing shows 70%+ understand the flow, ready for high-fi

**High-fi (Purpose → Deliverables → Exit Criteria)**
- Near-final visuals, color/branding where needed
- Purpose: Final design before handoff to engineering
- Deliverables: Final mocks, component specs, developer handoff
- Exit criteria: Design system compliance, accessibility check complete, engineering ready to build

#### Dummy Content Policy
- When allowed: Only for non-critical placeholder copy
- Plan to replace: Every piece of dummy content needs a replacement date
- Content ownership: Who's responsible for real copy?

#### Wireframes vs Prototypes
- Static layout suffices when: Testing information architecture, layout, navigation
- Interactive prototype needed when: Testing complex interactions, transitions, state changes, user mental models

---

### Approach 2: Text Strategy (Copy, Truncation, Localization)

**Use when:** Planning how text/copy will work across wireframes

**Output:**

#### Text Blocks Inventory
- Headlines: All headline types (H1, H2, H3)
- Body text: Description, labels, helper text
- Buttons & CTAs: Primary, secondary, destructive
- Tooltips & hints: Contextual help, error messages

#### Content Approach
- Use realistic copy early (Not "Lorem ipsum")
- Character counts for critical elements
- Consider translation expansion (Some languages take 30%+ more space)

#### Wrapping & Truncation Rules
**Headlines:**
- Use ellipsis (…) when truncated
- Ensure ≥4 visible characters before truncation
- Preferred truncation point: After word boundary

**Body text:**
- Expose overflow via "Show more" link
- Set max line length (50-75 characters readable)
- Plan for single-line vs multi-line in different contexts

**Breadcrumbs/URLs:**
- Prioritize truncation for long text
- Middle truncation often better than end: "Home / …Services / Billing" not "Home / Services / Billing …"

#### Responsive Typography
- Line length/height ranges by viewport
- Font size progression: Mobile 16px → Tablet 18px → Desktop 20px
- Line height: Maintain 1.4-1.6x for readability

#### Localization Plan
- RTL (Right-to-Left) language readiness
- Longer strings (German, French expand 20-30%)
- Date/currency/phone number formats
- Character sets (CJK languages need more space)

#### Edge Cases & Accessibility
- Empty states: What shows when no data?
- Overflow states: How do extra-long strings display?
- Error messages: Where do they appear? How highlighted?
- Alt text: All images need alt text in wireframes

---

### Approach 3: Wireflow Design (Task Flows, Flowcharts, Wireflows)

**Use when:** Documenting interactions and decisions across multiple screens

**Choose flow type with rationale:**

**Task Flow (Linear, natural-language steps)**
- Use for: Simple, linear processes (Sign up, checkout, wizard)
- Format: Numbered steps, plain language
- Example: "1. User enters email → 2. System validates → 3. User sees confirmation"

**Flowchart (Decisions + system processes)**
- Use for: Complex logic with branches
- Format: Diamond shapes for decisions, rectangles for actions
- Example: "Is email valid? → Yes: Show confirmation → No: Show error, retry"

**Wireflow (Minimal UI + arrows + annotations)**
- Use for: Showing actual screen transitions
- Format: Low-fi screens connected by arrows
- Example: Login screen → Dashboard (after auth) or Error screen (if failed)

**Simplified Wireflow (Symbolic screens)**
- Use for: High-level overview, executive view
- Format: Simple boxes representing screens, numbered arrows
- Fastest to create, useful for stakeholder alignment

#### Deliverables
- Flow diagram (Visual representation)
- Annotated mini-screens (Key states shown)
- Key screens & states (Start, end, success, error)
- Decisions & branches (All decision points explicit)
- Annotations for backend/system effects ("System sends email", "DB updates")
- Dynamic UI notes ("Button changes color when selected")

---

### Approach 4-5: Process & Collaboration (Omitted in atomic skills - covered in [[pm-designer-partnership]])

---

### Approach 6: Agile Integration (Wireframes + User Stories)

**Use when:** Creating sprint-ready wireframing package linked to user stories

**Output:**

- User Story & Acceptance Criteria
- Persona-based Journey Explanation (plain language)
- Process Flowchart (start, decisions, redirects)
- Multiple Wireframe Options (per screen) with constraints & rationale
- Competitor Scan (find inspiration, note T&C/privacy links)
- Polish Plan (replace lorem, tighten hierarchy; medium fidelity OK)
- Annotations & Sprint Checklist (7-item checklist)

---

### Approach 7: Wireframe Annotation & Documentation

**Use when:** Adding detailed notes to wireframes for team clarity

**Output:**

#### Numbered Markers & Color Coding
- 🟠 Content notes (tone, conditional content, character limits)
- 🔵 Functionality notes (states, navigation, results, loading)
- 🟢 Constraints (business, technical limits, approval gates)

#### Conditional Items
- Role/state-based visibility (Admin only, logged-out, mobile only)
- When shown/hidden transitions
- Default state if no data

#### Unrepresented Content
- Dropdown lists: What options appear?
- Pagination states: How many results shown? When is pagination hidden?
- Empty states: What message when no data?

#### Interactivity Definitions
- Tap/click → outcome (Button press → Modal opens)
- Visited link behavior (Color change? Checkmark?)
- Loading state duration and messaging

#### Fidelity-based Detail
- Low-fi: Only essential behaviors noted
- Mid-fi: Interactions, loading, empty states documented
- High-fi: All edge cases, animations, timings specified

---

### Approach 8: Mobile Wireframing

**Use when:** Planning wireframes specifically for mobile (iOS/Android)

**Output:**

#### Audience & Problems
- Top tasks on mobile (What's essential vs nice-to-have?)
- On-the-go usage patterns (Quick tasks? In-between? Waiting?)
- Device context (One-handed use? Small screen? Interrupted attention?)

#### User Flow
- Primary path (Happy path, minimal steps)
- Alternate paths (Error recovery, less common flows)
- Entry points (Deep links, notifications, search)

#### Core Screen Sketches
- Many concepts fast (6-8 rough sketches per screen type)
- Sketch multiple solutions for key screens
- Don't polish; focus on solving

#### Frame Setup
- Start with medium phone size (375px — iPhone standard)
- Safe areas (Account for notch, home indicator)
- Landscape consideration? (Usually not needed)

#### Layout via Boxes
- F-pattern (Top-left priority, then down, then right)
- Z-pattern (Diagonal for images, headlines)
- Prioritize top/left content (One-handed use)
- Avoid bottom CTAs (Hard to reach with thumb)

#### Native Patterns
- **iOS**: Tab bar (Bottom), navigation bar (Top), modal sheets
- **Android**: Drawer navigation (Slide from left), floating action button (FAB), system back button
- **Both**: Understand platform conventions, don't force web patterns

#### Real Content Pass
- Replace lorem ipsum with realistic content
- Test with long content (Does it break layout?)
- Prune unnecessary UI (Mobile = ruthless pruning)
- Add meaningful empty states

#### Scaling Check
- Small (320px): Minimal viable layout
- Medium (375px): Most users
- Large (414px+): Tablet-adjacent

#### Lightweight Testing
- 5 users, remote or in-person
- Observe: Can they complete key tasks?
- Ask: "What would you do next?"
- Iterate quickly (Same day or next session)

---

### Approach 9: Responsive Wireframing (Grids, Breakpoints, Zones)

**Use when:** Planning layout across multiple screen sizes (web/responsive)

**Output:**

#### Purpose & Content Priorities
- Mandatory sections (Always visible)
- Optional sections (Hidden on mobile)
- Hierarchy: What matters most at each viewport?

#### Target Breakpoints
- Mobile: ≤480px (Portrait phone)
- Tablet: 768px (Landscape tablet, iPad)
- Desktop: ≥1024px (Desktop, large screens)

#### Grid Strategy
- Mobile: 4-column grid (Flexible, simple)
- Tablet: 8-column grid (More flexibility)
- Desktop: 12-column grid (Standard web)
- Fluid grids: % widths, flexible spacing
- Flexible images: Scale proportionally, max-width: 100%

#### Media Query Plan
- Named breakpoints: $small, $tablet, $desktop
- Rules per breakpoint (Font size, spacing, visibility)
- Mobile-first vs desktop-first approach

#### Content Zones
- **Header**: Logo, nav, search
- **Hero**: Primary image/message (Optional on mobile)
- **Body**: Main content area
- **CTAs**: Call-to-action positioning
- **Footer**: Secondary links, legal, social

#### Key Screen Set
- Landing/Home (Entry point)
- Product/Detail (Main content)
- Checkout/Confirmation (Conversion)
- Error pages (Failure states)
- Empty states (No data scenarios)

---

### Approach 10: Industry Wireframing Patterns

**Use when:** Building for a specific industry with known patterns

**Choose industry** (Banking, Real estate, Ecommerce, Marketing site, Social media, Food delivery, Taxi, Music, Weather, etc.)

**Output per industry:**

#### Goals & Users
- What success looks like
- Who's using it (Persona)
- When/where they use it

#### Required Sections & UX Emphasis
- **Banking dashboard**: Accounts overview, transactions list, transfers, security
- **Real estate listing**: Property hero image, details, contact agent, map, reviews
- **Ecommerce**: Product grid, filters, product detail, cart, checkout
- **Food delivery**: Restaurant search, menu browse, order builder, tracking
- **Taxi/Rideshare**: Map view, pickup/dropoff inputs, ride options, driver info, tracking
- **Music app**: Playback controls, playlist browse, search, now playing, up next

#### Layout & Navigation Patterns
- Tab-based (Bottom tabs typical for mobile)
- Hamburger menu (Drawer navigation)
- Search-first (Ecommerce, taxi)
- Map-first (Rideshare, real estate)

#### Data/Content Rules
- Sample data usage (Real content early)
- Review/rating display (Stars, count, snippet)
- Filter/sort capabilities
- Pagination/infinite scroll

---

### Approach 11-12: Best Practices & Tools (Omitted in atomic skills - referenced in broader design guidance)

---

### Approach 13: Wireframe Testing Plan

**Use when:** Planning how to validate wireframes with users before full design

**Output:**

#### Methods
- Guerrilla tests (Quick, 2-3 users, hallway interviews)
- Interviews (Deep dives, understand "why")
- Observation (Watch users, don't direct them)
- Lab sessions (Moderated, controlled environment)
- Surveys (Scale, validate patterns)

#### Participants
- Small n for early tests (5-6 users sufficient to find issues)
- Representative of target user
- Mix of tech comfort levels

#### Scripts & Tasks
- Scenario: "Imagine you want to [task]. Walk me through."
- Observation: What do they try first? Where do they struggle?
- Think-aloud: "Talk me through what you're doing"

#### Success Criteria & Issue Prioritization
- Task completion rate: Can users find what they need?
- Time to completion: Is it fast enough?
- Error rate: How many mistakes?
- Confidence: Do users feel in control?

#### Iterate & Retest Cadence
- Test, synthesize, iterate (1 day turnaround)
- Retest after major changes (5 users sufficient)
- Continue until task completion ≥75%

---

### Approach 14: Developer Handoff & Specs

**Use when:** Preparing final wireframes and specs for engineering

**Output:**

#### Final Wireframes (with annotations)
- All screens included
- Every interaction documented
- Edge cases shown
- Annotations complete

#### Specs (spacing, interactions, states; design tokens if defined)
- Spacing: Margin/padding values, grid alignment
- Interactions: Click → action, state changes, transitions
- States: Default, hover, active, disabled, loading, error
- Design tokens: Colors, typography, sizing
- Responsive behavior: How does it adapt?

#### Open Questions & Assumptions
- What's still unclear?
- What dependencies exist?
- ▲ Assumptions documented

#### Change-log & Ownership
- Version history: What changed from last version?
- Who owns what?
- When was each section approved?

---

## Output Template

```markdown
# Wireframing Plan: [Feature Name]

## Approach: [Choose 1-14 from above]

## Goals & Scope
- Problems to solve: [...]
- Primary users: [...]
- Constraints: [...]

## Fidelity Plan

### Low-Fidelity
- Purpose: [Explore information architecture]
- Deliverables: [Sketches, rough wireframes]
- Exit criteria: [Layout makes sense, no major changes needed]
- Timeline: [X days]

### Mid-Fidelity
- Purpose: [Validate interactions, test with users]
- Deliverables: [Grayscale wireframes, annotated flows]
- Exit criteria: [User testing shows 70%+ understand flow]
- Timeline: [X days]

### High-Fidelity
- Purpose: [Final design before handoff]
- Deliverables: [Final mocks, component specs]
- Exit criteria: [Design system compliance, accessibility check]
- Timeline: [X days]

## Key Workflows to Wireframe
1. [Primary flow]
2. [Secondary flow]
3. [Error/edge case flow]

## Mobile vs Responsive Considerations
- Target platforms: [iOS / Android / Web / All]
- Key responsive breakpoints: [480px, 768px, 1024px]
- Mobile-specific patterns: [Bottom nav, FAB, etc.]

## Text & Content Strategy
- Text blocks inventory: [Headlines, body, buttons, tooltips]
- Character limits: [Critical elements with limits]
- Localization plan: [RTL support needed? Expected expansion %?]
- Empty states: [What shows when no data?]

## Wireflow Type
- [Task Flow / Flowchart / Wireflow / Simplified Wireflow]
- Why this type: [Rationale]

## Annotation Plan
- Color coding system: 🟠 Content, 🔵 Functionality, 🟢 Constraints
- What to annotate: [Conditional items, interactions, constraints]
- Who's annotating: [Designer, PM]

## Testing Plan
- Method: [Guerrilla / Interviews / Observation / Lab]
- Participants: [5-6 users, representative of target]
- Success criteria: [75%+ task completion, 70%+ understand flow]
- Timeline: [X days for testing + iteration]

## Developer Handoff
- Deliverables: [Final wireframes, specs, annotations]
- Specs included: [Spacing, interactions, states, tokens]
- Ownership: [Designer owns detailed specs, PM owns scope/requirements]

## Timeline
- Low-fi complete: [Date]
- User testing: [Date]
- Mid-fi complete: [Date]
- High-fi complete: [Date]
- Engineering handoff: [Date]

## Next Steps

1. [Step 1: Create low-fi sketches]
2. [Step 2: Conduct user testing]
3. [Step 3: Refine mid-fi wireframes]
4. [Step 4: Hand off to engineering]
```

---

## Visual Output

- **Wireframe set** (Low → Mid → High fidelity)
- **Wireflow diagram** — Visual representation of flows
- **Annotation guide** — Key for all markers used
- **Responsive grid layout** — Showing breakpoints
- **Handoff specs** — Spacing, interactions, states documented

---

## Output Conventions

- Mark assumptions with ▲
- Mark risks with ⚠
- Include references to design system
- Link to Figma files for each fidelity level
- Document all user testing feedback
- End with: Next 2 Actions + Open Questions
- Be specific about exit criteria for each fidelity level

---

## Tips

- Don't skip low-fi (Saves rework downstream)
- Use real content early (Dummy text hides problems)
- Test at each fidelity level (Different questions at different levels)
- Document edge cases in annotations (Don't leave to engineering guesses)
- Mobile-first thinking even for desktop-primary products
- Involve engineering early for technical feasibility check

---

## Related Skills

→ [[iterative-convergence]] — Wireframing comes after solution validation
→ [[prd]] — Detailed PRD references wireframes
→ [[journey-map]] — Journey maps inform which screens/flows to wireframe
→ [[service-blueprint]] — Blueprints reveal backstage requirements for UI states
