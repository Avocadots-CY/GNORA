# Back-navigation and legal-width fixes

The restored-history handler previously selected every element with data-count. Team grids also use that attribute for layout, so a persisted pageshow event replaced their cards with a numeric counter and could display NaN. Counter animation and history completion now target only the numeric statistic elements. Restored statistics keep their final values.

A full document reload through Back could also restore the scroll position while the asynchronous team directory was still empty. A profile link now saves only the directory's displayed public card fields, public profile metadata and view state in its own browser-history entry. On Back, the directory is laid out immediately, then refreshed from Wix while preserving the visible member, filter, horizontal position and expanded details. Fresh visits still load from Wix normally. Other history-state fields are preserved. No credentials, submissions or private backend records are cached.

Desktop legal content and its sections no longer have an inner maximum-width constraint. They use the existing page gutters. Mobile legal layout and policy text are unchanged.

Validation covers real profile-to-directory Back navigation in Chromium and WebKit at desktop and mobile widths in English and Greek, including immediate card availability, position restoration, slider position and expanded details. Persisted-history regression checks confirm that team nodes remain intact. About-page filters and statistics are checked separately. All three legal pages in both languages fill their available content width at 1440 and 2536px and remain contained at 390px. Publishing follows PUBLISHING.md after saving the checked version to main.

Revalidation retains the restored card nodes when their displayed public data is unchanged. Changed data is reconciled while holding the existing directory height and view. Regression checks compare the return position with the view saved at the actual profile click, after any native browser scrolling of that link into view.

Published on 11 December 2026 from website commit `7f081062f7101104d8544fbd2b18c16562d6823f`, Wix revision `be609810acf2940933e397bbe952d50b6f3a4978`. All 203 stored files and all changed public paths matched the saved versions. Eight final live Back-navigation cases and 18 live legal-page/viewport checks passed, alongside the About/statistic and desktop-hover regressions.
