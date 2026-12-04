# Interaction details

Goal: match the supplied UI/CTA hover references, preserve rounded card crops, add SND01 sine interactions and consistent icons, and verify Moscow time independently of client timezone.

- [x] Keep Europe/Moscow (UTC+3), synchronize the instant with the same-origin server Date header, and fall back to the device instant if unavailable. Check different browser zones and deliberately wrong device clocks.
- [x] UI controls: muted white at rest, white on hover/focus, no surface opacity change. CTA (Telegram/PDF): white text, dark fill, inset white glow (13.6px) and 1px gradient outline (#DBDBDB to black at 50%) on hover/focus.
- [x] Card crop: rounded inset, 8px inner caption gap, 20px outer row gap. On touch, show the caption without a hover requirement. Limit artifact frames to at least 112px on phones and 160px on larger screens, bounded by the viewport; compensate transparent margins to keep the visible object at least 112px/128px respectively.
- [x] Integrate selected SND01 sine assets for hover, activation, selection, open/close and slide actions. Default sound on, persist mute, stop playing sounds immediately when muted, and obey browser gesture requirements. Place Fluent solid speaker icons to the right of the clock without shifting its center.
- [x] Vendor Hairline SVGs for all other interface icons, preserve their original paths and licensing, and share a small generated helper across pages.
- [x] Build, check syntax, run browser interaction and geometry checks, visually compare CTA and card states, and update the existing PR.

Validation completed:

## Moscow time
A fixed 12:00 UTC server header displays 15:00 MSK in Europe/Moscow, Asia/Yekaterinburg, America/Los_Angeles and Asia/Tokyo, even with a deliberately incorrect device instant. The zone remains UTC+3; Moscow is two hours behind Yekaterinburg.

## UI and CTA hover
Chromium checks confirm muted-to-white icons for UI controls and separate white-text CTA glow/rim states without size or whole-element opacity changes. CTA and card states were visually inspected.

## Cards and footer artwork
The card's inner caption gap is 8px, smaller than the 20px outer row gap. Rounded clipping keeps the 4px radius. All 34 images were checked after measuring their alpha bounds; the minimum visible desktop object size is 128px, including files with large transparent margins.

## Audio and icons
Real WAV decoding/playback on the first user activation and subsequent hover passes. Mute stops playback, persists between pages and can be reenabled. Fluent Filled icons inherit the clock gray. Hairline menu, close, arrows, download, external-link, play/pause and player controls use original SVG geometry.

## Regression checks
The full page sweep covers 14 cases plus home/projects/about at eight widths from 375px to 2560px. Additional checks cover language persistence, route/section menu states, legacy links, refresh, mobile menu, case closing, lightbox and film-player navigation. No JavaScript page errors. Build, JS syntax checks and git diff --check pass.
