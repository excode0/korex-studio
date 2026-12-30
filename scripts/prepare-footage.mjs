#!/usr/bin/env node
/**
 * Siapkan placeholder footage ASLI untuk semua konten di 3 channel.
 * Struktur terisolasi: src/content/{channel}/{slug}/assets/ adalah tempat footage asli konten.
 *
 * Alur pemilik proyek:
 *   1. Unduh footage asli sendiri.
 *   2. Taruh di src/content/{channel}/{slug}/assets/<chapterId>.mp4
 *      (nama persis: prolog.mp4, bab-1.mp4, ..., vonis.mp4, sesudahnya.mp4).
 *   3. Jalankan: npm run footage:check  (menyalin ke public/footage + memperbarui registry).
 *   4. Render. Slot yang belum punya berkas tetap tampil sebagai placeholder berlabel.
 *
 * Pakai: node scripts/prepare-footage.mjs [slug ...]
 */
import { readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync, statSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const CHANNELS = ["timenull", "korex", "excode"];
const wanted = process.argv.slice(2);

const REQUIREMENTS = [
  "Footage ASLI yang relevan dengan isi bab — bukan stok generik yang berpura-pura dokumentasi peristiwa.",
  "Bila footage peristiwa tidak tersedia, gunakan footage konteks yang berlisensi dan beri label KONTEKS di layar.",
  "Format video terbaca Remotion (mp4 disarankan; vertikal 1080x1920 ideal, 16:9 di-crop cover).",
  "Pemilik proyek yang mengunduh dan menyimpan berkasnya; lisensi/tanggung jawab ada pada pemilik proyek.",
  "Satu berkas per slot dengan nama persis <chapterId>.mp4 di folder assets konten.",
  "Suara asli footage dibisukan di render (VO adalah audio utama).",
];

const contents = [];
for (const channel of CHANNELS) {
  const base = join(root, "src/content", channel);
  if (!existsSync(base)) continue;
  for (const d of readdirSync(base)) {
    if (d === "assets" || !statSync(join(base, d)).isDirectory()) continue;
    if (wanted.length && !wanted.includes(d)) continue;
    contents.push({ channel, slug: d, dir: join(base, d) });
  }
}

for (const { channel, slug, dir } of contents) {
  const chPath = join(dir, "lib", "chapters.json");
  if (!existsSync(chPath)) { console.log(`SKIP ${slug}: lib/chapters.json tidak ada`); continue; }
  const ch = JSON.parse(readFileSync(chPath, "utf8"));
  const slot = (chapterId, title, description) => ({
    id: chapterId, chapterId, title, description,
    expectedFile: `footage/${slug}/${chapterId}.mp4`,
    sourceAsset: `src/content/${channel}/${slug}/assets/${chapterId}.mp4`,
    status: "placeholder-required",
  });
  const slots = [
    slot("prolog", "PROLOG — hook", `Footage pembuka untuk hook: "${ch.hook.slice(0, 120)}..."`),
    ...ch.chapters.map((c) => slot(c.id, `${c.chapter} — ${c.headline}`, `Footage bab: ${c.headline} (${c.dateLabel}). Narasi: ${c.lines.join(" ").slice(0, 160)}...`)),
    slot("vonis", `JAWABAN / PUTUSAN — ${ch.verdict.headline}`, `Footage penutup jawaban: ${ch.verdict.lines.join(" ").slice(0, 140)}...`),
    slot("sesudahnya", `SESUDAHNYA — ${ch.aftermath.headline}`, `Footage sesudahnya: ${ch.aftermath.lines.join(" ").slice(0, 140)}...`),
  ];
  const manifest = {
    slug, channel,
    version: "footage-2.0-placeholder",
    note: "Placeholder footage ASLI. Pemilik proyek mengunduh footage sendiri, menaruhnya di assets/<chapterId>.mp4 (satu folder dengan konten ini), lalu menjalankan: npm run footage:check. Dilarang mengisi slot dengan stok generik/rekonstruksi yang diklaim sebagai peristiwa asli.",
    requirements: REQUIREMENTS,
    slots,
  };
  mkdirSync(join(dir, "lib"), { recursive: true });
  writeFileSync(join(dir, "lib", "footage.manifest.json"), JSON.stringify(manifest, null, 1) + "\n", "utf8");

  const assetsDir = join(dir, "assets");
  mkdirSync(assetsDir, { recursive: true });
  const assetReadme = [
    `FOOTAGE ASLI — ${slug} (channel ${channel})`,
    "=".repeat(64),
    "",
    "Folder ini menyimpan footage asli untuk konten ini (terisolasi per konten).",
    "Taruh berkas video dengan nama PERSIS seperti daftar berikut:",
    "",
    ...slots.map((s) => `  ${s.id.padEnd(12)} -> ${s.id}.mp4    ${s.title}`),
    "",
    "Setelah berkas ditaruh, jalankan dari root proyek:",
    "  npm run footage:check",
    "Skrip menyalin berkas ke public/footage (syarat staticFile Remotion) dan memperbarui",
    "src/lib/footage-registry.json. Slot yang belum ada berkas tampil sebagai placeholder.",
    "",
    "Ketentuan:",
    ...REQUIREMENTS.map((r) => `  - ${r}`),
    "",
  ].join("\n");
  writeFileSync(join(assetsDir, "README.txt"), assetReadme, "utf8");

  const footDir = join(root, "public/footage", slug);
  mkdirSync(footDir, { recursive: true });
  const renderReadme = [
    `FOOTAGE RENDER — ${slug}`,
    "=".repeat(64),
    "",
    "Folder ini adalah salinan render (dibaca staticFile Remotion).",
    "Sumber asli footage ada di:",
    `  src/content/${channel}/${slug}/assets/`,
    "",
    "Jangan menaruh berkas langsung di sini. Taruh di folder assets konten, lalu jalankan:",
    "  npm run footage:check",
    "",
  ].join("\n");
  writeFileSync(join(footDir, "README.txt"), renderReadme, "utf8");
  console.log(`OK ${channel}/${slug}: ${slots.length} slot`);
}
console.log("\nLanjut: npm run footage:check (menyalin assets konten -> public/footage + registry)");
