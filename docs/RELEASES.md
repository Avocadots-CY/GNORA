# Releases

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
