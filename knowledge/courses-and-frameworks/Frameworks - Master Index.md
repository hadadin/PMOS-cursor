# Frameworks — Master Index

All actionable PM frameworks in one place.

Note: The Prompts/ folder contains AI-prompt versions of many of these frameworks. Use this index for study and reference; use Prompts/ to activate them in AI sessions.

Back to: [[Knowledge Hub]]

---

## Feature Evaluation and Adoption

### TARS — Target, Adoption, Retention, Satisfaction

The core post-launch evaluation framework. Run TARS on any shipped feature to answer: is it reaching the right audience, are they using it, are they coming back, and are they satisfied?

Steps: Qualitative Feature Map → Target Size → Adoption Rate → Retention Curve → Satisfaction Score

Corresponding prompt: Prompts/Feature evaluation (TARS)

---

### Feature Adoption (TARS + Launch)

Combined launch-planning and TARS framework. Use when planning how to drive adoption from day one, not just measuring it after.

---

### FEVER — Focus, Evidence, Vision, Execution, Review

Structured framework for taking a feature from idea to shipped product. Good for PRD-level thinking and alignment across design, engineering, and product.

Includes worked example: FEVER applied to a Reaction Widget.

---

## Activation and Retention

### Four Activation Fits

The four things a user must believe to activate:
- Audience Fit — "Is this product for me?"
- Promise Fit — "Will it deliver on what I need?"
- Intent Fit — "Do I need this now?" (candy vs painkiller)
- Knowledge Fit — "Do I know how to use it?"

Diagnose which fit is failing, then fix that one specifically. Do not treat all activation problems the same way.

---

### PNIP Pyramid — Product, Notifications, Incentives, People

Layered activation strategy. Product is highest leverage. Stack in order — do not jump to incentives before optimizing the product experience.

Forcefulness spectrum: low (product-native) to high (people-driven). Match forcefulness to user need and product maturity.

Corresponding prompt: Prompts/PNIP Pyramid — Activation Improvement Plan

---

### Retention Metric Definition

How to choose the right retention metric. Criteria: ties to natural use frequency, reflects the core value exchange, is durable over time.

Common mistakes: using DAU without defining "active," using session count when sessions are not the meaningful unit.

---

### Increase User Motivation

Psychology-based tactics to increase motivation to return. Pairs with PNIP and Four Activation Fits.

---

### Single Loop Quantitative Model

Build a quantitative model of a single growth loop. Start here before building a full compound growth model. Forces explicit assumptions about conversion rates and loop speed.

See also: [[Growth Series]] (Growth Models section)

---

## Opportunity Validation

### Intro to Opportunity Validation

When and how to validate before committing to build. The case for validation investment and how to size it proportionally to feature scope.

---

### Feature Validation

Four-step process:
1. Manager Briefing — context and alignment
2. User Interviews — behavior-focused, unbiased
3. Synthesis — patterns over individual quotes
4. Business Value Refinement — update estimates with findings

Corresponding prompt: Prompts/Feature Validation

---

### OST — Opportunity Solution Tree

Map desired outcomes → opportunities → solutions → experiments. Prevents solution-first thinking by anchoring every solution to an opportunity and every opportunity to an outcome.

Corresponding prompt: Prompts/Opportunity solution tree

---

## Roadmaps and Delivery

### Create Product Roadmaps

Outcome-oriented roadmap framework. Covers prioritization criteria, stakeholder alignment, and how to communicate tradeoffs transparently.

Corresponding prompt: Prompts/Create Product Roadmaps

---

### Estimating Effort — WBS, Complexity, Effort

Work Breakdown Structure decomposition → complexity assessment → effort estimate. Reduces anchoring bias and surfaces hidden dependencies.

---

### Defining Use Case

Problem → Persona → Alternatives → Why Now. The four elements of a well-defined use case. Use before writing a spec.

---

### Onboarding Framework

Maps states in an onboarding flow and what action to drive in each. Separates "table stakes" states from "activation" states.

---

## Research and Interviews

### Conduct User Interviews to Validate Features

Step-by-step guide for validation interviews. Covers question design, avoiding leading questions, managing the conversation, and synthesis.

Corresponding prompt: Prompts/User Interviews to Validate New Features

---

## Monetization

### Monetization Model

Product-Market Fit → Model-Market Fit → Model-Channel Fit. Framework for evaluating and iterating on monetization design.

---

## Growth

### New Growth Role

Defines the modern growth PM role and how to structure a growth function relative to core product.

---

## Gamification

### Octalysis Framework

Yu-kai Chou's 8 core drives: Epic Meaning, Accomplishment, Empowerment, Ownership, Social Influence, Scarcity, Unpredictability, Avoidance. Use to evaluate and design behavioral mechanics.

Corresponding prompt: Prompts/Gamification (Octalysis)

---

## Framework Selection Guide

| Situation | Framework |
|-----------|-----------|
| Feature shipped — now evaluate it | TARS |
| Users not activating | Four Activation Fits + PNIP Pyramid |
| Which retention metric to use | Retention Metric Definition |
| Should we build this? | Feature Validation + OST |
| Building a roadmap | Create Product Roadmaps |
| Estimating sprint capacity | Estimating Effort |
| Designing user interviews | Conduct User Interviews |
| Building a growth model | Single Loop Quant Model |
| Improving monetization | Monetization Model |
| Improving onboarding | Onboarding Framework |
| Adding gamification mechanics | Octalysis |

---

## Prompts Overlap Reference

| Framework | Has Prompt in Prompts/ |
|-----------|----------------------|
| TARS | Yes |
| PNIP Pyramid | Yes |
| Product Roadmaps | Yes |
| Feature Validation | Yes |
| OST | Yes |
| User Interviews | Yes |
| Gamification | Yes |
| FEVER | No — use framework file directly |
| Retention Metric | No — use framework file directly |
| Estimating Effort | No — use framework file directly |
