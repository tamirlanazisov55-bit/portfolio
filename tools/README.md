# tools — служебные скрипты сайта

Сайт статический, без сборщика. Эти скрипты закрывают то, что раньше делалось руками.

## Что запускать перед пушем

```bash
node tools/build.mjs
```

Он делает четыре шага:

1. **`icons.mjs`** — собирает общий SVG-helper из оригинальных файлов Hairline и Fluent в `assets/icons/`.
2. **`case-shells.mjs`** — заранее пишет содержимое кейсов в HTML, чтобы они оставались видимыми при задержке или отказе JavaScript.
3. **`seo.mjs`** — пересобирает блок SEO в `<head>` каждой страницы (description, canonical,
   Open Graph, Twitter Card) и обновляет `robots.txt` + `sitemap.xml`.
   Описания кейсов берутся из `cases-data.js` → `summary.ru`, превью — из `assets/og`.
4. **`version-assets.mjs`** — считает sha1 от содержимого `styles.css`, `script.js`,
   `icons.js`, `sound.js`, `cases.js`, `cases-data.js` и проставляет `?v=<хеш>` во всех HTML.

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

`make-og-image.py` собирает все OG-картинки 1200×630: чистый белый фон и одна
центрированная строка Allo Regular, 44px. На главной и «Обо мне» используется имя,
у кейсов — название проекта из `cases-data.js`. Никаких портретов, логотипов,
линий и дополнительных подписей. Нужен Pillow с поддержкой FreeType/WOFF2.
Шрифт берётся из репозитория (`assets/fonts/allo-var.woff2`); при необходимости
можно передать путь к другому шрифту первым аргументом.

После изменения названий кейсов запусти `python3 tools/make-og-image.py`, затем
`node tools/build.mjs`. SEO-генератор подключит PNG и добавит хеш в URL превью.

## Если менял стили или скрипты

После `node tools/build.mjs` версии `?v=` обновятся сами — вручную ничего поднимать не нужно.

## Проверка после правок

```bash
python3 -m http.server 8787
```

Открыть `http://127.0.0.1:8787/`. Учти: локальный сервер не умеет «красивые» адреса
вида `/cv` и `/cases/redgevity` — на GitHub Pages они работают, локально дадут 404.

## Шрифты

В `assets/fonts/` два шрифта, оба под OFL (лицензии рядом: `OFL-Allo.txt`, `OFL-Inter.txt`):

- `allo-var.woff2` — **основная гарнитура сайта**, Allo 1.2.3 Джоша Пакетта.
  Вариативная: оси `wght` 100–900 и `opsz` 9–32; третья ось `ROND` зафиксирована
  на дефолте 50 при сборке, поэтому в файле её нет.
- `inter-var.woff2` — запасной шрифт (Allo сделан на основе Inter, метрики близкие).
  В обычной загрузке не скачивается: браузер берёт его, только если какого-то
  глифа нет в Allo.

Стек в CSS: `--font-main: Allo, Inter, ui-sans-serif, ...`.

Пересобрать Allo (нужны `fonttools` и `brotli`):

1. Поставить инструменты:

       python3 -m venv /tmp/fontenv
       /tmp/fontenv/bin/pip install fonttools brotli

2. Зафиксировать ось roundness на дефолте:

       /tmp/fontenv/bin/fonttools varLib.instancer AlloVariable.ttf ROND=50 -o /tmp/allo-inst.ttf

3. Собрать subset (ASCII + полная кириллица + типографика, оси wght/opsz сохраняются):

       /tmp/fontenv/bin/pyftsubset /tmp/allo-inst.ttf \
         --unicodes="U+0020-007E,U+00A0-00FF,U+0400-045F,U+0490-0491,U+2010-2027,U+2030-205E,U+20AC,U+2116,U+2190-2199,U+25B6,U+0113" \
         --layout-features="kern,liga,ccmp,locl,mark,mkmk" \
         --flavor=woff2 --output-file=assets/fonts/allo-var.woff2

Брать полную кириллицу, а не только используемые сейчас символы, — иначе при
добавлении нового текста отдельные буквы уедут в запасной шрифт и слово
будет выглядеть набранным вразнобой.

Проверить, что все символы сайта покрыты шрифтом:

       /tmp/fontenv/bin/python tools/check-glyphs.py
