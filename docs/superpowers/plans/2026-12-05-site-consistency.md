# Navigation and interface consistency

Goal: give Projects a real address and make shared controls and case layouts consistent.

Preserve existing branding, media, content, translations, and home previews. Use /projects for the complete Projects and Canvas listing. Legacy home anchors lead to that listing. Contact scrolls locally without leaving a hash on the home URL. Case closing returns to its listing.

- [x] Replace the projects redirect with a full page using the existing header, grids, clock and contact footer. Update navigation, case close destinations, legacy links and SEO generation.
- [x] Centralize page gutters and case column sizes. Fix the later desktop selector overriding the 1000px breakpoint. Reserve the same space for case controls, allow long labels to wrap, and remove doubled About top spacing.
- [x] Replace whole-button opacity and competing background/shadow hovers with the navigation's muted-to-white text color transition. Keep disabled slider controls dim and inactive.
- [x] Run the existing build, check JavaScript syntax, and inspect all case layouts at mobile, tablet, desktop and wide desktop sizes. Exercise project navigation, refresh, contact, return links, language changes and shared button hover/focus states in Chromium.

Validation evidence and any limitations will be reported with the completed changes.

Validation completed:

- `node tools/build.mjs`, JavaScript syntax checks and `git diff --check` pass.
- Chromium: all 14 cases and home/projects/about checked at 375, 390, 760, 768, 1000, 1001, 1440 and 2560px; no horizontal overflow or overlapping navigation controls.
- Navigation: projects opens its own document and reloads at the top; legacy #projects/#canvas, contact scrolling without a persistent home hash, query preservation and both case-close destinations pass.
- Hover: arrows, close, PDF, Telegram, lightbox and film-player controls use color changes without changing opacity, background or size. Disabled slider controls remain disabled.
- Russian/English persistence, scroll-based menu states, mobile menu, lightbox navigation and film-player close/navigation pass. No JavaScript page errors in the full page sweep.
- Geometry checks blocked remote requests to keep results deterministic. A separate visual check loaded actual remote case images successfully in mobile and desktop Chromium.
