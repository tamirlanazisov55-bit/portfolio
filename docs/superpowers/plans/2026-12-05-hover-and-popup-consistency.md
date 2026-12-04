# Hover and popup consistency

## Cascade synchronization
Restored the original visual reveal indices (0, 1, 2, 2, 3, 4). Each of the six images retains its distinct SND01 sound. Audio now responds to that image's real transform transitionstart event rather than a parallel timer; samples are decoded ahead of the first frame. Generation checks and one sound per image suppress stale or repeated events. Chromium measured all six sound starts in the same frame as the corresponding transition events.

## Pill hover
Navigation, language, logo, menu and case navigation pills use the same inset glow and gradient rim as CTA buttons. A pointer-transparent decorative layer keeps the navigation/language active indicators independent. Checked glow/rim states, stable geometry, language switching, case closing and mobile navigation; visually inspected header pills.

## Popup controls
Image and video navigation arrows share fixed viewport positions, vertical centering, size and edge spacing. Removed the video popup close button; Escape and backdrop clicks close it and restore focus to the originating preview. Checked matching arrow rectangles at 390×844, 768×1024, 1440×900 and 2560×1440, including landscape and portrait video. Next/previous navigation, backdrop closing, Escape and focus restoration pass. No JS errors.

## Build
The existing build, JavaScript syntax checks and git diff --check pass. Publish directly to main under the user's standing instruction, then check the live domain.

## Perceptual cascade timing follow-up
The individual sounds now fire on the first rendered frame where each picture becomes visibly present (its opacity multiplied by the orbit wrapper's opacity reaches 0.5). This replaces transition-start events, which occurred while the pictures were still nearly transparent. Each image keeps one distinct short SND01 sample; it rearms only after it has fully disappeared (effective opacity <=0.02). The CSS choreography stays unchanged. Frame observation stops on pointer leave, mute and page hide.

Chromium verified six distinct single sounds at effective image opacity 0.515–0.541, no repeats on held hover or quick reentry, no sounds for a reveal interrupted before visibility, one new sound per fully new reveal, mute and no JS errors.
