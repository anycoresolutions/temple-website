#!/usr/bin/env node
/**
 * Scans public/images/<theme>/<slot>.(jpg|jpeg|png|webp) and writes
 * src/content/images.manifest.json, which the site uses to swap placeholders
 * for real images per theme. public/images/common/<slot>.* is a fallback for
 * every theme. Runs automatically before `dev` and `build`; run `npm run images`
 * after adding files while the dev server is running.
 */
import { readdirSync, statSync, writeFileSync, existsSync, readFileSync } from "node:fs";
import { join, extname, basename } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const dir = join(root, "public", "images");
const out = join(root, "src", "content", "images.manifest.json");
const EXT = [".webp", ".jpg", ".jpeg", ".png"]; // first match wins
const manifest = {};

if (existsSync(dir)) {
  for (const group of readdirSync(dir).sort()) {
    const gdir = join(dir, group);
    if (!statSync(gdir).isDirectory()) continue;
    const files = readdirSync(gdir).filter((f) => EXT.includes(extname(f).toLowerCase()));
    files.sort((a, b) => EXT.indexOf(extname(a).toLowerCase()) - EXT.indexOf(extname(b).toLowerCase()));
    for (const f of files) {
      const key = `${group}/${basename(f, extname(f))}`;
      manifest[key] ??= `/images/${group}/${f}`;
    }
  }
}

const json = JSON.stringify(manifest, null, 2) + "\n";
const prev = existsSync(out) ? readFileSync(out, "utf8") : "";
if (prev !== json) writeFileSync(out, json);
const n = Object.keys(manifest).length;
console.log(`images: ${n} file${n === 1 ? "" : "s"} found in public/images${prev !== json ? " (manifest updated)" : ""}`);
