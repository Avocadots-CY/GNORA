# Mobile refinements — 11 December 2026

These changes were published to the existing Wix site on 11 December 2026. Latest website commit: `7ad253b3df2061271245b5478bfe427d4d170082`. Wix revision: `e56604bbd142d737f848676c378f8acb629549b0`.

- Inner-page hero tiles keep the section gutters and stay separated throughout their mobile animation.
- Breadcrumb navigation is removed from all authored pages and generated blog articles.
- Mobile service information uses one content slider with the original numbered buttons, including keyboard navigation. Content grows naturally without a nested scroll area.
- FAQ and service-detail accordions retain their colours, heading spacing and alignment through opening, closing, hover and focus.
- The mobile header returns while scrolling upward. The menu fills the viewport below it, with its CTA and languages at the bottom; short screens can scroll the menu. Page content is inactive while the menu is open.
- All Services cards use the existing corresponding images. Publication rows are descriptive text, while the images advance every three seconds with a top-left label and a pause control. Reduced-motion preferences start the gallery paused.
- Contact spacing, footer dividers and horizontal swipeable FAQ anchors follow the latest feedback.

Earlier refinements validation: the project check/build passed for 203 files, 90 HTML pages, 43 JavaScript files and 4,900 local references. All 32 English/Greek page and viewport combinations at 320, 390, 700 and 1440px passed. Normal-motion tests sampled 600 animation positions at each of three mobile viewport sizes without tile overlaps or boundary violations. Menu bounds, short-screen menu scrolling, numbered panel selection, publication timing/pause and the existing desktop scroll-controlled panels passed. English and Greek Wix forms loaded; no submissions were sent. Existing binary assets and integration files were preserved.

For publishing, follow [PUBLISHING.md](PUBLISHING.md) only after an explicit **Push live** request. Reconcile newer Wix and GitHub changes and publish the exact saved GitHub version through the authenticated Wix plugin.

The subsequent mobile-only hero correction uses one shared animation clock and four explicit paths. It passed 72 saved-source and 36 live page/browser checks, including WebKit, plus a naturally running full loop with painted-rectangle visibility checks. Homepage and desktop animation remain unchanged.

The latest spacing, member-card, awards-loop, map, form-focus and legal-navigation refinements are recorded in [the published update](MOBILE-REFINEMENTS-2026-12-11.md).

The desktop policy-width and team Back-navigation corrections are recorded in [the history fixes](HISTORY-FIXES.md).

Dedicated member profiles retain their original red mesh below the biography. Their details grow naturally with page scrolling, without an inner scrollbar, at every breakpoint.
