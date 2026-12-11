# Releases

## 11 December 2026 - member-profile mesh and page scrolling

Website commit: `7ad253b3df2061271245b5478bfe427d4d170082`.
Wix revision: `e56604bbd142d737f848676c378f8acb629549b0`.

Published manually through the authenticated Wix plugin on the existing site after the user's explicit request to publish when done. GitHub had no newer work, and all 203 current Wix files matched the preceding live baseline before uploading. A clean archive of the saved commit passed the build for 203 files, 90 HTML pages, 43 JavaScript files and 4,900 local references. The plugin verified the complete proposed file set before publishing and all 203 stored files afterward by SHA-256, including binary assets. All 90 changed ordinary public paths matched the saved build. A reconstructed complete snapshot passed `scripts/verify-snapshot.mjs` for all 203 files. Wix-managed special paths retain their previously documented public behavior.

Dedicated member profiles again show their original red mesh and canvas below the biography. The details card grows with its contents and uses normal page scrolling, with no inner biography scrollbar. All biography text, photographs, profile links, mobile image-first layout, SEO and integrations are preserved. All 44 member templates retain the original mesh markup. No JavaScript, binary assets or backend data changed.

Twenty-four source browser cases passed across Chromium and WebKit, English and Greek, long and short biographies, and mobile/tablet/desktop widths. All 16 corresponding live mobile/desktop cases passed in both browsers and languages. Checks verified visible canvas pixels, the red background, the mesh inside the profile, no horizontal overflow and no scrolling inside the copy or biography panels. Desktop and mobile layouts were inspected visually. No forms were submitted.

Live-test limitations: some profile-data refresh waits required retries. WebKit returned cached HTTP 304 responses on repeated navigation, which passed after reloading. The final WebKit run also reported external Wix analytics and Usercentrics module/CORS errors; these do not invalidate the profile geometry and canvas assertions, but cookie-widget and analytics operation are not established by this check. No code for those integrations was changed.

This release record changes documentation and the live baseline only; it changes no website source and does not republish. Future ordinary pushes remain unpublished until the user explicitly requests publishing.

## 11 December 2026 - desktop legal widths and team Back navigation

Website commit: `7f081062f7101104d8544fbd2b18c16562d6823f`.
Wix revision: `be609810acf2940933e397bbe952d50b6f3a4978`.

Published manually through the authenticated Wix plugin after the user's explicit request to publish when the fixes were ready. The initial counter/history and legal-width changes were saved as `ee2c8684e4d918786eddf1865b3d8eaf8a0d1e5b` and deployed at Wix revision `74fb2a4d54e4894c4a842e4548ee4977bfc7fc94`. The final saved version retains unchanged directory nodes during background revalidation. Both uploads verified the complete 203-file set, including binary assets, before and after publishing. Each saved version passed a clean build for 203 files, 90 HTML pages, 43 JavaScript files and 4,900 local references. GitHub had no newer work, and the Wix snapshots matched the known live version before each upload.

Desktop policy sections now use the available page width inside the existing gutters, with no narrower inner maximum. Mobile policy layout and all policy text are unchanged. The team bug came from a generic data-count history handler selecting layout grids and replacing their cards with a numeric counter, which could display NaN. Only numeric statistic elements are now selected. Full Back navigation restores the public directory and view immediately from its own history entry, then revalidates against Wix without replacing unchanged cards. Filters, horizontal slider position, open details and the actual click-time member position are preserved. History entries contain only displayed public card fields and public profile metadata, with other history-state fields preserved.

The initial 92 changed ordinary public paths and the final seven changed paths matched their saved builds. Fresh authenticated exports verified all 203 stored paths after both publications. Wix-managed special paths retain their previously documented public behavior. Reconstructed complete snapshots passed `scripts/verify-snapshot.mjs` for all 203 paths.

All eight final live profile-to-team Back-navigation cases passed across Chromium and WebKit, desktop/mobile and English/Greek, with all 21 cards immediately available and zero difference from the saved click-time position. Persisted-history regression checks left the card nodes intact. Unchanged-card node identity, open details, slider position and desktop hover appearance also passed. All 18 live legal-page/viewport cases passed across the six English/Greek policies at 2536, 1440 and 390px. Their HTML, styles and shared script remained identical in the final refinement. About-page history, filters, details and numeric statistics passed separately in both languages. The wide legal layout and returned directory views were inspected visually. No form submissions or notifications were sent. Existing unrelated hosting, consent and form-delivery limitations remain as recorded previously.

This release record changes documentation and the live baseline only; it changes no website source and does not republish. Future ordinary pushes remain unpublished until the user explicitly says Push live.

## 11 December 2026 - mobile spacing, member cards, awards and map

Website commit: `f0add1608ead2dcd49dc11c2000aedeab2ecef03`.
Wix revision: `e3155e28532ae4123de65c7efc95e04416e2ba47`.

Manually published through the authenticated Wix plugin on the existing site after the user's explicit Push live request. GitHub main had no newer work, and all 203 current Wix files matched the preceding live baseline. A clean archive of the saved commit passed the build for 203 files, 90 HTML pages, 43 JavaScript files and 4,900 local references. The plugin validated the entire proposed file set before publishing and verified all 203 stored files afterward by SHA-256, including every binary asset. All 94 changed ordinary public paths matched the saved build. Wix-managed special paths retain their previously documented behavior. A complete snapshot combining fresh changed public files, authenticated Wix-managed files and previously verified unchanged files passed `scripts/verify-snapshot.mjs` for all 203 paths.

The release includes aligned and more compact FAQ/service-detail answers, corrected FAQ heading spacing, symmetric footer language spacing, mobile publication images without a pause button, a lighter mobile map palette and simplified office card, neutral form focus at every breakpoint, legal-page section-navigation removal at every breakpoint, stable mobile About client rows, smooth mobile member filters and details, persistent profile links, and name/position placement before mobile team descriptions. About awards loop in both directions with neighbouring artwork visible and text-only arrow controls; the five awards/certifications and existing membership entry are preserved. Other breakpoints retain their previous publication controls, map palette, client-row styling and awards behavior.

All 36 live English/Greek checks at 390 and 1440px passed. Six additional WebKit mobile page/browser checks passed, with no browser script errors. Checks covered question/answer insets and appearance, department filters, detail labels and visibility, profile links, complete awards loops and artwork peeks, field focus and legal navigation. Additional live tests verified FAQ heading gaps, homepage form focus, smooth filtering and reduced-motion behavior, publication autoplay and the retained desktop pause control. Both English and Greek maps loaded with the lighter mobile palette and red marker and restored the original desktop palette on resize. Map screenshots were inspected. No real form submissions or notifications were sent. Existing unknown-URL routing, English-only consent configuration and unverified form-delivery limitations remain as recorded previously.

The release-record commit changes documentation and the next live baseline only; it changes no website source and does not republish. Future ordinary code pushes remain unpublished until an explicit Push live request.

## 11 December 2026 - synchronized mobile hero rectangles

Website commit: `be92cb42d3534dddc142b18848fa6dc3b40fe1cb`.
Wix revision: `6ffccfd9d27f147b71fc4c3cf909935dce982afb`.

Published manually through the authenticated Wix plugin after the user's explicit request to correct the mobile animation and push live. The scope is mobile inner-page heroes only; homepage animation and desktop animation retain their previous behavior. Four explicit corner paths now share a single animation clock, so every rectangle moves one place at the same time. This replaces negative CSS animation delays on mobile, preserves gutter space and collision clearance, and respects reduced-motion preferences.

GitHub had no newer work, and all 203 current Wix files matched the preceding live baseline. The saved commit passed a clean build for 203 files, 90 HTML pages, 43 JavaScript files and 4,900 local references. The plugin validated the entire proposed file set before publishing and verified all 203 stored files afterward by SHA-256, including every binary asset. All 91 changed ordinary public paths matched the saved build. Wix-managed special paths retain the behavior recorded in earlier releases. A complete snapshot combining fresh changed public files, authenticated Wix-managed files and previously verified unchanged files passed `scripts/verify-snapshot.mjs` for all 203 paths.

Validation passed 72 saved-source page/viewport/browser combinations: all 18 English and Greek canonical inner-page heroes at 320, 390 and 700px in Chromium and at 390px in WebKit. Each sampled cycle checked the painted rectangles for overlaps and bounds, confirmed synchronized clocks and verified that each rectangle visited four distinct positions. Reduced-motion behavior and restoration of the previous desktop animation passed. All 36 live page/browser checks passed in Chromium and WebKit. A full naturally running WebKit loop also confirmed that every rectangle advances at each step and remains visibly on top at all four corners. Homepage HTML was unchanged apart from the shared-asset cache versions. No integration or binary asset files were changed.

This bookkeeping commit updates documentation and the live baseline only; it changes no website source and does not republish.

## 11 December 2026 - mobile interaction refinements

Website commit: `6b932f214ea016012ac0526f2a4bf178f1656c8b`.
Wix revision: `d8cfcfd12484cff21e515ed3206aa8a860c9f0c5`.

Manually published through the existing authenticated Wix plugin after the user's explicit Push live request. GitHub main had no newer work, and all 203 current Wix files matched the preceding live baseline. A clean archive of the saved commit passed the build for 203 files, 90 HTML pages, 43 JavaScript files and 4,900 local references. The complete ZIP reached Wix intact, and every proposed file was checked against the saved manifest before publishing. All 203 stored files, including binary assets, matched the saved version by SHA-256 after publishing.

The release includes separated mobile hero tiles within section gutters; removal of authored and generated-blog breadcrumbs; numbered mobile service sliders; stable FAQ and service-detail accordion colours and spacing; returning mobile headers and full-height menus; service card images; automatic publication images with labels and pause controls; Contact spacing; footer divider changes; and horizontally swipeable FAQ anchors.

All 198 ordinary public file paths matched the saved build. Wix continues to manage public responses at `404.html`, `favicon.svg`, `robots.txt` and `sitemap.xml` and withholds `wix.config.json`. Those five stored files were obtained from the authenticated export and verified. The reconstructed complete snapshot passed `scripts/verify-snapshot.mjs` for all 203 files.

All 24 live English/Greek page and viewport checks at 390 and 1440px passed, including all three dedicated services and their numbered mobile panels. Additional live tests sampled 600 animation positions at each of 320x400, 390x844 and 700x844 without overlaps or gutter violations. Full-height menu bounds and short-screen menu scrolling, publication timing/pause, desktop service navigation, returning homepage headers and generated blog articles in both languages passed. Both contact forms loaded; no real form submissions or notifications were sent. The existing unknown-URL routing, English-only consent configuration and unverified form-delivery limitations remain as recorded previously.

The release-record commit changes documentation and the next live baseline only; it does not change or republish website source. Ordinary future code pushes remain unpublished until the user explicitly says Push live.

## 11 December 2026 — site-wide mobile refinements

Website commit: `75fe534c19e247c154e455b0222b90d41915ebac`.
Wix revision: `e2e6aef8f6c697c2c7d86b80e68cfc098337fefc`.

Published manually through the authenticated Wix plugin on the existing site following the user's request to push everything live. This includes the previously saved homepage refinements in `c7a44f3`. GitHub was current and the existing 202-file Wix snapshot matched the preceding live baseline, with no independent static edits to reconcile.

The release moves the mobile language selector and contact CTA into the reordered burger menu, makes submenus inline, enlarges primary menu labels and uses white arrows. Inner heroes show body copy immediately, type titles in about 1.05 seconds, use content-driven heights and widen the animated rectangles without increasing their height. About statistics and awards reuse the corrected homepage presentation. About and the three specified Team departments use swipeable cards with optional details; Leadership and Management keep their existing card layouts. The five department groups follow the same Wix CMS tags in English and Greek, with translated labels, as clarified by the user. Existing Greek names, roles and biographies remain intact.

Other refinements cover sector/project ordering, member-profile hierarchy, FAQ closing styles and removal of the first FAQ corner reveal, consistent Contact value sizes, justified social links, reduced office and mesh heights, inline privacy links and full-width service experience rows. Mobile service content now uses native page scrolling and viewport-height panels that grow when necessary; no nested content scroll or automatic scroll settling is imposed. Desktop behavior remains intact.

Validation: the clean saved build passed for 203 files, 90 HTML pages, 43 JavaScript files and 5,032 local references. Pre-release checks passed 48 bilingual page/viewport combinations at 320, 390, 700 and 1440px, six normal-motion hero checks and eight additional long-service-content checks. After publication, all 12 selected English/Greek mobile page checks passed. The bulk public-file check briefly triggered Wix request throttling; it cleared before the slower page checks completed. No real form submissions or notification emails were sent.

The plugin verified every proposed file before publishing and all 203 exported files afterward by SHA-256, including binary assets. All 198 ordinary public file paths also matched the saved build. Wix continues to serve its own responses at `404.html`, `favicon.svg`, `robots.txt` and `sitemap.xml`, and to withhold `wix.config.json` publicly. Those five stored files came from the verified authenticated export; the combined snapshot passed `scripts/verify-snapshot.mjs` for all 203 files. The release-record commit changes no website source and publishes nothing.

Existing limitations remain: branded unknown-URL routing needs Wix hosting configuration, the existing consent manager still only enables English, and form receipt/notification/auto-reply delivery remains unverified.

## 11 December 2026

Website commit: `a90afad4d78141993dbe719b5e42c591b966a162`.
Wix revision: `a2e5e9e038aabaa131ffefe276269291b5a083c6`.

Manually published through the authenticated Wix plugin on the existing site after the user's explicit Push live request. GitHub had no newer work, and all 198 existing Wix files matched the previous release baseline. A clean archive of the saved commit passed the build: 202 website files, 90 HTML pages, 42 JavaScript files and 4,944 local references. The plugin validated the entire proposed file set before publishing and verified all 202 exported files against the saved SHA-256 manifest afterward. All original binary assets and Wix integrations were preserved.

The release includes consistent 16px mobile body text with 1.2 line height; compact two-column mobile statistics cards without sliding; corrected consultancy graphic placement; readable tablet introductory text and breadcrumbs; optimized WebP fallbacks; footer access to the existing consent manager without an overlapping duplicate launcher; and corrected English/Greek analytics descriptions in the cookie and privacy pages.

Post-release checks verified English/Greek responsive layouts at 390, 820 and 1440px, persisted accept/deny consent choices, working footer Cookie Settings, contact-form rendering, blog feeds/articles and updated policy pages. No real form submissions or notification emails were sent. The website source was not changed by this release bookkeeping commit.

Verification distinguished stored files from Wix-managed responses: all 197 ordinary public file paths matched the saved build by SHA-256. Wix serves its own responses at `404.html`, `favicon.svg`, `robots.txt` and `sitemap.xml`, and does not publicly serve `wix.config.json`. Those five stored files were retrieved from the fresh authenticated Wix export; the complete reconstructed snapshot then passed `scripts/verify-snapshot.mjs` for all 202 files. The configured page favicon uses `/assets/corner.svg` and remains available.

Remaining limitations: the branded missing-page route still needs Wix hosting configuration; the consent manager's configuration only enables English; real form receipt, notifications and auto-replies remain unverified. These limitations were not represented as fixed by the release.

## 10 December 2026

Website commit: `3f1e094d80d4ae04b5e331ec3fe78b8845ab4d41`.
Wix revision: `a9d1440e1a17c8f62b545af73897d8ea7c1da2e3`.

Manually published through the authenticated Wix plugin on the existing site following the user's request. The build passed and all 198 deployed files matched the saved website source by SHA-256, including unchanged binary assets. The metadata and baseline bookkeeping commits do not publish anything.

The release connects Cookie Settings to the existing Usercentrics manager, removes the duplicate legacy dialog, improves touch controls, adds canonical/social metadata, shortens overlong descriptions, preserves Greek profile titles, and reduces fallback service-image downloads without replacing originals or responsive image choices. Wix's generated hosting script was reconciled into source after its endpoint/fallback update.

Known hosting limitation: unknown URLs still return an unbranded response. Wix intercepts `/404.html`; uploading that file does not configure the platform's missing-page handler. Its presence in the static snapshot must not be interpreted as a working custom error route. Resolve this through a supported Wix hosting setting or Wix support; do not rebuild or replace the site merely to conceal it.

The consent manager currently displays English on Greek pages. Its language configuration and the policies' Google Analytics statements require confirmation against the live Wix account settings. Contact forms were inspected without creating submissions; delivery, notification emails and auto-replies remain unverified.
