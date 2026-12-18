#!/usr/bin/env node
// Compress every PNG/JPEG under public/images to WebP and point images.json at the new files.
//
//   npm run images            convert, move originals to image-originals/
//   npm run images -- --dry   show what would happen, change nothing
//
// Options (env): MAX=1600 (longest side in px), QUALITY=82.
// SVGs and existing .webp files are left alone. Originals are moved, not deleted,
// to image-originals/ (same subfolders), which sits outside public/ so it isn't served.

import { readFile, writeFile, readdir, mkdir, rename, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const PUBLIC = path.join(ROOT, "public");
const IMAGES = path.join(PUBLIC, "images");
const BACKUP = path.join(ROOT, "image-originals");
const JSON_PATH = path.join(ROOT, "data", "images.json");

const DRY = process.argv.includes("--dry");
const MAX = Number(process.env.MAX ?? 1600);
const QUALITY = Number(process.env.QUALITY ?? 82);
const RASTER = /\.(png|jpe?g)$/i;

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else if (RASTER.test(e.name)) out.push(p);
  }
  return out;
}

const kb = (n) => `${(n / 1024).toFixed(0)} KB`;

const files = await walk(IMAGES);
const renamed = new Map(); // "/images/a.png" -> "/images/a.webp"
let before = 0;
let after = 0;

for (const file of files) {
  const out = file.replace(RASTER, ".webp");
  const rel = path.relative(PUBLIC, file);
  const url = "/" + rel.split(path.sep).join("/");
  const outUrl = url.replace(RASTER, ".webp");

  try {
    await stat(out);
    console.warn(`skip  ${rel}: ${path.basename(out)} already exists`);
    continue;
  } catch {}

  const size = (await stat(file)).size;
  const buf = await sharp(file)
    .rotate() // bake in EXIF orientation (phone photos)
    .resize({ width: MAX, height: MAX, fit: "inside", withoutEnlargement: true })
    .webp({ quality: QUALITY, effort: 5 })
    .toBuffer();

  before += size;
  after += buf.length;
  console.log(`${DRY ? "would " : ""}${rel}  ${kb(size)} -> ${kb(buf.length)}`);
  renamed.set(url, outUrl);
  if (DRY) continue;

  await writeFile(out, buf);
  const backup = path.join(BACKUP, path.relative(IMAGES, file));
  await mkdir(path.dirname(backup), { recursive: true });
  await rename(file, backup);
}

// Point images.json at the new files.
const slots = JSON.parse(await readFile(JSON_PATH, "utf8"));
let updated = 0;
for (const slot of Object.values(slots)) {
  const next = renamed.get(slot.src);
  if (next) {
    slot.src = next;
    updated++;
  }
}
if (!DRY) await writeFile(JSON_PATH, JSON.stringify(slots, null, 2) + "\n");

console.log(
  `\n${files.length} images, ${kb(before)} -> ${kb(after)}` +
    (before ? ` (${Math.round((1 - after / before) * 100)}% smaller)` : "") +
    `; ${updated} images.json entries ${DRY ? "would be " : ""}updated.`,
);
if (!DRY && renamed.size) console.log(`Originals moved to ${path.relative(ROOT, BACKUP)}/`);
