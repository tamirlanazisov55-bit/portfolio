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
