#!/usr/bin/env node
/**
 * Генерирует SEO-разметку и служебные файлы сайта.
 *
 *   node tools/seo.mjs
 *
 * Что делает:
 *   1. Вставляет в <head> каждой страницы блок с description, canonical,
 *      Open Graph и Twitter Card (между маркерами seo:start / seo:end).
 *   2. Пишет robots.txt и sitemap.xml.
 *
 * Описания кейсов берутся из cases-data.js (поле summary), OG-картинки — из assets/og.
 * Повторный запуск безопасен: старый блок заменяется новым.
 */
import fs from "node:fs";
import crypto from "node:crypto";
import path from "node:path";
import vm from "node:vm";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const SITE = "https://tamirlan.space";
const OG_DEFAULT = ogImage("og-default.png");
const BRAND = "Азисов Тамирлан";

const read = (p) => fs.readFileSync(path.join(ROOT, p), "utf8");
const exists = (p) => fs.existsSync(path.join(ROOT, p));

function loadCases() {
  const sandbox = { window: {} };
  vm.runInNewContext(read("cases-data.js"), sandbox, { filename: "cases-data.js" });
  return sandbox.window.CASES || [];
}

/** Local minimal OG artwork, versioned so image caches see content changes. */
function ogImage(name) {
  const relative = `assets/og/${name}`;
  const full = path.join(ROOT, relative);
  if (!fs.existsSync(full)) throw new Error(`Нет ${relative}: запусти python3 tools/make-og-image.py`);
  const hash = crypto.createHash("sha1").update(fs.readFileSync(full)).digest("hex").slice(0, 8);
  return `${SITE}/${relative}?v=${hash}`;
}

const esc = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

/** Фрагмент до ~155 символов: сначала пробуем закончить на границе предложения. */
function clamp(text, max = 155) {
  const flat = String(text || "").replace(/\s+/g, " ").trim();
  if (flat.length <= max) return flat;

  const window = flat.slice(0, max + 20);
  const sentence = window.match(/^[\s\S]*?[.!?](?=\s|$)/);
  if (sentence && sentence[0].length >= 70) return sentence[0].trim();

  const cut = flat.slice(0, max);
  // Нет точки — режем по последней запятой, так фраза не обрывается на полуслове
  const parts = cut.split(", ");
  if (parts.length > 2) {
    const joined = parts.slice(0, -1).join(", ");
    if (joined.length >= 90) return joined + "…";
  }
  const at = cut.lastIndexOf(" ");
  return (at > 60 ? cut.slice(0, at) : cut).replace(/[,.;:—-]$/, "") + "…";
}

function seoBlock({ title, description, url, image, type = "website", imageAlt, noindex, canonical = true }) {
  const lines = [`<meta name="description" content="${esc(description)}" />`];
  // У страниц-редиректов canonical уже стоит в разметке, второй не нужен
  if (canonical) lines.push(`<link rel="canonical" href="${esc(url)}" />`);
  if (noindex) lines.push(`<meta name="robots" content="noindex, follow" />`);
  lines.push(
    `<meta property="og:type" content="${type}" />`,
    `<meta property="og:site_name" content="${esc(BRAND)}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:url" content="${esc(url)}" />`,
    `<meta property="og:locale" content="ru_RU" />`,
    `<meta property="og:locale:alternate" content="en_US" />`
  );
  if (image) {
    lines.push(`<meta property="og:image" content="${esc(image)}" />`);
    lines.push('<meta property="og:image:type" content="image/png" />');
    lines.push('<meta property="og:image:width" content="1200" />');
    lines.push('<meta property="og:image:height" content="630" />');
    if (imageAlt) lines.push(`<meta property="og:image:alt" content="${esc(imageAlt)}" />`);
  }
  lines.push(
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(title)}" />`,
    `<meta name="twitter:description" content="${esc(description)}" />`
  );
  if (image) lines.push(`<meta name="twitter:image" content="${esc(image)}" />`);
  lines.push(`<meta name="theme-color" content="#ebebeb" />`);

  const indented = lines.map((l) => "    " + l).join("\n");
  return `    <!-- seo:start — генерируется \`node tools/seo.mjs\`, руками не правим -->\n${indented}\n    <!-- seo:end -->\n`;
}

function inject(file, block) {
  const full = path.join(ROOT, file);
  let html = fs.readFileSync(full, "utf8");
  html = html.replace(/[ \t]*<!-- seo:start[\s\S]*?<!-- seo:end -->\n?/, "");
  const m = html.match(/<title>[^<]*<\/title>\n/);
  if (!m) throw new Error(`не нашёл <title> в ${file}`);
  html = html.replace(m[0], m[0] + block);
  fs.writeFileSync(full, html);
  return html;
}

function lastmod(file) {
  try {
    const out = execFileSync("git", ["log", "-1", "--format=%cs", "--", file], {
      cwd: ROOT,
      encoding: "utf8",
    }).trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(out)) return out;
  } catch {}
  return new Date().toISOString().slice(0, 10);
}

const cases = loadCases();
const urls = [];

// --- Главная ---
inject(
  "index.html",
  seoBlock({
    title: "Азисов Тамирлан — Digital Brand Designer",
    description:
      "Портфолио digital brand дизайнера: айдентика, сайты и интерфейсы для продуктов. Кейсы Luminous Labs, Mellow, HAQQ, Kinescope, Monite и других.",
    url: `${SITE}/`,
    image: OG_DEFAULT,
    imageAlt: BRAND,
  })
);
urls.push({ loc: `${SITE}/`, priority: "1.0" });

// --- CV ---
inject(
  "about.html",
  seoBlock({
    title: "Обо мне — Тамирлан Азисов, бренд-дизайнер",
    description:
      "Обо мне: digital brand designer с опытом в Embacy, Only digital и VIP Avenue. Айдентика, сайты, интерфейсы, дизайн-системы. Резюме и контакты.",
    url: `${SITE}/about`,
    image: OG_DEFAULT,
    imageAlt: BRAND,
    type: "profile",
  })
);
urls.push({ loc: `${SITE}/about`, priority: "0.8" });

// --- Playground ---
inject(
  "playground.html",
  seoBlock({
    title: "Playground — Тамирлан Азисов",
    description: "Playground: AI-фильмы, кадры и иконки — эксперименты и личные проекты Тамирлана Азисова.",
    url: `${SITE}/playground`,
    image: OG_DEFAULT,
    imageAlt: BRAND,
  })
);
urls.push({ loc: `${SITE}/playground`, priority: "0.7" });

// --- Редиректы-заглушки: пусть не индексируются ---
for (const [file, url] of [
  ["projects.html", `${SITE}/projects`],
  ["malbert.html", `${SITE}/malbert`],
]) {
  inject(
    file,
    seoBlock({
      title: "Азисов Тамирлан",
      description: "Раздел портфолио.",
      url,
      image: OG_DEFAULT,
      noindex: true,
      canonical: false,
    })
  );
}

// --- Кейсы ---
for (const item of cases) {
  const file = `cases/${item.slug}.html`;
  if (!exists(file)) {
    console.warn(`пропуск: нет файла ${file}`);
    continue;
  }
  const title = `${item.title} — ${BRAND}`;
  const summary = item.summary?.ru ? clamp(item.summary.ru) : clamp(item.subtitle?.ru || title);
  const image = ogImage(`og-${item.slug}.png`);
  inject(
    file,
    seoBlock({
      title,
      description: summary,
      url: `${SITE}/cases/${item.slug}`,
      image,
      imageAlt: item.title,
      type: "article",
    })
  );
  urls.push({ loc: `${SITE}/cases/${item.slug}`, priority: "0.7" });
}

// --- robots.txt ---
fs.writeFileSync(
  path.join(ROOT, "robots.txt"),
  `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`
);

// --- sitemap.xml ---
const entries = urls
  .map(
    ({ loc, priority }) =>
      `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${lastmod(
        loc === `${SITE}/` ? "index.html" : loc.replace(`${SITE}/`, "").replace(/^$/, "index.html")
      )}</lastmod>\n    <priority>${priority}</priority>\n  </url>`
  )
  .join("\n");

fs.writeFileSync(
  path.join(ROOT, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`
);

console.log(`обновлено страниц: ${urls.length + 2}`);
console.log(`кейсов: ${cases.length}`);
console.log("написаны robots.txt и sitemap.xml");
