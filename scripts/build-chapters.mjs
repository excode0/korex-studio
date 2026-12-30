#!/usr/bin/env node
/**
 * Bangun chapters.json kanonis (sumber VO) untuk konten yang belum punya,
 * dari manifest.json yang sudah terkurasi bersumber.
 *
 * Prinsip (22 Des 2026): narasi TIDAK dikarang ulang bebas — baris yang sudah
 * ada di manifest (milestones/premiumChapters + verdict + aftermath) dipakai
 * apa adanya, dengan atribusi di dalamnya utuh. Yang dibuang adalah filler
 * expandLines() generik ("Tapi cerita belum selesai", pool atribusi, dll)
 * yang selama ini disisipkan lib/story.ts untuk bab tanpa premiumChapters:
 * setelah skrip ini, manifest mendapat premiumChapters = baris asli,
 * sehingga buildChapters() tidak lagi menyisipkan filler.
 *
 * chapters.json memakai skema yang sama dengan 3 konten dossier
 * (hook, chapters[{id,chapter,eventDate,dateLabel,headline,art,highlight,lines}], verdict, aftermath).
 * Klaim per baris tidak dikarang: claims[] hanya diisi bila manifest-narasi
 * lama memuatnya untuk bab yang sama; selain itu dibiarkan kosong dan
 * atribusi tetap terbaca dari teks baris + bab SUMBER.
 *
 * Pakai: node scripts/build-chapters.mjs [slug ...]  (tanpa arg = semua slug tanpa chapters.json)
 */
import { readdirSync, readFileSync, writeFileSync, existsSync, statSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const CHANNELS = ["timenull", "korex", "excode"];
const wanted = process.argv.slice(2);
const dirs = [];
for (const ch of CHANNELS) {
  const base = join(root, "src/content", ch);
  if (!existsSync(base)) continue;
  for (const d of readdirSync(base)) {
    if (d === "assets" || !statSync(join(base, d)).isDirectory()) continue;
    if (!wanted.length || wanted.includes(d)) dirs.push({ slug: d, dir: join(base, d) });
  }
}

for (const { slug, dir } of dirs) {
  const libDir = join(dir, "lib");
  const manPath = join(libDir, "manifest.json");
  if (!existsSync(manPath)) continue;
  const m = JSON.parse(readFileSync(manPath, "utf8"));
  if (existsSync(join(libDir, "chapters.json"))) { console.log(`SKIP ${slug}: chapters.json sudah ada`); continue; }
  const src = m.premiumChapters ?? m.milestones;
  // claims dari manifest-narasi lama bila tersedia (per bab, dicocokkan urutan)
  let narasiClaims = [];
  const narPath = join(libDir, "manifest-narasi.json");
  if (existsSync(narPath)) {
    try {
      const nar = JSON.parse(readFileSync(narPath, "utf8"));
      narasiClaims = (nar.chapters ?? []).filter((c) => c.id !== "prolog" && c.id !== "sumber" && c.id !== "vonis" && c.id !== "sesudahnya").map((c) => c.claims ?? []);
    } catch { narasiClaims = []; }
  }
  const chapters = src.map((c, i) => ({
    id: `bab-${i + 1}`,
    chapter: c.chapter,
    ...(c.eventDate ? { eventDate: c.eventDate } : {}),
    dateLabel: c.dateLabel,
    headline: c.headline,
    art: c.art,
    highlight: c.highlight ?? [],
    lines: c.lines,
    ...(narasiClaims[i]?.length ? { claims: narasiClaims[i] } : {}),
  }));
  const doc = {
    slug,
    version: "editorial-1.0-rebuild",
    editorialNote: "Dibangun 22 Des 2026 oleh scripts/build-chapters.mjs dari baris manifest.json yang sudah ada (sumber terkurasi per kasus, lihat bab SUMBER). Tidak ada klaim baru yang dikarang dalam rebuild ini; atribusi di dalam baris dipertahankan. Filler otomatis expandLines() tidak lagi dipakai karena manifest kini punya premiumChapters.",
    eraStart: m.eraStart,
    verificationDate: "2026-12-22",
    hook: m.hook,
    statusNote: m.statusNote,
    summary: m.summary,
    chapters,
    verdict: { id: "vonis", chapter: "PUTUSAN", ...(m.verdict.eventDate ? { eventDate: m.verdict.eventDate } : {}), dateLabel: m.verdict.dateLabel ?? "", headline: m.verdict.headline, art: m.verdict.art, highlight: m.verdict.highlight ?? [], lines: m.verdict.lines },
    aftermath: { id: "sesudahnya", chapter: "SESUDAHNYA", ...(m.aftermath.eventDate ? { eventDate: m.aftermath.eventDate } : {}), dateLabel: m.aftermath.dateLabel ?? "", headline: m.aftermath.headline, art: m.aftermath.art, highlight: m.aftermath.highlight ?? [], lines: m.aftermath.lines },
  };
  writeFileSync(join(libDir, "chapters.json"), JSON.stringify(doc, null, 1) + "\n", "utf8");
  // premiumChapters di manifest = baris asli (tanpa filler expandLines)
  if (!m.premiumChapters) {
    m.premiumChapters = src.map((c) => {
      const out = { chapter: c.chapter, day: c.day, dateLabel: c.dateLabel, headline: c.headline, lines: c.lines, art: c.art };
      if (c.highlight) out.highlight = c.highlight;
      if (c.eventDate) out.eventDate = c.eventDate;
      return out;
    });
    writeFileSync(manPath, JSON.stringify(m, null, 1) + "\n", "utf8");
  }
  console.log(`OK ${slug}: ${chapters.length} bab kronologi, folder chapters.json dibuat`);
}
