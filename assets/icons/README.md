# Interface icons

- Hairline UI original outline SVGs: https://github.com/Hairline-UI/hairline-icons/tree/main/svg — MIT, license in hairline/LICENSE.
- Microsoft Fluent UI System Icons, Speaker 2 and Speaker Off, 20px Filled: https://github.com/microsoft/fluentui-system-icons/tree/main/assets — MIT, license in fluent/LICENSE.

`node tools/icons.mjs` generates icons.js. Geometry is preserved; Fluent's fixed fill is changed to currentColor so the sound toggle follows the clock's gray. Brand/client logos and project artwork are not interface icons.
