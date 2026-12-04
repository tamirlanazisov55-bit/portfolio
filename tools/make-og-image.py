#!/usr/bin/env python3
"""Собирает картинку-превью для соцсетей (1200x630) из портрета и текста.

Запуск:  python3 tools/make-og-image.py [путь-к-шрифту.ttf]

Результат: assets/og/og-default.jpg — используется в og:image на главной и в CV.
Шрифт не обязателен: без него возьмётся системный, картинка всё равно соберётся.
"""
import sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
W, H = 1200, 630
BG = (255, 255, 255)
INK = (17, 17, 17)
MUTED = (110, 110, 110)
FAINT = (150, 150, 150)

DEFAULT_FONTS = [
    Path("/Users/tamirlan/Downloads/Inter/Inter-VariableFont_opsz,wght.ttf"),
    Path("/Library/Fonts/Inter.ttf"),
    Path("/System/Library/Fonts/Helvetica.ttc"),
    Path("/System/Library/Fonts/Supplemental/Arial.ttf"),
]


def find_font(explicit=None):
    for candidate in ([Path(explicit)] if explicit else []) + DEFAULT_FONTS:
        if candidate.exists():
            return str(candidate)
    return None


def load(font_path, size, weight=None):
    if not font_path:
        return ImageFont.load_default()
    font = ImageFont.truetype(font_path, size)
    # Вариативный Inter: задаём ось насыщенности, если она есть
    if weight is not None and "Variable" in font_path:
        try:
            font.set_variation_by_axes([weight])
        except Exception:
            pass
    return font


def main():
    font_path = find_font(sys.argv[1] if len(sys.argv) > 1 else None)
    if not font_path:
        print("шрифт не найден — использую встроенный")
    else:
        print("шрифт:", font_path)

    card = Image.new("RGB", (W, H), BG)
    draw = ImageDraw.Draw(card)

    # Портрет: по всей высоте карточки у правого края.
    # Сначала сплющиваем альфу на цвет фона и только потом ресайзим: если уменьшать RGBA,
    # LANCZOS даёт светлую окантовку вдоль жёсткой границы маски.
    source = Image.open(ROOT / "assets" / "portrait-hover-base.png").convert("RGBA")
    flattened = Image.new("RGB", source.size, BG)
    flattened.paste(source, (0, 0), source)
    scale = H / flattened.height
    portrait = flattened.resize((round(flattened.width * scale), H), Image.LANCZOS)
    card.paste(portrait, (W - portrait.width - 40, 0))

    f_name = load(font_path, 46, weight=600)
    f_role = load(font_path, 26, weight=400)
    f_site = load(font_path, 20, weight=400)

    draw.text((72, 78), "Азисов Тамирлан", font=f_name, fill=INK)
    draw.text((74, 142), "Digital Brand Designer", font=f_role, fill=MUTED)

    # Тонкая линия-разделитель и подпись сайта
    draw.line((74, H - 104, 74 + 52, H - 104), fill=(190, 190, 190), width=1)
    draw.text((74, H - 84), "tamirlan.space", font=f_site, fill=FAINT)

    out = ROOT / "assets" / "og" / "og-default.jpg"
    out.parent.mkdir(parents=True, exist_ok=True)
    card.save(out, "JPEG", quality=90, optimize=True, progressive=True)
    print("готово:", out, out.stat().st_size // 1024, "KB")


if __name__ == "__main__":
    main()
