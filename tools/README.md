# tools — служебные скрипты сайта

Сайт статический, без сборщика. Эти три скрипта закрывают то, что раньше делалось руками.

## Что запускать перед пушем

```bash
node tools/build.mjs
```

Он делает два шага:

1. **`seo.mjs`** — пересобирает блок SEO в `<head>` каждой страницы (description, canonical,
   Open Graph, Twitter Card) и обновляет `robots.txt` + `sitemap.xml`.
   Описания кейсов берутся из `cases-data.js` → `summary.ru`, картинка превью — из `cover`.
2. **`version-assets.mjs`** — считает sha1 от содержимого `styles.css`, `script.js`,
   `cases.js`, `cases-data.js` и проставляет `?v=<хеш>` во всех HTML.

Блок SEO в HTML обёрнут маркерами `<!-- seo:start -->` … `<!-- seo:end -->` —
это генерируемый код, правки в нём затрутся при следующем запуске.
Меняй `tools/seo.mjs` (тексты главной и CV лежат там) или `cases-data.js` (кейсы).

## Картинки

```bash
python3 tools/optimize-images.py   # WebP под фактический размер отрисовки
python3 tools/make-og-image.py     # превью 1200x630 для соцсетей
```

`optimize-images.py` держит список `JOBS`: файл → целевой размер → качество WebP.
Размеры подобраны так, чтобы хватало 2× от CSS-размера (Retina). Оригиналы `.png`
остаются в репозитории: они источник истины и фолбэк.

`make-og-image.py` собирает `assets/og/og-default.jpg` из портрета и подписи.
Шрифт ищется в `~/Downloads/Inter` и системных путях; можно передать свой:
`python3 tools/make-og-image.py /путь/к/шрифту.ttf`.

## Если менял стили или скрипты

После `node tools/build.mjs` версии `?v=` обновятся сами — вручную ничего поднимать не нужно.

## Проверка после правок

```bash
python3 -m http.server 8787
```

Открыть `http://127.0.0.1:8787/`. Учти: локальный сервер не умеет «красивые» адреса
вида `/cv` и `/cases/redgevity` — на GitHub Pages они работают, локально дадут 404.

## Шрифт

В репозитории лежит `assets/fonts/inter-var.woff2` — вариативный Inter (оси opsz/wght),
subset под латиницу, кириллицу и типографику сайта. Раньше в CSS было только имя `Inter`
в стеке, файла не было, и каждый браузер подставлял своё: macOS — SF Pro, Windows — Segoe UI.
Из-за этого текст на разных машинах выглядел по-разному.

Пересобрать subset (нужен `fonttools` и `brotli`):

```bash
python3 -m venv /tmp/fontenv
/tmp/fontenv/bin/pip install fonttools brotli
/tmp/fontenv/bin/pyftsubset Inter-VariableFont_opsz,wght.ttf \
  --unicodes="U+0020-007E,U+00A0-024F,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0300-0301,U+0304,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2000-206F,U+20AC,U+2116,U+2122,U+2190-21FF,U+2212,U+2215,U+2260,U+2264,U+2265,U+25A0-25FF,U+FEFF,U+FFFD" \
  --layout-features="kern,liga,clig,calt,ccmp,locl,mark,mkmk,onum,pnum,tnum,frac,numr,dnom,ordn,zero,ss01,ss02,ss03,ss04" \
  --flavor=woff2 --output-file=assets/fonts/inter-var.woff2
```

Проверить, что все символы сайта покрыты шрифтом (иначе часть текста отрисуется
системным шрифтом — снова «вразнобой»):

```bash
/tmp/fontenv/bin/python - <<'PY'
import glob, re, html
from fontTools.ttLib import TTFont
cmap = set(TTFont('assets/fonts/inter-var.woff2').getBestCmap())
text = ''.join(html.unescape(re.sub(r'<[^>]+>|[\s\S]*?', ' ', open(p, encoding='utf-8').read()))
               for p in glob.glob('**/*.html', recursive=True))
print('нет в шрифте:', sorted({c for c in text if ord(c) > 32 and ord(c) not in cmap}) or 'все покрыты')
PY
```

Лицензия шрифта — рядом, в `assets/fonts/OFL.txt`.
