#!/usr/bin/env tsx
/**
 * QC pipeline KOREX (brief §11) — validasi manifest per scene untuk semua kasus aktif.
 * Dijalankan: `npm run qc` (membutuhkan tsx).
 *
 * Memeriksa yang bisa diperiksa mesin: konsistensi timeline, cue di dalam bab,
 * momen foto tidak terlalu pendek, duplikasi aset dalam satu bab, kredit foto,
 * dan kelengkapan manifest. Yang tidak bisa dinilai mesin (proporsi, rasa sinematik)
 * tetap wajib inspeksi visual dari still — bukan digantikan script ini.
 */
import { ALL_CASES } from "../src/content/cases/index";
import { buildChapters, chapterFrames, totalFrames } from "../src/lib/story";
import { cueWindows } from "../src/lib/timing";
import { buildCaseManifest } from "../src/lib/manifest";

// Catatan: registry komponen (src/content/registry) sengaja TIDAK diimpor di sini
// karena rantai impornya memuat berkas .jpg lokal yang tidak dapat diparsing Node/tsx.
// Flag bespoke manifest diambil dari scene spec (lib/director), bukan dari registry komponen.
const BESPOKE_BY_SLUG = new Map<string, Set<string>>();
for (const c of ALL_CASES) BESPOKE_BY_SLUG.set(c.slug, new Set());
const errors: string[] = [];
const warnings: string[] = [];
const infos: string[] = [];

let totalPhotos = 0;
let totalPlaceholders = 0;
let illustrationOnlyChapters = 0;
let totalChapters = 0;

for (const c of ALL_CASES) {
  const chapters = buildChapters(c);
  const manifest = buildCaseManifest(c, BESPOKE_BY_SLUG.get(c.slug) ?? new Set());
  totalPhotos += manifest.counts.photos;
  totalPlaceholders += manifest.counts.placeholders;

  // 1) timeline: jumlah bab == totalFrames, tidak ada overflow
  const sum = chapters.reduce((a, ch) => a + chapterFrames(ch), 0);
  if (sum !== totalFrames(c)) errors.push(`${c.slug}: totalFrames ${totalFrames(c)} ≠ jumlah bab ${sum}`);

  // 1b) asset registry: lengkap & status jujur (brief §7)
  const expectedAssets = c.cast.length + c.places.length + c.evidence.length;
  if (manifest.assets.length !== expectedAssets) {
    errors.push(`${c.slug}: registry aset ${manifest.assets.length} ≠ data ${expectedAssets}`);
  }
  for (const a of manifest.assets) {
    if (a.verification === "verified" && (!a.imageUrl || !a.credit)) {
      errors.push(`${c.slug}: aset verified tanpa foto/kredit — ${a.id}`);
    }
    if (a.verification === "placeholder-missing" && a.imageUrl) {
      errors.push(`${c.slug}: aset placeholder berfoto (kontradiksi status) — ${a.id}`);
    }
  }

  let at = 0;
  chapters.forEach((ch, ci) => {
    totalChapters++;
    const dur = chapterFrames(ch);
    const mch = manifest.chapters[ci];
    if (!mch || mch.id !== ch.id) errors.push(`${c.slug}/${ch.id}: manifest tidak selaras`);
    if (mch && (mch.startFrame !== at || mch.durationFrames !== dur)) {
      errors.push(`${c.slug}/${ch.id}: manifest start/durasi meleset (${mch?.startFrame}/${mch?.durationFrames} vs ${at}/${dur})`);
    }
    if (!ch.headline.trim() || !ch.lines.length || !ch.lines.join(" ").trim()) {
      errors.push(`${c.slug}/${ch.id}: narasi kosong`);
    }
    if (ch.cues.length === 0 && ch.kind !== "sources") illustrationOnlyChapters++;

    // 2) cue windows: dalam bab, terurut, tidak terlalu pendek
    const windows = cueWindows(ch, dur);
    const seen = new Set<string>();
    windows.forEach((w, i) => {
      if (w.start < 0 || w.end > dur) errors.push(`${c.slug}/${ch.id}: cue ${w.cue.asset.label} di luar bab (${w.start}-${w.end}/${dur})`);
      if (i > 0 && w.start < windows[i - 1].start) errors.push(`${c.slug}/${ch.id}: cue tidak terurut di ${w.cue.asset.label}`);
      const len = w.end - w.start;
      if (len < 40) warnings.push(`${c.slug}/${ch.id}: momen foto pendek (${len}f) — ${w.cue.asset.label}`);
      if (seen.has(w.cue.asset.label)) warnings.push(`${c.slug}/${ch.id}: aset sama muncul dua kali — ${w.cue.asset.label}`);
      seen.add(w.cue.asset.label);
      // 3) aset berfoto wajib kredit + lisensi
      if (w.cue.asset.imageUrl) {
        if (!w.cue.asset.credit) errors.push(`${c.slug}/${ch.id}: foto tanpa kredit — ${w.cue.asset.label}`);
        if (!w.cue.asset.license) warnings.push(`${c.slug}/${ch.id}: foto tanpa lisensi tercatat — ${w.cue.asset.label}`);
      }
      // 4) placeholder harus eksplisit (tidak menyamar sebagai foto)
      if (!w.cue.asset.imageUrl && w.cue.asset.kind === "tokoh") {
        infos.push(`${c.slug}/${ch.id}: placeholder tokoh — ${w.cue.asset.label}`);
      }
    });
    at += dur;
  });
}

console.log(`Kasus: ${ALL_CASES.length} · Bab: ${totalChapters} · Momen foto: ${totalPhotos} · Placeholder: ${totalPlaceholders} · Bab ilustrasi-saja: ${illustrationOnlyChapters}`);
if (warnings.length) {
  console.log(`\nPERINGATAN (${warnings.length}):`);
  warnings.slice(0, 40).forEach((w) => console.log(" !", w));
  if (warnings.length > 40) console.log(` …dan ${warnings.length - 40} lainnya`);
}
if (infos.length) console.log(`\nInfo placeholder tokoh: ${infos.length} kemunculan (direncanakan, tampil berlabel ILUSTRASI).`);
if (errors.length) {
  console.error(`\nQC GAGAL (${errors.length} error):`);
  errors.forEach((e) => console.error(" ✗", e));
  process.exit(1);
}
console.log("\nQC LULUS — timeline konsisten, cue di dalam bab, kredit foto lengkap.");
console.log("Catatan: QC mesin tidak menilai proporsi/rasa visual — inspeksi still tetap wajib (npx remotion still … --frame=… --props=props.example.json).");
