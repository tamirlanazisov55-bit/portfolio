// Ink bounds include stroke/caps. Keep the original SVG path and optical size,
// but remove the empty artboard margins from layout and edge alignment.
const inkBounds = {
  'arrow-left': [3.74, 3.405, 13.375, 13.19],
  'arrow-right': [2.885, 3.405, 13.365, 13.19],
  'arrow-up-right': [4.455, 5.125, 10.42, 10.41],
  'chevron-left': [7.64, 4.445, 5.575, 11.11],
  'chevron-right': [6.785, 4.445, 5.565, 11.11],
  download: [1.125, 1.165, 17.75, 17.71002],
  menu: [2.365, 4.125, 15.27, 11.75],
  pause: [2.12497, 2.27435, 15.75006, 15.4513],
  'play-solid': [4.125, 3.67602, 12.00053, 13.21796],
  play: [4.125, 3.67602, 12.00053, 13.21796],
  x: [3.925, 3.925, 12.15, 12.15],
  speaker_2: [2, 2.0039, 15.99696, 15.99172],
  speaker_off: [1.99999, 1.99999, 16.00002, 16.00002],
};
export function renderIcon(svg, name) {
  const bounds = inkBounds[name];
  let attributes = `class="ui-icon" aria-hidden="true" focusable="false" data-icon-name="${name}" `;
  if (bounds) {
    const [x, y, width, height] = bounds;
    svg = svg.replace(/viewBox="[^"]*"/, `viewBox="${x} ${y} ${width} ${height}"`);
    attributes += `style="--icon-width-ratio:${width / 20};--icon-height-ratio:${height / 20}" `;
  }
  return svg.trim().replace(/fill="#212121"/g, 'fill="currentColor"').replace('<svg ', `<svg ${attributes}`);
}
