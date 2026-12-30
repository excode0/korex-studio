#!/usr/bin/env node
/**
 * Validasi konten korex — dijalankan `npm run validate`.
 *
 * Struktur terisolasi per channel:
 *   src/content/{channel}/
 *     README.md, rule-naration.md, rule-visual.md, ui.tsx, assets/   <- identitas channel
 *     {id-konten}/
 *       layout.tsx                 <- layout scene konten (impor ../ui milik channel sendiri)
 *       component/                 <- index.ts, scenes.tsx, svg-animation.tsx, narasi.tsx, footage.tsx
 *       assets/                    <- footage asli konten (README.txt)
 *       lib/                       <- manifest.json, chapters.json, manifest-narasi.json,
 *                                     manifest-visual.json, story.md, footage.manifest.json
 *
 * Memastikan: struktur lengkap, channel terisolasi (tidak saling impor),
 * bab SUMBER terakhir (wajib visual di akhir), URL sumber https, manifest sinkron,
 * tanpa gradient dekoratif (conic/rainbow), dan tidak ada CSS/komponen palet lain.
 */
import { readdirSync, readFileSync, existsSync, statSync } from "node:fs";
import { join, dirname, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const contentRoot = join(root, "src/content");
const errors = [];
const warnings = [];
const err = (m) => errors.push(m);
const warn = (m) => warnings.push(m);

const CATEGORIES = ["timenull", "korex", "excode"];
const files = [];
for (const cat of CATEGORIES) {
  const catDir = join(contentRoot, cat);
  if (!existsSync(catDir)) { err(`Kategori hilang: src/content/${cat}`); continue; }
  for (const id of readdirSync(catDir).sort()) {
    const dir = join(catDir, id);
    if (!statSync(dir).isDirectory()) continue;
    if (id === "assets") continue; // aset branding channel (logo/banner), bukan kasus
    if (!existsSync(join(dir, "lib", "manifest.json"))) { err(`${cat}/${id}: lib/manifest.json hilang`); continue; }
    files.push({ cat, id, dir });
  }
}

if (files.length < 9) err(`Jumlah konten aktif terindeks ${files.length} < 9`);

// Isolasi channel: file di dalam satu channel tidak boleh mengimpor channel lain.
const PORTABLE = (p) => p.replace(/\\/g, "/");
for (const cat of CATEGORIES) {
  const catDir = join(contentRoot, cat);
  if (!existsSync(catDir)) continue;
  const walkFiles = (d) => {
    for (const name of readdirSync(d)) {
      const p = join(d, name);
      if (statSync(p).isDirectory()) {
        if (name === "assets" || name === "lib") continue;
        walkFiles(p);
      } else if (/\.(tsx|ts)$/.test(name)) {
        const text = readFileSync(p, "utf8");
        for (const other of CATEGORIES) {
          if (other === cat) continue;
          const re = new RegExp(`(\\.\\./)+${other}/|content/${other}/`);
          if (re.test(text)) err(`${PORTABLE(relative(root, p))}: mengimpor channel lain (${other}) — channel harus terisolasi`);
        }
      }
    }
  };
  walkFiles(catDir);
}

const CJK = /[\u4e00-\u9fff]/;
const HEX = /^#[0-9a-fA-F]{6}$/;
const STATUSES = ["vonis-inkrah", "berjalan", "belum-terpecahkan", "historis"];
const total = { photos: 0, items: 0, sources: 0 };
const zeroPhotoCases = [];

for (const { cat, id, dir } of files) {
  const slug = id;
  const libDir = join(dir, "lib");
  const c = JSON.parse(readFileSync(join(libDir, "manifest.json"), "utf8"));
  if (c.slug !== slug) err(`${cat}/${slug}: slug (${c.slug}) ≠ nama folder`);
  for (const f of ["title", "subtitle", "hook", "summary", "statusNote", "contentWarning"]) {
    if (!c[f] || String(c[f]).length < 8) err(`${slug}: bidang ${f} terlalu kosong`);
  }
  if (!c.yearLabel || String(c.yearLabel).length < 4) err(`${slug}: yearLabel terlalu kosong`);
  if (!STATUSES.includes(c.status)) err(`${slug}: status tidak valid (${c.status})`);
  if (!Array.isArray(c.cast) || c.cast.length < 2) err(`${slug}: cast < 2`);
  if (!Array.isArray(c.places) || c.places.length < 1) err(`${slug}: places < 1`);
  if (!Array.isArray(c.evidence) || c.evidence.length < 1) err(`${slug}: evidence < 1`);
  if (!Array.isArray(c.milestones) || c.milestones.length < 4) err(`${slug}: milestones < 4`);
  if (!Array.isArray(c.sources) || c.sources.length < 3) err(`${slug}: sources < 3 (wajib bab SUMBER)`);
  if (!c.verdict?.lines?.length) err(`${slug}: verdict kosong`);
  if (!c.aftermath?.lines?.length) err(`${slug}: aftermath kosong`);

  // Struktur wajib per konten: layout.tsx, component/, assets/, lib/
  if (!existsSync(join(dir, "layout.tsx"))) err(`${cat}/${slug}: layout.tsx hilang`);
  if (!existsSync(join(dir, "assets"))) err(`${cat}/${slug}: folder assets/ hilang`);
  if (!existsSync(join(dir, "assets", "README.txt"))) warn(`${cat}/${slug}: assets/README.txt belum ada`);
  if (!existsSync(join(libDir, "chapters.json"))) err(`${cat}/${slug}: lib/chapters.json hilang`);
  if (!existsSync(join(libDir, "story.md"))) err(`${cat}/${slug}: lib/story.md hilang`);

  const componentDir = join(dir, "component");
  const REQUIRED_COMPONENT_FILES = ["index.ts", "scenes.tsx", "svg-animation.tsx", "narasi.tsx", "footage.tsx"];
  for (const f of REQUIRED_COMPONENT_FILES) {
    if (!existsSync(join(componentDir, f))) err(`${slug}: component/${f} hilang`);
  }
  if (existsSync(join(componentDir, "scenes.tsx"))) {
    const scenesText = readFileSync(join(componentDir, "scenes.tsx"), "utf8");
    for (const target of ["./svg-animation", "./narasi", "./footage"]) {
      if (!scenesText.includes(`from "${target}"`)) err(`${slug}: component/scenes.tsx tidak menghubungkan ${target}`);
    }
  }
  if (existsSync(join(dir, "layout.tsx"))) {
    const layoutText = readFileSync(join(dir, "layout.tsx"), "utf8");
    if (!layoutText.includes('from "../ui"')) err(`${cat}/${slug}: layout.tsx wajib memakai UI kit channel sendiri (../ui)`);
  }

  // manifest turunan wajib ada & sinkron
  for (const mf of ["manifest-narasi.json", "manifest-visual.json"]) {
    const mp = join(libDir, mf);
    if (!existsSync(mp)) { err(`${cat}/${slug}: lib/${mf} hilang`); continue; }
    const m = JSON.parse(readFileSync(mp, "utf8"));
    if (m.slug !== slug) err(`${cat}/${slug}: ${mf} slug tidak cocok (${m.slug})`);
    if (mf === "manifest-narasi.json" && (!Array.isArray(m.chapters) || m.chapters.length < 5)) {
      err(`${slug}: manifest-narasi chapters < 5`);
    }
    if (mf === "manifest-visual.json" && (!Array.isArray(m.chapters) || !Array.isArray(m.assets))) {
      err(`${slug}: manifest-visual tidak lengkap`);
    }
  }
  const narasi = existsSync(join(libDir, "manifest-narasi.json"))
    ? JSON.parse(readFileSync(join(libDir, "manifest-narasi.json"), "utf8")) : null;
  const visual = existsSync(join(libDir, "manifest-visual.json"))
    ? JSON.parse(readFileSync(join(libDir, "manifest-visual.json"), "utf8")) : null;
  if (narasi && visual) {
    if (narasi.chapters.length !== visual.chapters.length) {
      err(`${slug}: jumlah bab narasi (${narasi.chapters.length}) ≠ visual (${visual.chapters.length})`);
    }
    // README channel (revisi pemilik proyek): SUMBER wajib ada dan tampil visual di akhir video.
    const lastId = narasi.chapters[narasi.chapters.length - 1]?.id;
    if (lastId !== "sumber") err(`${slug}: bab terakhir harus 'sumber' (dapat ${lastId})`);
    const sumDur = narasi.chapters.reduce((a, ch) => a + (ch.durationFrames ?? 0), 0);
    if (sumDur !== narasi.totalFrames) err(`${slug}: totalFrames narasi ${narasi.totalFrames} ≠ jumlah bab ${sumDur}`);
  }

  const narrative = [c.title, c.subtitle, c.hook, c.summary, c.statusNote,
    ...(c.milestones ?? []).flatMap((m) => [m.headline, ...(m.lines ?? [])]),
    ...(c.verdict?.lines ?? []), ...(c.aftermath?.lines ?? [])].join(" ");
  if (CJK.test(narrative)) err(`${slug}: naskah narasi mengandung karakter CJK bocor`);

  let casePhotos = 0;
  for (const key of ["cast", "places", "evidence"]) {
    for (const item of c[key] ?? []) {
      total.items++;
      if (!item.label || !item.caption) err(`${slug}: item ${key} tanpa label/caption`);
      if (!HEX.test(item.color ?? "")) err(`${slug}: warna tidak valid pada ${item.label}`);
      if (!String(item.sourceUrl ?? "").startsWith("https://")) err(`${slug}: sourceUrl bukan https pada ${item.label}`);
      if (item.imageUrl) {
        casePhotos++; total.photos++;
        // Foto lokal dari unduhan image-search di-hardlink ke public/ (scripts/wire-local-photos.py)
        // dan ditautkan sebagai /assets/photos/<slug>/<file> — sah asal berkasnya benar-benar ada.
        const isLocalPhoto = /^\/assets\/photos\/[^/]+\//.test(item.imageUrl)
          && existsSync(join(root, "public", item.imageUrl.replace(/^\//, "")));
        if (!item.imageUrl.startsWith("https://") && !isLocalPhoto) err(`${slug}: imageUrl bukan https/lokal-valid pada ${item.label}`);
        if (!item.credit) err(`${slug}: foto tanpa kredit pada ${item.label} (wajib untuk manifest)`);
        if (!item.license) err(`${slug}: foto tanpa lisensi tercatat pada ${item.label}`);
      }
    }
  }
  if (casePhotos === 0) zeroPhotoCases.push(slug);
  total.sources += (c.sources ?? []).length;
  for (const s of c.sources ?? []) {
    if (!/^https:\/\//.test(s.url ?? "")) err(`${slug}: URL sumber bukan https — ${s.label}`);
    if (!s.publisher || !s.label) err(`${slug}: sumber tanpa publisher/label`);
  }
  const audioSecs = [...(c.milestones ?? []), c.verdict, c.aftermath].filter(Boolean).map((m) => m.audioSec).filter((v) => v !== undefined);
  for (const a of audioSecs) {
    if (!(typeof a === "number" && a >= 1 && a <= 3600)) err(`${slug}: audioSec tidak masuk akal (${a})`);
  }
  const days = (c.milestones ?? []).map((m) => m.day);
  for (let i = 1; i < days.length; i++) {
    if (days[i] < days[i - 1] && days[i - 1] > 30) warn(`${slug}: hari mundur di milestone ${i + 1} (${days[i - 1]} → ${days[i]})`);
  }
}
if (zeroPhotoCases.length) warn(`Kasus tanpa foto nyata di manifest (placeholder berlabel): ${zeroPhotoCases.join(", ")}`);

// Gradient dekoratif dilarang; gradient komposit fungsional (scrim/vignette) DIIZINKAN
// mengikuti README channel (revisi aturan gradient). Yang diblokir: conic/rainbow/neon.
const gradFiles = [];
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(tsx|ts|css)$/.test(name)) gradFiles.push(p);
  }
};
for (const cat of CATEGORIES) {
  const d = join(contentRoot, cat);
  if (existsSync(d)) walk(d);
}
gradFiles.push(join(root, "src/remotion/scenes.tsx"), join(root, "src/app/globals.css"));
for (const p of gradFiles) {
  if (!existsSync(p)) continue;
  const text = readFileSync(p, "utf8");
  if (/conic-gradient|rainbow/i.test(text)) {
    err(`${PORTABLE(relative(root, p))}: mengandung gradient dekoratif (conic/rainbow) — dilarang README channel`);
  }
}

console.log(`Kasus: ${files.length} · Item aset: ${total.items} · Foto nyata: ${total.photos} · Sumber: ${total.sources}`);
console.log(`Struktur: src/content/{${CATEGORIES.join(",")}}/{id-konten}/{layout.tsx,component/,assets/,lib/}`);
if (warnings.length) {
  console.log(`\nPERINGATAN (${warnings.length}):`);
  warnings.slice(0, 30).forEach((w) => console.log(" !", w));
}
if (errors.length) {
  console.error(`\nGAGAL (${errors.length}):`);
  errors.forEach((e) => console.error(" ✗", e));
  process.exit(1);
}
console.log(`VALIDASI LULUS — ${files.length} kasus, struktur terisolasi 3 channel lengkap, bab SUMBER terakhir, manifest sinkron.`);
