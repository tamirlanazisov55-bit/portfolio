// Pre-render readable case content and navigation. JS progressively adds galleries/players.
import fs from 'node:fs';
import { renderIcon } from './icon-svg.mjs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, 'cases-data.js'), 'utf8'), sandbox);
const cases = sandbox.window.CASES;
const esc = value => String(value ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const pick = (value, lang = 'ru') => value && typeof value === 'object' ? value[lang] || value.ru || '' : value || '';
const text = (tag, cls, value) => `<${tag} class="${cls}" data-ru="${esc(pick(value))}" data-en="${esc(pick(value, 'en'))}">${esc(pick(value))}</${tag}>`;
const src = value => /^(https?:)?\/\//.test(value) || value.startsWith('./') || value.startsWith('/') ? value : `https://mir-s3-cdn-cf.behance.net/project_modules/${value}`;
const icon = name => renderIcon(fs.readFileSync(path.join(root, 'assets/icons/hairline', `${name}.svg`), 'utf8'), name);
const image = (value, eager = false, alt = '') => `<img class="case-media-img is-loaded" src="${esc(src(value))}" alt="${esc(alt)}" loading="${eager ? 'eager' : 'lazy'}" decoding="async" />`;
function media(value, index = 0) {
  if (typeof value === 'object') {
    if (value.type === 'film-grid') return `<section class="case-film-grid">${value.items.map(film => `<a class="case-film-tile${film.portrait ? ' is-portrait' : ''}" href="${esc(src(film.src))}" aria-label="${esc(pick(film.title))}">${image(film.poster)}<span class="case-film-play">${icon('play-solid')}</span></a>`).join('')}</section>`;
    const cls = value.type === 'pair' ? 'case-media-pair' : value.type === 'grid' ? `case-grid${value.variant ? ` case-grid-${esc(value.variant)}` : ''}` : 'case-media';
    return `<section class="${cls}">${value.items.map((entry, i) => value.type === 'grid' ? `<a class="case-grid-item" href="${esc(src(entry))}">${image(entry)}</a>` : media(entry, i)).join('')}</section>`;
  }
  if (/\.mp4$/i.test(value)) return `<video class="case-media-file" controls muted loop playsinline preload="none" poster="${esc(src(value.replace(/\.mp4$/i, '.jpg')))}" src="${esc(src(value))}"></video>`;
  if (value.startsWith('v:') || value.startsWith('ccv:')) {
    const [, id, ratio = '1.778'] = value.split(':');
    const player = value.startsWith('ccv:') ? `https://www-ccv.adobe.io/v1/player/ccv/${esc(id)}/embed?api_key=behance1&amp;bgcolor=%23ffffff&amp;background=true` : `https://player.vimeo.com/video/${esc(id)}?background=1&amp;autoplay=1&amp;loop=1&amp;muted=1&amp;dnt=1`;
    return `<div class="case-media-video" style="aspect-ratio:${esc(ratio)}"><iframe src="${player}" title="Video" loading="lazy" allow="autoplay; fullscreen; picture-in-picture"></iframe></div>`;
  }
  return image(value, index < 2);
}
function article(blocks) {
  return `<div class="case-article">${blocks.map(block => {
    if (block.img) return `<figure class="case-article-figure">${media(block.img)}${block.cap ? text('figcaption', 'type-body-s', block.cap) : ''}</figure>`;
    if (block.h) return text('h2', 'case-article-h', block.h);
    if (block.p) return text('p', 'case-article-p', block.p);
    if (block.list) return `<ul class="case-article-list">${block.list.ru.map((entry, i) => text('li', '', { ru: entry, en: block.list.en[i] || entry })).join('')}</ul>`;
    if (block.quote) return `<blockquote class="case-article-quote">${text('p', '', block.quote)}${block.by ? text('cite', 'type-body-s', block.by) : ''}</blockquote>`;
    return '';
  }).join('')}</div>`;
}
for (const item of cases) {
  const inProjects = (item.sections || ['projects']).includes('projects');
  const group = cases.filter(entry => (entry.sections || ['projects']).includes(inProjects ? 'projects' : 'canvas'));
  const position = group.indexOf(item);
  const prev = group[(position - 1 + group.length) % group.length];
  const next = group[(position + 1) % group.length];
  const links = [['website', { ru: 'Сайт', en: 'Website' }], ['behance', 'Behance'], ['medium', 'Medium'], ['telegram', 'Telegram']].filter(([key]) => item[key]).map(([key, label]) => `<a class="case-link" href="${esc(item[key])}" target="_blank" rel="noopener">${text('span', '', label)}</a>`).join('');
  const row = (label, value) => `<div class="case-meta-row">${text('dt', '', label)}<dd>${value}</dd></div>`;
  const metadata = (item.year ? row({ru:'Год',en:'Year'}, esc(item.year)) : '') + row({ru:'Роль',en:'Role'}, text('span','',item.role)) + row({ru:'Клиент',en:'Client'},text('span','',item.client)) + row({ru:'Задачи',en:'Scope'},text('span','',{ru:item.tags.ru.join(', '),en:item.tags.en.join(', ')})) + (links ? row({ru:'Ссылки',en:'Links'},`<span class="case-links">${links}</span>`) : '');
  const content = `\n        <!-- case-shell:start — generated by tools/case-shells.mjs -->
        <div class="case-controls"><a class="pill case-control" href="./cases/${prev.slug}" aria-label="Предыдущий проект">${icon('arrow-left')}</a><a class="pill case-control" href="./cases/${next.slug}" aria-label="Следующий проект">${icon('arrow-right')}</a></div>
        <a class="pill case-close" href="${inProjects ? './#projects' : './playground'}" aria-label="Закрыть кейс">${icon('x')}</a>
        <div class="case-layout"><div class="case-stream">${item.article ? article(item.article) : `<section class="case-media">${item.media.map(media).join('')}</section>`}</div><aside class="case-aside" aria-label="О проекте"><section class="case-hero">${text('h1','case-title',{ru:item.title,en:item.titleEn || item.title})}</section><section class="case-info"><div class="case-summary">${text('p','type-body-l',item.summary)}</div><dl class="case-meta">${metadata}</dl></section></aside></div>
        <!-- case-shell:end -->\n      `;
  const file = path.join(root, 'cases', `${item.slug}.html`);
  const html = fs.readFileSync(file, 'utf8').replace(/(<article\b[^>]*data-case-root[^>]*>)[\s\S]*?(<\/article>)/, (_, open, close) => open + content + close);
  fs.writeFileSync(file, html);
}
console.log(`Pre-rendered cases: ${cases.length}`);
