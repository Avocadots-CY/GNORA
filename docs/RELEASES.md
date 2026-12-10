# Releases

## 10 December 2026

Website commit: `3f1e094d80d4ae04b5e331ec3fe78b8845ab4d41`.
Wix revision: `a9d1440e1a17c8f62b545af73897d8ea7c1da2e3`.

Manually published through the authenticated Wix plugin on the existing site following the user's request. The build passed and all 198 deployed files matched the saved website source by SHA-256, including unchanged binary assets. The metadata and baseline bookkeeping commits do not publish anything.

The release connects Cookie Settings to the existing Usercentrics manager, removes the duplicate legacy dialog, improves touch controls, adds canonical/social metadata, shortens overlong descriptions, preserves Greek profile titles, and reduces fallback service-image downloads without replacing originals or responsive image choices. Wix's generated hosting script was reconciled into source after its endpoint/fallback update.

Known hosting limitation: unknown URLs still return an unbranded response. Wix intercepts `/404.html`; uploading that file does not configure the platform's missing-page handler. Its presence in the static snapshot must not be interpreted as a working custom error route. Resolve this through a supported Wix hosting setting or Wix support; do not rebuild or replace the site merely to conceal it.

The consent manager currently displays English on Greek pages. Its language configuration and the policies' Google Analytics statements require confirmation against the live Wix account settings. Contact forms were inspected without creating submissions; delivery, notification emails and auto-replies remain unverified.
