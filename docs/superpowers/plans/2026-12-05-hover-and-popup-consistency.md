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

## Active pill surfaces
Replaced the solid white navigation/language indicators with dark CTA-like gradient rims and inner glows. Active text is white; hover changes text alpha only (inactive 32% to 100%, active 100% to 70%). Kept the moving indicators on desktop and added the same active surface to mobile menu rows. Chromium verified styling, stable geometry, language switching, mobile active rows and no overflow; desktop and mobile screenshots were inspected.

## Minimum mobile button height
At widths up to 760px, buttons and button-style links have a minimum 60px height. Icon controls are 60×60px; logo/menu containers align with the enlarged language control. Adjusted menu placement, case-control spacing, slider containers and the footer speaker hit area. Checked all 14 cases plus home/about at 320, 375, 390, 430 and 760px, open menus and both popup types: visible buttons are at least 60px high, no horizontal overflow or overlapping case controls, the speaker fits, and image/video arrow geometry still matches. Mobile screenshots were inspected.

## Equal vertical pill spacing
Removed the asymmetric 10px/12px desktop and 13px/12px mobile text padding in navigation/language controls. Vertical spacing now comes from flex centering inside the existing minimum height; horizontal padding and moving indicator geometry stay unchanged. Chromium checked 320, 390, 760, 1440 and 2560px: top/bottom padding matches, text line centers differ by at most 0.24px from the button centers, mobile controls remain 60px high, and there is no horizontal overflow. Desktop/mobile screenshots inspected.

## Active-background border-box correction
The user screenshot revealed that the active background itself was offset, independently of label padding. Pseudo-elements were still content-box: adding a 1px border increased their rendered height by 2px, leaving 5px above and 3px below. Set border-box explicitly on navigation/language indicators. Also subtract the navigation border from the indicator X calculation so the background aligns exactly with the selected link.

Chromium reproduced the old 5px/3px gaps by restoring content-box, then verified 5px/5px at 320, 390, 760 and 1440px and equal scaled gaps at 2560px. Verified indicator height/Y and navigation width/X against the actual selected control, Ru/En switching and Projects/About. Screenshot inspected.
