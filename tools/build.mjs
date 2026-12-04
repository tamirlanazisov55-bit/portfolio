#!/usr/bin/env node
/**
 * Одна команда перед коммитом: обновляет SEO-блоки и версии кэша.
 *
 *   node tools/build.mjs
 *
 * Запускать после правок контента, кейсов, стилей или скриптов.
 * images: если менял картинки, сначала `python3 tools/optimize-images.py`.
 */
import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));

const steps = [
  ["SVG-иконки", ["tools/icons.mjs"]],
  ["HTML кейсов", ["tools/case-shells.mjs"]],
  ["SEO и sitemap", ["tools/seo.mjs"]],
  ["Версии кэша", ["tools/version-assets.mjs"]],
];

for (const [label, args] of steps) {
  process.stdout.write(`\n▸ ${label}\n`);
  const res = spawnSync(process.execPath, args, { cwd: ROOT, stdio: "inherit" });
  if (res.status !== 0) {
    console.error(`\n✗ шаг "${label}" упал`);
    process.exit(res.status ?? 1);
  }
}
console.log("\n✓ готово — можно коммитить");
