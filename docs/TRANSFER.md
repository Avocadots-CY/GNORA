# Transfer and reconciliation record

Transfer date: 8 December 2026. Existing Wix site: `c4a9212e-4c13-46ad-be37-8d7759e4c203`. Wix static-file revision at verification: `1f00cfe9caca1cf044b5e6a88d2920c7a96ad424`.

The requested GitHub repository was empty, with no branches or commits. The transfer establishes `main`; no existing repository work was replaced or history rewritten.

The latest complete source was the existing Wix site's authenticated static-file export. It contains 195 files (3,792,099 bytes), including 89 HTML pages, 41 JavaScript files, graphics, responsive CSS, SEO and routing metadata, and Blog/Forms integration modules. This is the existing editable static website; no replacement was generated. Dynamic Blog content, form definitions and service configuration remain in Wix, and private business data is not exported to GitHub.

Local working copies were reconciled against the export. The recent hero stylesheet and script match. English/root hero pages match after accounting for Wix's injected site script and line endings. All nine Greek page updates match the final local publishing plan after applying its global copy replacements, script cache version and the later hero cache version. The team registry and team/member scripts match their final local versions. Older local copies therefore must not overwrite this complete current export. No local-only website files were found in those edit sets.

The transferred website files retain their original bytes, including Wix's generated configuration and injected site script. A fresh authenticated export was hashed inside the Wix connection and compared with every local path, size and SHA-256 digest. All 195 matched. `wix-baseline.json` preserves that inventory for future reconciliation.

Validation: JavaScript syntax, JSON parsing, language/title/viewport metadata and 4,832 local HTML/CSS/module references passed. The build rechecked the project and copied all 195 files without byte changes. Known credential signatures were checked; the retained OAuth client ID and form IDs are public frontend identifiers. No dependencies, private backend exports, local working files, credentials or independent deployment workflow were added.

This transfer makes no website changes and performs no publishing. It does not claim a new visual, form-submission or browser audit. Future affected-page checks and complete file verification are required as part of the manual release procedure.
