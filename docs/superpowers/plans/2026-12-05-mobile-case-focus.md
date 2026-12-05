# Mobile case-first adaptation implementation plan

**Goal:** Reduce mobile navigation emphasis and give case imagery the primary visual role.
**Architecture:** Replace the final legacy 60px mobile override with one focused mobile section in styles.css; retain HTML and JS interfaces. Regenerate asset hashes with the existing build.
**Stack:** Static HTML, CSS, browser JavaScript; Playwright verification.

- [x] Replace the 60/68px mobile control overrides with 40px actions, 32px grouped language items, 44px menu rows and 18px action icons. Preserve Medium 500 and 0.02em tracking.
- [x] Apply shared clamp(16px,4vw,24px) gutters and 96px content top padding. Make the home portrait introduction content-height, scale its complete artwork together, bring projects onto the first screen and use 32px feed gaps. Keep landscape previews uncropped and captions separate.
- [x] Set case mobile controls to opposite page gutters, 32px case titles, 16px body, 24px layout gap and 12px media gap. Tighten about typography and stack job dates on phones.
- [x] Put mobile clock/sound in document flow. Keep image/video popup arrows at identical screen positions and 40px sizes. Keep footer contact action compact.
- [x] Run build and diff checks, inspect mobile screenshots and verify the flows/desktop baseline described in the design. Local verification complete; publication and live verification follow.

Validation: all 14 cases plus home/about at 320, 375, 390, 430, 600, 760px and 740×390 landscape; RU/EN, menus, shared gutters, no horizontal overflow. Popup navigation/alignment/focus restoration at 390/768/1440/2560px. Desktop home/about/case layout equals the published baseline at 1440px with normalized clock text. Shared button hover, disabled states and Allo Medium checks passed. Mobile screenshots inspected; project previews now enter the initial phone viewport, and clock/sound no longer overlay the feed.
