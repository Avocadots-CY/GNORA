# Mobile refinements — 11 December 2026

These changes were published to the existing Wix site on 11 December 2026 from website commit `6b932f214ea016012ac0526f2a4bf178f1656c8b`. Wix revision: `d8cfcfd12484cff21e515ed3206aa8a860c9f0c5`.

- Inner-page hero tiles keep the section gutters and stay separated throughout their mobile animation.
- Breadcrumb navigation is removed from all authored pages and generated blog articles.
- Mobile service information uses one content slider with the original numbered buttons, including keyboard navigation. Content grows naturally without a nested scroll area.
- FAQ and service-detail accordions retain their colours, heading spacing and alignment through opening, closing, hover and focus.
- The mobile header returns while scrolling upward. The menu fills the viewport below it, with its CTA and languages at the bottom; short screens can scroll the menu. Page content is inactive while the menu is open.
- All Services cards use the existing corresponding images. Publication rows are descriptive text, while the images advance every three seconds with a top-left label and a pause control. Reduced-motion preferences start the gallery paused.
- Contact spacing, footer dividers and horizontal swipeable FAQ anchors follow the latest feedback.

Validation: the project check/build passed for 203 files, 90 HTML pages, 43 JavaScript files and 4,900 local references. All 32 English/Greek page and viewport combinations at 320, 390, 700 and 1440px passed. Normal-motion tests sampled 600 animation positions at each of three mobile viewport sizes without tile overlaps or boundary violations. Menu bounds, short-screen menu scrolling, numbered panel selection, publication timing/pause and the existing desktop scroll-controlled panels passed. English and Greek Wix forms loaded; no submissions were sent. Existing binary assets and integration files were preserved.

For publishing, follow [PUBLISHING.md](PUBLISHING.md) only after an explicit **Push live** request. Reconcile newer Wix and GitHub changes and publish the exact saved GitHub version through the authenticated Wix plugin.
