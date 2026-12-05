# Grid, links and about refinement

- [x] Remove decorative external arrows from runtime links and generated case shells; remove the download arrow from the text PDF action.
- [x] Give project and canvas grids equal row/column gaps: 8px scaled on desktop, 12px on mobile. Captions keep their internal spacing.
- [x] Arrange About as name, existing bilingual description, PDF button; remove the location/role subtitle.
- [x] Normalize SVG ink bounds at build time without changing paths or painted scale. Share the helper between runtime icons and pre-rendered case shells. Let bare controls size to ink and keep expanded vertical targets. Use identical arrows in image/video popups.
- [x] Set button/label typography to Regular 400 with Allo and 0.02em tracking; preserve heading weights.
- [x] Verify visible edge alignment, both grid axes, About order in RU/EN, button weights, safe case shells, image/video navigation and mobile layout. Build, publish to main and verify live.

Validation: browser checks at 320/390/760/768/1440px passed for both grid axes (measured card rectangles), visible icon edges, Regular button labels, bilingual About order and text-only links. All 14 fallback case shells passed with JavaScript disabled. Image/video popups share arrow glyphs and positions; navigation, Escape/backdrop and focus restoration passed at 390/768/1440/2560px. Publication/live verification follows.
