# Published mobile refinements - 11 December 2026

Published to the existing Wix site on 11 December 2026 from website commit `f0add1608ead2dcd49dc11c2000aedeab2ecef03`. Wix revision: `e3155e28532ae4123de65c7efc95e04416e2ba47`. The live baseline records this release. Future ordinary code pushes remain unpublished until the user explicitly says Push live.

## Scope

- Mobile FAQ and service-detail answers have a shorter question/answer gap and the same horizontal insets as their questions. FAQ group headings have consistent space after the preceding separator.
- Mobile footer languages have equal spacing to their upper and lower rules.
- The mobile publication slideshow has no pause button and continues to advance automatically. The existing desktop control remains available, and reduced-motion preferences are respected.
- The mobile Contact map omits the address inside its white card, retains the office name and Directions link, and uses light greys with muted red roads. The location marker stays red. Resizing restores the original desktop palette.
- Form field focus outlines use neutral grey at every breakpoint. Legal-page section navigation is removed at every breakpoint while deep-link target IDs and footer policy links remain intact.
- Mobile About client rows retain their normal colours and alignment when selected; the corresponding images fade smoothly. Other breakpoints retain their previous row styling.
- Mobile member filters transition smoothly, and detail panels expand/collapse in place. Profile links remain outside collapsed content. Detail button labels switch between See Details and Hide Details, including Greek translations. Team-page mobile cards show name and position before the description.
- About awards wrap in both directions, show neighbouring artwork at the edges and use text-only arrow controls. The five awards/certifications and existing membership entry are all preserved. Homepage and desktop awards retain their previous behaviour.

## Verification

The check/build passes for 203 website files, 90 HTML pages, 43 JavaScript files and 4,900 local references. Responsive checks cover English and Greek at 320, 390, 700 and 1440px, plus targeted checks of desktop scope and WebKit mobile rendering. Interaction checks cover every department filter, persistent profile links, detail labels and panel visibility, complete awards loops and artwork peeks, question/answer insets, legal navigation removal and neutral field focus. The map loads and switches between both palettes. Publication autoplay and the retained desktop pause control work. Reduced-motion filtering is immediate. No form submissions were sent, and no credentials, backend records or binary assets were changed.

Post-release verification: all 203 stored files and all 94 changed ordinary public paths matched the saved version. All 36 English/Greek mobile/desktop checks and six WebKit mobile checks passed, together with the live slideshow, motion-preference, form-focus and responsive-map checks. No form submissions were sent.
