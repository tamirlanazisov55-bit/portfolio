# Site button unification

Match the final navigation interaction across ordinary site controls: stable dark surface, muted content becoming white on hover/focus, no fill changes, inset glow, gradient rim, whole-control opacity or geometry changes.

- [x] Centralize background, type, transition and standalone size tokens. Standalone dark controls are 48px on desktop; grouped items keep the navigation's 32px item / 48px group recipe. Mobile controls stay at least 60px.
- [x] Apply to Telegram/PDF CTA, case arrows/close, gallery/player navigation, play/pause and slider controls. Keep the existing positions, image-card animations, solid play icons and playback behavior.
- [x] Remove CTA glow pseudo-elements and conflicting legacy background/opacity hover recipes. Disabled controls stay visibly disabled and cannot activate.
- [x] Keep transparent controls on white surfaces readable with the corresponding gray-to-dark contrast treatment, including the clock speaker and inline external links.
- [x] Check hover/focus consistency, sizes, disabled controls, popup alignment, language/menu/anchors, mobile layout and no JS errors. Local checks passed; publish to main and verify the live domain.

Validation: shared-control hover checks passed, including disabled states, CTA pseudo-elements, preview play, language and home anchors. Image/video popup alignment passed at 390, 768, 1440 and 2560px. All 14 cases plus home/about passed the mobile control-height and overflow audit at 320, 375, 390, 430 and 760px. No JavaScript errors.
