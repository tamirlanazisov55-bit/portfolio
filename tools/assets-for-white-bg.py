#!/usr/bin/env python3
"""Готовит ассеты под белый фон страницы.

Проблема: часть картинок нарисована на серой подложке #ebebeb, которая
впечена в пиксели. На сером фоне её не видно, на белом она читается
серым прямоугольником (портрет) или серой карточкой (обложки).

Скрипт «отклеивает» подложку: считает, что картинка лежит поверх известного
цвета, восстанавливает по этому предположению альфу и пересобирает картинку
уже на белом (или оставляет прозрачность — для портрета).

Запуск:  python3 tools/assets-for-white-bg.py [--page-bg #ffffff] [--source-bg #ebebeb]
"""
import argparse
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parent.parent

# файл -> режим ("alpha" — сохранить прозрачность, "flatten" — наложить на фон страницы)
ASSETS = {
    "assets/portrait-hover-base.png": "alpha",
    "assets/portrait-hover-overlay.png": "alpha",
    "assets/cases-figma/project-isptech.png": "flatten",
    "assets/cases-figma/project-mellow.png": "flatten",
    "assets/cases/malbert-turk-card.png": "flatten",
}


def parse_hex(value: str) -> np.ndarray:
    value = value.lstrip("#")
    return np.array([int(value[i:i + 2], 16) for i in (0, 2, 4)], dtype=np.float32)


def unkey(path: Path, source_bg: np.ndarray, soft: float = 20.0, blur: float = 0.8):
    """Восстанавливает альфу, считая пиксели наложенными на source_bg."""
    arr = np.asarray(Image.open(path).convert("RGBA")).astype(np.float32)
    rgb, alpha0 = arr[..., :3], arr[..., 3:4]

    dist = np.max(np.abs(rgb - source_bg), axis=2, keepdims=True)
    alpha = np.clip(dist / soft, 0, 1) * (alpha0 / 255.0)

    if blur:
        a_img = Image.fromarray((alpha[..., 0] * 255).astype(np.uint8), "L")
        alpha = np.asarray(a_img.filter(ImageFilter.GaussianBlur(blur))).astype(np.float32)[..., None] / 255.0

    safe = np.maximum(alpha, 1e-3)
    color = np.clip((rgb - source_bg * (1 - alpha)) / safe, 0, 255)
    return color, alpha


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--page-bg", default="#ffffff")
    ap.add_argument("--source-bg", default="#ebebeb")
    args = ap.parse_args()

    page_bg = parse_hex(args.page_bg)
    source_bg = parse_hex(args.source_bg)

    for rel, mode in ASSETS.items():
        src = ROOT / rel
        if not src.exists():
            print(f"skip (нет файла): {rel}")
            continue

        color, alpha = unkey(src, source_bg)
        if mode == "flatten":
            flat = color * alpha + page_bg * (1 - alpha)
            out = Image.fromarray(np.clip(flat, 0, 255).astype(np.uint8), "RGB")
        else:
            out = Image.fromarray(np.concatenate([color, alpha * 255], axis=2).clip(0, 255).astype(np.uint8), "RGBA")

        dst = src.with_suffix(".webp")
        out.save(dst, "WEBP", quality=90, method=5, exact=True)
        print(f"{src.stat().st_size // 1024:5} KB -> {dst.stat().st_size // 1024:5} KB  {dst.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
