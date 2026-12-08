# GNORA development and release rules

- This repository preserves the existing GNORA website. Keep all design, content, responsive behavior, assets, SEO, forms and Wix integrations.
- Use only `main`. Preserve remote work/history; fetch and reconcile before pushing. Never force-push.
- Ordinary changes are checked, built, committed and pushed to GitHub only. Never publish as a side effect of a build, commit or push.
- Publish only when the user explicitly says **Push live**. Follow `docs/PUBLISHING.md` in full.
- Use the existing authenticated Wix plugin and GitHub connection. Never request a separate Wix API key, create a replacement Wix site, or add an independent GitHub Actions publishing workflow.
- Existing site ID: `c4a9212e-4c13-46ad-be37-8d7759e4c203`. Public OAuth app ID: `f7ac3e48-94a7-4f3a-b0fb-1aba0aaa38f2`.
- `site/` is the complete deployed file tree, including binary assets and Wix metadata. Keep it byte-safe. Do not remove files merely because they appear unused.
- Wix Blog content, form definitions, submissions and other business data remain in the existing Wix backend. Never commit private backend data or tokens.
- Reconcile independent Wix changes before every release. This is manual publishing through Codex, with no automatic two-way synchronization.
