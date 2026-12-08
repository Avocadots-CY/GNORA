# Manual publishing through Codex

Saving code to GitHub does not publish. Only the user's explicit **Push live** request authorizes a release. Use the existing authenticated Wix plugin, existing GitHub sign-in, site ID `c4a9212e-4c13-46ad-be37-8d7759e4c203` and current live URL. Never create a replacement site or use GitHub Actions to deploy.

## Before release

1. Fetch `origin/main`, check remote branches and the working tree, and reconcile newer GitHub work. Keep one branch, `main`, and preserve history. Never force-push.
2. Read current Wix site context and export its complete current files through the authenticated plugin. Confirm the live release is still the static site; a different release requires investigation before uploading anything. Compare the export with the last known live baseline, not just with the proposed release. `docs/wix-baseline.json` records the initial transferred version. After each successful release, save its file manifest and commit as the next live baseline. Source changes since that baseline are intended GitHub work; Wix changes since that baseline must be reviewed and reconciled, including deletions and binary files.
3. If both sides changed a file, resolve the difference explicitly while preserving intended content and functionality. Do not overwrite Wix changes silently. Do not import private submissions, contacts, tokens or local account files.
4. Run `node scripts/check.mjs` and `node scripts/build.mjs`. Review affected pages at desktop/mobile sizes, local references and integration behavior. Check intended English/Greek counterparts and SEO. Build output must match `site/` exactly.
5. Commit and push all intended source changes to `main`. Verify the remote commit/tree and record the full commit SHA. Build from that saved version in a clean checkout. Recheck both the remote head and Wix snapshot immediately before publishing; if either changed, reconcile and repeat. Serialize publishing with other editors.

## Publish the saved version

Use the connected Wix plugin's current upload guide and supported inputs. A read-only complete snapshot comes from `ExecuteWixAPI` with account scope, `GET https://www.wix.com/_api/wixstro-deployments/v1/instant-sites/c4a9212e-4c13-46ad-be37-8d7759e4c203/download.zip`, `responseType: 'base64'`. Keep binary bytes intact. The plugin's file helpers can inspect text, but cannot export binary files. For an export too large to return, transfer intact base64 response segments and reconstruct them locally; never use truncated data.

Upload the exact complete `dist/` file set through the authenticated plugin on the existing site. Use a resolved ZIP attachment or another binary-safe input supported by its visible schema. Local paths may not be resolvable by Wix: inspect the tool result and use a supported transfer route. If complete binary transfer is unavailable, stop and report the blocker; never publish an incomplete or text-only reconstruction, request an API key, or substitute a new site.

Wix generates `wix.config.json`: retain it in source/baselines, but omit it from the supplied upload entries as required by the Wix guide. Do not change site or app IDs. Preserve all remaining paths, including `_wix/pages.json`, images and integration modules. A raw drop replaces the whole site; never send only a delta. A merge upload retains omitted files, so reconcile and explicitly remove only intended obsolete paths. Do not leave release reports, ZIPs, build tooling or backup files in the website.

After the upload, obtain a fresh complete Wix snapshot and run:

```sh
node scripts/verify-snapshot.mjs /path/to/extracted-wix-snapshot
```

The comparison requires every path and SHA-256 digest to match, including binary assets and generated Wix configuration. Investigate any Wix-generated change rather than ignoring it. Verify the visitor-facing affected URLs as well; check navigation, desktop/mobile layouts, assets, SEO and relevant Blog/Forms loading. Do not send actual submissions unless specifically authorized. An HTTP response or saved-file match alone does not establish visual or functional correctness.

If the upload result is uncertain, inspect the current Wix files before retrying. Record the successful release commit SHA and manifest in the release log/baseline in GitHub; that bookkeeping commit must not modify website source. Report the live URL, exact website commit, file verification and page checks, including any limitations. Refresh the Wix preview only after verified publishing.

No automatic two-way synchronization is configured. Independent Wix edits must be reconciled into GitHub before the next release.
