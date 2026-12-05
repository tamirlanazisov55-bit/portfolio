# Reference navigation refresh

Use the reference's dark rounded surface, spacing, semibold labels and soft external shadow. Keep navigation at the top, as the user requested. Final hover requirement: only text/icons change from gray to white; there is no hover fill, inset glow or persistently selected section. The current language remains identifiable by white text, without a background indicator.

- [x] Navigation surface: #171717, radius 999px, 8px padding and soft external shadow; desktop labels 14px/600 with -0.02em tracking and 32px item height.
- [x] Text-only hover: white at 32% opacity becomes full white, transparent item backgrounds and no item shadow. Remove all previous pill glow layers and route-selection indicator CSS/JS.
- [x] Preserve current-location accessibility semantics and home-section anchors, without visual route selection.
- [x] Language control uses text-only selection/hover, with no background indicator.
- [x] Keep mobile menu and 60px minimum controls, existing CTA recipe, case navigation, language switching and hover sounds.
- [x] Build, JS syntax, diff check, neutral/hover/mobile screenshots and interaction checks pass.

Chromium checked reference surface metrics, gray-to-white hover, transparent backgrounds, no inset shadow or selected-section state, stable geometry and top placement. Language switching, Projects/Contact anchors, case closing and mobile menus at 320/390/760px with >=60px controls pass. No JS errors or horizontal overflow. Publish to main and verify the live domain.
