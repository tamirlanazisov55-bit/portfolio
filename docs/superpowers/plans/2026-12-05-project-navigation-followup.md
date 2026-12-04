# Case navigation and hover follow-up

- [x] Reproduce failed/slow case navigation. Generate usable case HTML at build time so project content and navigation remain visible if JavaScript is delayed or fails. Enhance atomically only after the renderer succeeds.
- [x] Return Projects and Canvas destinations to home sections; preserve old /projects links as a redirect. Scroll to requested home sections without keeping a hash that forces scrolling on reload.
- [x] Remove the visible MSK label while retaining Moscow time internally.
- [x] Play a SND01 sound at the end of the logo animation and at portrait reveal plus the orbit cascade. Cancel queued sounds if the visitor leaves the hover or mutes audio.
- [x] Attempt audio activation on load/hover when permitted by the browser. Preserve native activation on any interaction and make the speaker button activate blocked audio instead of switching it off on its first click. Never require a blank-space click.
- [x] Replace the outlined play glyph with the original solid Hairline icon.
- [x] Test failed dependencies, repeated case navigation, anchors/refresh/back, audio activation and mute, animations and solid play. Publish to main and verify the domain.

Validation:
- Reproduced an empty case root on production by aborting icons.js. Cases now ship their complete readable content and native navigation in HTML; enhancement swaps the DOM atomically only after success.
- Checked all 14 cases with icons.js, cases-data.js or cases.js blocked and with JavaScript entirely disabled: text, media and navigation stay available.
- Checked 30 consecutive next-case navigations after scrolling: content remains visible, there is one layout, and each new case starts at the top.
- Projects/Canvas links and old /projects and /malbert routes lead to home sections. Same-page navigation leaves no persistent hash, so refresh starts at the home top.
- Moscow time remains UTC+3 internally; visible MSK labels are absent.
- With autoplay allowed, reload then hover plays the logo sound after its 560ms animation and plays the portrait/orbit cascade with no preliminary click. Muting suppresses these sounds.
- With strict autoplay, the first speaker click activates audio and the next click mutes it. Browser autoplay restrictions are respected rather than bypassed.
- Film preview play glyph is the original Hairline solid SVG. Build, JS syntax and git diff --check pass.

Cascade sound follow-up: removed the shared portrait transition sound. Each of the six orbit pictures now has its own sequential reveal index and a different SND01 sine sample (tap_01 through tap_05, then type_01). Chromium verified six distinct decoded samples in reveal order at roughly 70ms intervals, no additional portrait sound, cancellation on pointer leave, mute and no JS errors.
