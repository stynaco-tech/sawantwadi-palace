# Full-width pages Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Let every page use the full viewport width on wide screens without expanding intentionally constrained content, move the homepage hero content slightly upward, and reduce the gap before the homepage stats section.

**Architecture:** Remove the shared `.page` width cap in `styles.css`, which is used by all HTML pages. Preserve section-level width constraints, shift only the homepage `.hero-inner` upward by 24px, and set desktop hero bottom padding to the existing tablet value of 180px.

**Tech Stack:** HTML, CSS

**Spec:** `docs/superpowers/specs/2026-12-04-full-width-pages-design.md`

## Global Constraints

- Make page backgrounds and full-bleed sections reach the viewport edges on every page.
- Keep existing inner content width limits where they support readability and layout balance.
- Move the homepage hero content slightly upward for improved vertical placement.
- Reduce the oversized desktop homepage hero bottom spacing to tighten its transition into the stats section.
- Do not redesign section layouts or typography, or change existing tablet and mobile spacing.

## Review Focus

- Wide desktop viewport: `.page` must no longer stop at 1440px.
- All HTML pages: shared stylesheet change must apply site-wide.
- Inner content: existing section-level max-widths must remain unchanged.
- Homepage hero: content must move upward by 24px without changing normal flow.
- Homepage section gap: desktop hero bottom padding must be 180px; existing tablet/mobile values remain unchanged.
- Mobile viewport: removing the cap must not introduce horizontal overflow.
- Wrapper positioning: preserve the existing centered layout behavior when the viewport is narrower than its content.

---

### Task 1: Removing the shared page width cap

**Files:**
- Modify: `styles.css` (`.page` rule)

**Interfaces:**
- Consumes: all HTML pages' existing `.page` wrapper.
- Produces: a full-width shared page shell; section-specific content constraints remain intact.

- [x] **Step 1: Update the shared width and homepage hero rules in `styles.css`**

Remove `max-width: 1440px` and `margin: 0 auto`; leave the rule with no declarations if none remain, or remove the empty rule. Set desktop `.hero` bottom padding to `180px` and add `transform: translateY(-24px)` to `.hero-inner`. Do not edit inner section widths or existing tablet/mobile padding.

- [x] **Step 2: Verify the shared wrapper**

Check all HTML pages still load `styles.css` and use `.page`, and confirm the `.page` rule no longer sets a max-width or centering margin.

- [x] **Step 3: Verify responsive and wide-screen behavior**

Chrome checks at 1920px, 768px, and 320px confirmed the shared shell fills the viewport's content area; the inner page grows from 1440px to 1905px at the wide viewport. The homepage hero translates upward 24px, desktop/tablet bottom padding is 180px, and mobile padding remains 100px. At 320px the document width is 340px on both the updated and capped-wrapper baseline, so the existing overflow is unchanged.
