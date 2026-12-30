#!/usr/bin/env node
/**
 * Проставляет ?v=<хеш> у CSS/JS/PDF по содержимому файлов.
 *
 *   node tools/version-assets.mjs
 *
 * Зачем: GitHub Pages кэширует статику, поэтому после правки стилей нужен новый URL.
 * Раньше версию поднимали руками (?v=cases-37) и забывали. Теперь хеш считается
 * из байтов файла и меняется только когда файл реально изменился.
 */
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));

// Ресурсы, которые подключаются в HTML.
const ASSETS = ["scale.js", "styles.css", "icons.js", "sound.js", "cases.js", "cases-data.js", "playground.js", "script.js", "assets/cv/tamirlan-azisov-cv-ru.pdf", "assets/cv/tamirlan-azisov-cv-en.pdf"];

function hashOf(file) {
  const buf = fs.readFileSync(path.join(ROOT, file));
  return crypto.createHash("sha1").update(buf).digest("hex").slice(0, 8);
}

function htmlFiles(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === ".git" || entry.name === "node_modules") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) htmlFiles(full, out);
    else if (entry.name.endsWith(".html")) out.push(full);
  }
  return out;
}

const versions = new Map(ASSETS.map((f) => [f, hashOf(f)]));

let touched = 0;
for (const file of htmlFiles(ROOT)) {
  const before = fs.readFileSync(file, "utf8");
  let after = before;
  for (const [asset, hash] of versions) {
    const name = asset.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    // имя файла с необязательным ?v=... в src/href
    const re = new RegExp(`(["'\\(])([^"'\\)]*?)${name}(?:\\?v=[^"'\\)#]*)?(?=["'\\)#])`, "g");
    after = after.replace(re, (_, lead, prefix) => `${lead}${prefix}${asset}?v=${hash}`);
  }
  if (after !== before) {
    fs.writeFileSync(file, after);
    touched += 1;
  }
}

for (const [asset, hash] of versions) console.log(`${asset} -> ?v=${hash}`);
console.log(`обновлено html-файлов: ${touched}`);
