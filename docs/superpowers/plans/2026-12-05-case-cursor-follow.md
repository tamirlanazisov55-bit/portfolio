# Case cursor label follow

**Goal:** Keep the native link cursor visible and put the existing case label to its right, with a soft trailing motion.

- [x] Restore pointer cursor and position the label with an 18px scaled gap. Keep it inside the viewport, flipping left near the right edge.
- [x] Use time-based exponential interpolation (90ms time constant) while moving; stop the animation when settled or hidden. Enter at the correct offset without flying from a previous card. Keep pointer-events disabled on the label.
- [x] Limit the follower to hover/fine-pointer viewports above 760px. Respect reduced motion and hide/cancel on leave, scrolling away from a card, resize, blur and page exit. Preserve card click/hover behavior and RU/EN labels.
- [x] Verify delayed movement and settling, native cursor, edge placement, click-through, cleanup, canvas, language, reduced motion and mobile behavior. Build, publish to main and verify live.

Validation: browser motion trace confirms an 18px right offset at rest and an intermediate position after 40ms, followed by smooth settling. Native pointer, left-side fallback at viewport edge, animation cancellation after leave/scrolling away, canvas/English text, reduced-motion immediate positioning, native navigation and mobile suppression passed with no JavaScript errors. Publication/live verification follows.

The follower rechecks the card under the stored viewport pointer on scroll, so image-load scroll anchoring cannot cancel a valid hover. Full elapsed-frame timing also handles busy browser frames without accumulating extra lag.
