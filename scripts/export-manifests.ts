#!/usr/bin/env tsx
/**
 * Ekspor manifest per konten ke folder kontennya:
 *   src/content/kriminal/<slug>/manifest-narasi.json  (bab, narasi, timing, chunk caption)
 *   src/content/kriminal/<slug>/manifest-visual.json  (spec direktur, komposisi, cue, registry aset)
 * Plus ringkasan & registry aset gabungan di docs/manifests/.
 * Jalankan: npm run manifests
 */
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { ALL_CASES } from "../src/content/index";
import { buildChapters, captionChunks, chapterFrames, totalFrames } from "../src/lib/story";
import { buildCaseManifest, buildAssetRegistry } from "../src/lib/manifest";
import { CONTENT_SCENES, DOSSIER_SCENES, BESPOKE_SPECS } from "../src/content/registry";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const docsDir = join(root, "docs/manifests");
mkdirSync(docsDir, { recursive: true });

const summary = [];
let photos = 0;
let placeholders = 0;
let chapters = 0;

for (const c of ALL_CASES) {
  const dir = existsSync(join(root, "src/content/timenull", c.slug))
    ? join(root, "src/content/timenull", c.slug)
    : existsSync(join(root, "src/content/korex", c.slug))
      ? join(root, "src/content/korex", c.slug)
      : existsSync(join(root, "src/content/excode", c.slug))
        ? join(root, "src/content/excode", c.slug)
        : join(root, "src/content/_uploaded", c.slug);
  const category = dir.includes("_uploaded") ? "_uploaded" : (c.channel ?? "timenull");
  const bespokeIds = new Set([
    ...Object.keys(CONTENT_SCENES[c.slug] ?? {}),
    ...Object.keys(DOSSIER_SCENES[c.slug] ?? {}),
  ]);
  const chs = buildChapters(c);
  const total = totalFrames(c);
  let at = 0;
  const narasi = {
    slug: c.slug, title: c.title, category, fps: 30,
    timingSource: chs.some((ch) => ch.audioDurationSec !== undefined) ? "audio" : "estimated-word-paced",
    audioAvailable: chs.some((ch) => ch.audioDurationSec !== undefined),
    totalFrames: total, totalSeconds: Math.round((total / 30) * 10) / 10,
    chapters: chs.map((ch) => {
      const dur = chapterFrames(ch);
      const start = at; at += dur;
      return {
        id: ch.id, kind: ch.kind, chapter: ch.chapter, day: ch.day, dateLabel: ch.dateLabel,
        headline: ch.headline, lines: ch.lines, audioSec: ch.audioDurationSec ?? null,
        startFrame: start, durationFrames: dur,
        chunks: captionChunks(ch.lines).map((text, i) => ({ index: i, text })),
      };
    }),
  };

  const m = buildCaseManifest(c, bespokeIds);
  const visual = {
    slug: c.slug, title: c.title, category,
    compositionSet: [...new Set(m.chapters.map((ch) => ch.director.composition))],
    bespoke: m.counts.bespokeChapters > 0,
    chapters: m.chapters.map((ch) => ({
      id: ch.id, startFrame: ch.startFrame, durationFrames: ch.durationFrames,
      visualType: ch.visualType, bespoke: ch.bespoke, director: ch.director,
      events: ch.events, cues: ch.cues,
    })),
    assets: m.assets,
  };

  writeFileSync(join(dir, "lib", "manifest-narasi.json"), JSON.stringify(narasi, null, 1) + "\n", "utf8");
  writeFileSync(join(dir, "lib", "manifest-visual.json"), JSON.stringify(visual, null, 1) + "\n", "utf8");

  photos += m.counts.photos;
  placeholders += m.counts.placeholders;
  chapters += chs.length;
  summary.push({
    slug: c.slug, title: c.title, category, timingSource: m.timingSource,
    totalSeconds: m.totalSeconds, chapters: m.chapters.length, ...m.counts,
  });
}

writeFileSync(join(docsDir, "summary.json"), JSON.stringify(summary, null, 1) + "\n", "utf8");
const allAssets = ALL_CASES.flatMap((c) => buildAssetRegistry(c));
writeFileSync(join(docsDir, "assets.json"), JSON.stringify(allAssets, null, 1) + "\n", "utf8");
writeFileSync(join(docsDir, "director-specs-sambo.json"), JSON.stringify(BESPOKE_SPECS["kasus-duren-tiga-sambo"] ?? {}, null, 1) + "\n", "utf8");
writeFileSync(join(docsDir, "director-specs-angeline-bali.json"), JSON.stringify(BESPOKE_SPECS["angeline-bali"] ?? {}, null, 1) + "\n", "utf8");

console.log(`Manifest diperbarui: ${ALL_CASES.length} konten · ${chapters} bab · foto ${photos} · placeholder ${placeholders}`);
console.log(`Registry aset: ${allAssets.length} entri (verified ${allAssets.filter((a) => a.verification === "verified").length})`);
console.log("Ditulis: src/content/{channel}/<slug>/lib/manifest-{narasi,visual}.json + docs/manifests/summary.json");
