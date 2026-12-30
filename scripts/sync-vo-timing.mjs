#!/usr/bin/env node
/**
 * Sinkronkan durasi VO asli (public/vo/<slug>/timing.json hasil generate-vo.ts)
 * ke lib/manifest.json: hookAudioSec, milestones[].audioSec, premiumChapters[].audioSec,
 * verdict.audioSec, aftermath.audioSec. Nilai = chapterDurationMs/1000 (audio+jeda).
 * Pakai: node scripts/sync-vo-timing.mjs [slug ...]   (tanpa arg = semua slug ber-timing.json)
 * Setelah ini jalankan `npm run manifests` agar lib/manifest-narasi/visual ikut sinkron.
 */
import { readFileSync, writeFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const CHANNELS = ["timenull", "korex", "excode"];
const findContentDir = (slug) => {
  for (const ch of CHANNELS) {
    const d = join(root, "src/content", ch, slug);
    if (existsSync(join(d, "lib", "manifest.json"))) return d;
  }
  const up = join(root, "src/content/_uploaded", slug);
  if (existsSync(join(up, "lib", "manifest.json"))) return up;
  if (existsSync(join(up, "manifest.json"))) return up;
  return null;
};

const allSlugs = [];
for (const ch of CHANNELS) {
  const base = join(root, "src/content", ch);
  if (!existsSync(base)) continue;
  for (const d of readdirSync(base)) {
    if (d === "assets" || !statSync(join(base, d)).isDirectory()) continue;
    if (existsSync(join(root, "public/vo", d, "timing.json"))) allSlugs.push(d);
  }
}
const slugs = process.argv.slice(2).length ? process.argv.slice(2) : allSlugs.sort();
const sec = (ms) => Math.round((ms / 1000) * 1000) / 1000;

for (const slug of slugs) {
  const timingPath = join(root, "public/vo", slug, "timing.json");
  if (!existsSync(timingPath)) { console.error(`SKIP ${slug}: ${timingPath} tidak ada — generate VO dulu.`); continue; }
  const timing = JSON.parse(readFileSync(timingPath, "utf8"));
  const byId = Object.fromEntries(timing.chapters.map((c) => [c.id, c]));
  const dir = findContentDir(slug);
  if (!dir) { console.error(`SKIP ${slug}: manifest.json tidak ditemukan`); continue; }
  const manPath = existsSync(join(dir, "lib", "manifest.json")) ? join(dir, "lib", "manifest.json") : join(dir, "manifest.json");
  const m = JSON.parse(readFileSync(manPath, "utf8"));
  const apply = (arr) => (arr ?? []).forEach((ch, i) => {
    const t = byId[`bab-${i + 1}`];
    if (t) ch.audioSec = sec(t.chapterDurationMs);
  });
  apply(m.milestones); apply(m.premiumChapters);
  if (byId.prolog) m.hookAudioSec = sec(byId.prolog.chapterDurationMs);
  if (byId.vonis) m.verdict.audioSec = sec(byId.vonis.chapterDurationMs);
  if (byId.sesudahnya) m.aftermath.audioSec = sec(byId.sesudahnya.chapterDurationMs);
  writeFileSync(manPath, JSON.stringify(m, null, 1) + "\n", "utf8");
  console.log(`${slug}: hookAudioSec=${m.hookAudioSec} bab=[${(m.premiumChapters ?? m.milestones).map((c) => c.audioSec).join(", ")}] vonis=${m.verdict.audioSec} sesudahnya=${m.aftermath.audioSec}`);
}
