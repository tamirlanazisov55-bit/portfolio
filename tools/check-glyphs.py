#!/usr/bin/env python3
"""Проверяет, что все символы сайта есть в веб-шрифте.

Запуск:  python3 tools/check-glyphs.py [шрифт.woff2]

Если какого-то глифа нет, браузер возьмёт его из запасного шрифта — и слово
будет выглядеть набранным вразнобой. Поэтому после правок текста стоит
прогонять эту проверку.

Нужен fontTools:  python3 -m venv /tmp/fontenv && /tmp/fontenv/bin/pip install fonttools brotli
"""
import glob
import html
import re
import sys
from pathlib import Path

try:
    from fontTools.ttLib import TTFont
except ImportError:
    sys.exit("нет fontTools — поставь: /tmp/fontenv/bin/pip install fonttools brotli")

ROOT = Path(__file__).resolve().parent.parent
FONT = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / "assets/fonts/allo-var.woff2"

# текстовые файлы сайта: разметка + данные кейсов
SOURCES = sorted(ROOT.glob("**/*.html")) + [
    ROOT / name for name in ("cases-data.js", "cases.js", "script.js")
]


def visible_text(path: Path) -> str:
    raw = path.read_text(encoding="utf-8", errors="ignore")
    raw = re.sub(r"<script[\s\S]*?</script>", " ", raw)
    raw = re.sub(r"<style[\s\S]*?</style>", " ", raw)
    raw = re.sub(r"<[^>]+>", " ", raw)
    return html.unescape(raw)


def main() -> None:
    cmap = set(TTFont(FONT).getBestCmap())
    chars = set()
    for path in SOURCES:
        if ".git" in path.parts or not path.exists():
            continue
        chars |= set(visible_text(path))

    missing = sorted(c for c in chars if ord(c) > 32 and ord(c) not in cmap)
    print(f"шрифт: {FONT.relative_to(ROOT)}")
    print(f"уникальных символов в тексте: {len(chars)}")
    if not missing:
        print("все символы покрыты ✓")
        return

    print(f"НЕТ В ШРИФТЕ ({len(missing)}):")
    for ch in missing:
        print(f"  {ch!r}  U+{ord(ch):04X}")
    sys.exit(1)


if __name__ == "__main__":
    main()
