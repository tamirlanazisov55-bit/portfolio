#!/usr/bin/env python3
"""OG 1200x630: white background, one centered line in Allo Regular.

Run: python3 tools/make-og-image.py [optional-font-path]
Requires Pillow with FreeType/WOFF2 support; Node reads the existing case data.
Commit the generated images, then run node tools/build.mjs to update metadata.
"""
import json
import subprocess
import sys
from pathlib import Path
from PIL import Image, ImageChops, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
WIDTH, HEIGHT = 1200, 630
FONT_SIZE = 44
INK = (28, 28, 28)


def load_font(path, size):
    font = ImageFont.truetype(str(path), size)
    try:
        axes = font.get_variation_axes()
        values = []
        for axis in axes:
            name = axis["name"].decode().lower()
            value = 400 if "weight" in name else 32 if "optical" in name else axis["default"]
            values.append(max(axis["minimum"], min(axis["maximum"], value)))
        font.set_variation_by_axes(values)
    except OSError:
        pass  # An explicitly supplied static font has no variation axes.
    return font


def render(label, font_path):
    card = Image.new("RGB", (WIDTH, HEIGHT), "white")
    draw = ImageDraw.Draw(card)
    font = load_font(font_path, FONT_SIZE)
    # Keep one line and generous white space for unusually long future titles.
    size = FONT_SIZE
    while draw.textbbox((0, 0), label, font=font)[2] > WIDTH - 160 and size > 24:
        size -= 1
        font = load_font(font_path, size)
    left, top, right, bottom = draw.textbbox((0, 0), label, font=font)
    x = (WIDTH - (right - left)) / 2 - left
    y = (HEIGHT - (bottom - top)) / 2 - top
    draw.text((x, y), label, font=font, fill=INK)
    # Center the actual painted pixels, excluding font side bearings.
    bounds = ImageChops.difference(card, Image.new("RGB", card.size, "white")).getbbox()
    if bounds:
        dx = round(WIDTH / 2 - (bounds[0] + bounds[2]) / 2)
        dy = round(HEIGHT / 2 - (bounds[1] + bounds[3]) / 2)
        centered = Image.new("RGB", card.size, "white")
        centered.paste(card, (dx, dy))
        return centered
    return card


def main():
    font_path = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / "assets/fonts/allo-var.woff2"
    script = """
const fs = require('node:fs'), vm = require('node:vm');
const sandbox = {window: {}};
vm.runInNewContext(fs.readFileSync(process.argv[1], 'utf8'), sandbox);
process.stdout.write(JSON.stringify(sandbox.window.CASES.map(({slug, title}) => ({slug, title}))));
"""
    cases = json.loads(subprocess.check_output(["node", "-e", script, str(ROOT / "cases-data.js")], text=True))
    labels = [("og-default", "Азисов Тамирлан")] + [(f"og-{case['slug']}", case["title"]) for case in cases]
    out = ROOT / "assets/og"
    out.mkdir(parents=True, exist_ok=True)
    for name, label in labels:
        card = render(label, font_path)
        card.save(out / f"{name}.png", optimize=True)
        if name == "og-default":
            # Keep the old URL useful for already shared links.
            card.save(out / "og-default.jpg", quality=95, subsampling=0, optimize=True)
        print(f"{name}.png: {label}")


if __name__ == "__main__":
    main()
