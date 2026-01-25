# Personalized Academic Pages – Product Requirements Document (PRD)

**Author:** Warda Rashid  
**Date:** January 2026  
**Version:** v0.1  

---

## Short Pitch
A personalized academic website built on the Academic Pages framework, designed to balance academic credibility with playful self-expression. The site introduces a custom feminine UI theme, a personalized hero landing experience, an accessible multi-format CV (text, visual, and audio), and interactive papers and projects pages—positioning the author as both a serious researcher and a creative, inclusive thinker.

**Base Framework:** https://academicpages.github.io  
**Source Repository:** https://github.com/academicpages/academicpages.github.io

---

# 1. Core Context

## Problem
Most academic personal websites are visually rigid, template-driven, and optimized for information density rather than engagement. They rely heavily on static PDFs, provide limited accessibility beyond minimum compliance, and fail to communicate the researcher’s personality or values—leaving reviewers with credentials but little human context.

## Solution
Extend the Academic Pages framework with:
- A playful, feminine custom theme alongside light/dark modes
- A personalized hero landing page
- A multi-format accessible CV (text, graphic, audio)
- Interactive papers and projects pages

This preserves academic rigor while improving memorability, inclusivity, and engagement.

## Target Users
**Primary:** Professors, advisors, grant and PhD reviewers  
**Secondary:** Students and academic collaborators

## Primary Use Cases
- Rapid evaluation of academic profile and research focus
- Accessible CV review without PDFs
- Interactive exploration of papers and projects
- Multimodal access for accessibility needs
- Personal academic self-expression

## North-Star Metric
Meaningful academic engagement, measured via time on key sections (Hero, CV, Papers, Projects) and qualitative feedback from reviewers and collaborators.

## Non-Goals
- Replacing Academic Pages entirely
- General-purpose website builder
- Social or community features
- SEO optimization for mass audiences
- Over-decoration that harms readability or credibility

---

# 2. UX Foundations

## Personas
**Academic Evaluator:** Needs fast clarity, credibility, and context beyond publications.  
**Student/Collaborator:** Wants approachable explanations of work and fit assessment.

## Key Insights
- Expressiveness and credibility are not mutually exclusive
- Accessibility benefits all users
- Layered information beats dense static content

## Experience Principles
- Expressive but serious
- Accessible by design
- Clarity over density
- Human-centered academia
- Personalized, not generic

## Accessibility Requirements
- WCAG-compliant contrast and semantics
- Keyboard navigability
- Screen-reader friendly text CV
- Audio CV with transcript

## High-Level Journey
Landing → Exploration → Evaluation → Engagement

---

# 3. Scope & Priorities

## MVP (V1) Goals
- Custom playful theme (Light/Dark/Playful)
- Personalized hero landing page
- Multi-format CV hub
- Interactive papers page
- Interactive projects page

## Out of Scope
- CMS or admin UI
- User accounts or comments
- Heavy animations
- Native mobile apps

## Assumptions
- Static site (Jekyll + GitHub Pages)
- Single author
- Pre-recorded audio CV

## Risks
- Accessibility regressions from custom themes
- Jekyll interactivity limits

---

# 4. Tech Overview

## Frontend
- Jekyll + Liquid
- SCSS + CSS variables
- Vanilla JavaScript (progressive enhancement)

## Backend
- None (static)

## Content Model
- Markdown + YAML front matter
- Jekyll collections for papers and projects

## Audio CV
- Embedded HTML audio player
- Transcript provided

## Deployment
- GitHub Pages

---

# 5. Feature Modules

## Theme System (P0)
Supports Light, Dark, and Playful themes with persistent user preference and accessible contrast.

## Hero Landing Page (P0)
Personalized introduction with clear CTAs to CV, Papers, and Projects.

## CV Hub (P0)
Text, graphic, and audio CV formats accessible within two clicks from home.

## Interactive Papers (P0)
Filterable, sortable paper list with summaries and links.

## Interactive Projects (P0)
Project cards with roles, outcomes, visuals, and detail views.

## Navigation & IA (P0)
Clear global navigation and accessible mobile menu.

## Accessibility QA (P0)
Documented checklist and baseline compliance across all themes.

---

*This PRD is intentionally scoped for V1 and designed for future extension without refactoring core architecture.*

