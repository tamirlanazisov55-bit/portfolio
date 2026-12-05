# Reference navigation refresh

Use charlieaufmann.com as the visual/hover reference: #171717 rounded surface, 8px inner padding, white semibold labels, flat white 20% hover capsules and a soft external shadow. No inset glow and no permanently selected section. User explicitly chose to keep our navigation at the top.

- [x] Replace the navigation surface/hover recipe and remove pill glow layers.
- [x] Remove section-selection indicator CSS/JS and persistent visual active classes; preserve accessible current-location information and anchor behavior.
- [x] Adapt the language control to flat surfaces while keeping its selected-language semantics.
- [x] Preserve the mobile 60px minimum and working menu, existing CTA recipe, case navigation, language switching and hover sounds.
- [x] Check neutral/hover/focus/scroll states, exact reference colors, top placement, mobile controls and publication to main.

Reference measurements from the live browser: navigation background rgb(23,23,23), radius 100px, padding 8px, desktop item height 32px, horizontal item padding 10px, text white 14px/600 with -0.02em tracking; hover background rgba(255,255,255,0.2), no item shadow/transform/color change. Container shadow: rgba(0,0,0,.004) 0 .722625px 2.45692px, rgba(0,0,0,.02) 0 2.74624px 9.33722px, rgba(0,0,0,.08) 0 12px 40.8px.

Validation completed: reference surface/hover colors, padding, 32px desktop item height, 14px/600 white labels, stable hover geometry, no inset shadow and no route selection. Checked top positioning, language switching, home-section anchors, accessible current-location information, case closing and mobile menus at 320/390/760px with >=60px controls. No JS errors or horizontal overflow. Neutral/hover/mobile screenshots inspected. Build, JS syntax and git diff --check pass.
