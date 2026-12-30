#!/usr/bin/env node
/**
 * Bangun registry VO untuk sinkronisasi caption Remotion:
 *   src/lib/vo-durations.json  { "<slug>|<unit>": chapterDurationMs }   (dipakai story.ts)
 *   src/lib/vo-registry.json   { byHash: { <fnv1a(unitText)>: {slug, unit, len, prefix, ms, cs} } }
 *        ms/cs = string angka startMs/startChar per kata + sentinel akhir
 *        (endMs kata-i = ms[i+1], endChar kata-i = cs[i+1]) — format string
 *        angka jauh lebih murah diparsing bundler daripada nested array.
 *
 * Sumber: assets/vo/timing.json per konten (fallback public/vo/<slug>/timing.json).
 * FNV-1a di sini harus identik dengan fnv1a di src/lib/timing.ts dan
 * scripts/generate-vo.ts (pengubah registry per slug).
 * Pakai: node scripts/build-vo-registry.mjs
 */
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();

export function fnv1a(text) {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h.toString(16).padStart(8, "0");
}

const durations = {};
const byHash = {};
let slugs = 0;
let units = 0;

for (const channel of ["timenull", "korex", "excode"]) {
  const base = join(root, "src/content", channel);
  if (!existsSync(base)) continue;
  for (const slug of readdirSync(base).filter((x) => x !== "assets").sort()) {
    const assetTiming = join(base, slug, "assets/vo/timing.json");
    const publicTiming = join(root, "public/vo", slug, "timing.json");
    const path = existsSync(assetTiming) ? assetTiming : existsSync(publicTiming) ? publicTiming : null;
    if (!path) continue;
    let timing;
    try {
      timing = JSON.parse(readFileSync(path, "utf8"));
    } catch {
      continue;
    }
    slugs++;
    for (const ch of timing.chapters ?? []) {
      const unit = ch.id;
      durations[`${slug}|${unit}`] = ch.chapterDurationMs ?? ch.durationMs;
      const text = ch.text ?? "";
      const words = ch.words ?? [];
      const ms = words.length ? [...words.map((w) => w.startMs), words[words.length - 1].endMs].join(",") : "";
      const cs = words.length ? [...words.map((w) => w.startChar ?? -1), words[words.length - 1].endChar ?? -1].join(",") : "";
      byHash[fnv1a(text)] = { slug, unit, len: text.length, prefix: text.slice(0, 80), ms, cs };
      units++;
    }
  }
}

writeFileSync(join(root, "src/lib/vo-durations.json"), JSON.stringify({ version: 1, durations }, null, 1) + "\n", "utf8");
// Compact (tanpa indent) — file ini diimpor timing.ts ke bundle; versi pretty 2,4x lebih besar.
writeFileSync(join(root, "src/lib/vo-registry.json"), JSON.stringify({ version: 1, byHash }) + "\n", "utf8");
console.log(`VO registry: ${slugs} slug, ${units} unit, ${Object.keys(durations).length} durasi, ${Object.keys(byHash).length} hash marks`);
