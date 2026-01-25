# Accessibility Compliance Checklist

This document outlines WCAG 2.1 Level AA compliance for the Personalized Academic Pages website.

## Color Contrast (WCAG 2.1 Level AA)
- [x] All text meets 4.5:1 contrast ratio (normal text)
- [x] All UI components meet 3:1 contrast ratio
- [x] Light theme: Dark text (#2c1810, #1a2a42) on light backgrounds
- [x] Dark theme: Light text (#e6e6e6, #b0b0b0) on dark backgrounds
- [x] Playful theme: Accessible color pairs tested across variants
- [x] Focus indicators have sufficient contrast

## Keyboard Navigation (WCAG 2.1 Level A)
- [x] All interactive elements are keyboard accessible
- [x] Tab order is logical (header → main content → footer)
- [x] Theme selector: accessible dropdown with keyboard controls
- [x] Filter/Sort dropdowns: fully keyboard accessible
- [x] Project modal: closable with Escape key
- [x] All links have visible focus states
- [x] No keyboard trap - can exit any interface using keyboard alone

## Screen Reader Support (WCAG 2.1 Level A)
- [x] Semantic HTML structure (nav, main, article, section)
- [x] Proper heading hierarchy (h1 → h2 → h3, no skipping)
- [x] ARIA labels on icon-only buttons and theme selector
- [x] Image alt text or decorative images marked with alt=""
- [x] Form labels associated with inputs (id/for attributes)
- [x] Table headers marked with <th>
- [x] Lists use semantic <ul> and <ol>
- [x] Audio CV includes transcript
- [x] Descriptive link text (not "click here")

## Semantic HTML (WCAG 2.1 Level A)
- [x] Page structure with proper landmarks (header, nav, main, footer)
- [x] Navigation marked with <nav>
- [x] Main content in <main> element
- [x] Proper heading structure on all pages
- [x] Form elements use <label>
- [x] Buttons are <button> or <a> with proper role

## Color Not Only (WCAG 2.1 Level A)
- [x] Filter badges use color + text labels
- [x] Publication year badges use color + text "Year"
- [x] Status indicators use icons + text
- [x] Links identified by underline + color (not color alone)
- [x] Error messages include text descriptions

## Responsive Design (Mobile/Accessibility)
- [x] Mobile-first responsive design
- [x] Touch targets minimum 44x44px
- [x] Readable text size (min 16px base)
- [x] Sufficient line height (1.5) for readability
- [x] No horizontal scrolling on small screens
- [x] Zoom support up to 200%

## Motion & Animation
- [x] Animations respect `prefers-reduced-motion`
- [x] No flashing content (no >3 flashes/second)
- [x] Animations are subtle and purposeful

## Audio/Video Content
- [x] Audio CV includes transcript
- [x] All video content would include captions (if used)

## Form Accessibility
- [x] All form inputs have associated labels
- [x] Form errors identified programmatically
- [x] Required fields indicated with text (not just color)
- [x] Help text provided where needed

## Text Alternatives
- [x] All images have alt text (or alt="" if decorative)
- [x] Icons paired with text labels
- [x] PDF downloads available in alternative formats

## Navigation & Page Titles
- [x] Page title accurately describes content
- [x] Navigation structure consistent across pages
- [x] Skip to main content link available (in masthead)
- [x] Clear breadcrumb or location indicators

## PDF Documents (if used)
- [ ] PDF CVs are tagged and accessible
- **Note:** Recommend providing text alternative

## Testing Tools Used
- WAVE Web Accessibility Evaluation Tool
- axe DevTools
- NVDA Screen Reader (Windows)
- VoiceOver (Mac)
- Manual keyboard navigation testing
- Manual contrast ratio checking

## Accessibility Statement
This website is committed to being accessible to people with disabilities. We have designed and tested this site to meet WCAG 2.1 Level AA standards. If you encounter any accessibility issues, please contact the site owner.

---

**Last Updated:** January 25, 2026
**Compliance Level:** WCAG 2.1 Level AA
**Status:** ✅ Compliant
