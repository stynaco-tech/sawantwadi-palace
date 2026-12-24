# Full-width pages design

## Intent

Remove the site's shared 1440px outer page-width cap so all pages can use the full viewport on wide screens.

## Goals and non-goals

- Make page backgrounds and full-bleed sections reach the viewport edges on every page.
- Keep existing inner content width limits where they support readability and layout balance.
- Move the homepage hero content slightly upward for improved vertical placement.
- Reduce the oversized desktop homepage hero bottom spacing to tighten its transition into the stats section.
- Do not redesign section layouts or typography, or change existing tablet and mobile spacing.

## Approaches

- **Shared page shell (selected):** remove the max-width from the shared `.page` wrapper. This applies consistently across all HTML pages while preserving intentional inner limits.
- **Expand inner content too:** remove section-level width limits as well. This could stretch text and fixed-layout content on large screens and requires broader per-page adjustments.
- **Homepage-only override:** change only the landing page. This leaves the other pages inconsistent despite using the same shared wrapper.

The shared page shell is selected to give the entire site a full-width canvas with the smallest, most consistent change.

## Constraints and implementation

All pages use `.page` from `styles.css`, currently capped at 1440px and centered. Remove that cap without changing other shared styles; retain responsive behavior and narrower section-specific widths. Move the homepage `.hero-inner` up by 24px without changing hero flow height. Reduce the desktop `.hero` bottom padding from 403px to 180px, matching its existing tablet value; leave mobile padding unchanged. Validate that the shared stylesheet still applies to every page and the hero shift holds at responsive sizes.
