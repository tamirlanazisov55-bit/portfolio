#!/usr/bin/env python3
"""Готовит WebP-версии тяжёлых изображений под фактический размер отрисовки.

Запуск:  python3 tools/optimize-images.py

Скрипт идемпотентен: перегенерирует .webp рядом с исходными .png/.jpg.
Оригиналы не удаляются — они остаются фолбэком и источником истины.
"""
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent

# Цвет страницы — им подменяем RGB у полностью прозрачных пикселей,
# чтобы при уменьшении не тянуло чёрный ореол из-под прозрачности.
PAGE_BG = (235, 235, 235)

# (путь, целевой размер, режим)
#   ("min", N) — меньшая сторона = N px (картинка кропится через object-fit: cover)
#   ("max", N) — большая сторона = N px
JOBS = [
    # Портреты: .portrait-stage = 334x358 CSS px -> 2x = 668x716,
    # исходники уже подходящего размера, поэтому только пережимаем без ресайза.
    ("assets/portrait-hover-base.png", ("keep", 0), 90),
    ("assets/portrait-hover-overlay.png", ("keep", 0), 90),
    ("assets/portrait.png", ("keep", 0), 90),
    # Кружки-орбиты: рисуются 56-80 px -> 2x
    ("assets/avatar-orbit-01.png", ("min", 160), 88),
    ("assets/avatar-orbit-02.png", ("min", 160), 88),
    ("assets/avatar-orbit-03.png", ("min", 160), 88),
    ("assets/avatar-orbit-04.png", ("min", 160), 88),
    ("assets/avatar-orbit-05.png", ("min", 160), 88),
    ("assets/avatar-orbit-under.png", ("min", 160), 88),
]


def neutralize_transparent(image, color=PAGE_BG):
    """Красит RGB прозрачных пикселей в цвет страницы, сохраняя альфу."""
    if image.mode != "RGBA":
        return image
    alpha = image.getchannel("A")
    empty = alpha.point(lambda a: 255 if a == 0 else 0)
    solid = Image.new("RGB", image.size, color)
    rgb = Image.composite(solid, image.convert("RGB"), empty)
    result = rgb.convert("RGBA")
    result.putalpha(alpha)
    return result


def target_size(size, mode):
    w, h = size
    kind, n = mode
    if kind == "keep":
        return size
    if kind == "min":
        base = min(w, h)
    else:
        base = max(w, h)
    if base <= n:
        return size
    k = n / base
    return (max(1, round(w * k)), max(1, round(h * k)))


def main():
    # Артефакты футера: рисуются до ~492 px -> берём с запасом 640 px
    for png in sorted((ROOT / "assets/footer-artifacts").glob("artifact-*.png")):
        JOBS.append((str(png.relative_to(ROOT)), ("max", 640), 82))

    total_before = total_after = 0
    for rel, mode, quality in JOBS:
        src = ROOT / rel
        if not src.exists():
            print(f"skip (нет файла): {rel}")
            continue
        before = src.stat().st_size
        dst = src.with_suffix(".webp")
        with Image.open(src) as im:
            im = im.convert("RGBA" if im.mode in ("RGBA", "LA", "P") else "RGB")
            im = neutralize_transparent(im)
            new_size = target_size(im.size, mode)
            if new_size != im.size:
                im = im.resize(new_size, Image.LANCZOS)
            im.save(dst, "WEBP", quality=quality, method=6, exact=True)
        after = dst.stat().st_size
        total_before += before
        total_after += after
        print(f"{before/1048576:6.2f} MB -> {after/1024:6.1f} KB  {new_size[0]}x{new_size[1]}  {dst.relative_to(ROOT)}")

    if total_before:
        print(f"\nитого: {total_before/1048576:.2f} MB -> {total_after/1048576:.2f} MB "
              f"({100 - total_after * 100 / total_before:.0f}% меньше)")


if __name__ == "__main__":
    main()
