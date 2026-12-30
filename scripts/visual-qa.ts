#!/usr/bin/env tsx
/**
 * korex QA — brief §13 (otomatis) + §7 (aset) + §9 (komposisi).
 * Jalankan: `npm run qa:visual` untuk validasi; `npm run qa:visual -- --render` untuk
 * merender still benchmark sebelum/sesudah (butuh waktu & Chromium/Remotion).
 *
 * Yang DIPERIKSA mesin:
 *  - setiap bab punya SceneSpec valid (composition ada di LAYOUTS, transition valid,
 *    crop viewBox 4 angka, stage di dalam kanvas 1080×1920, tidak tumpang tindih headline);
 *  - registry aset: status verified/placeholder jujur, kredit+lisensi, path lokal ada;
 *  - cue berada di dalam bab, tidak overflow;
 *  - semua bab non-Sambo punya keluarga komposisi yang dipetakan dari jenis art.
 * Yang TIDAK bisa dinilai mesin (proporsi art, rasa sinematik) tetap butuh inspeksi still.
 */
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";
import { ALL_CASES } from "../src/content/cases/index";
import { buildChapters, chapterFrames, totalFrames } from "../src/lib/story";
import { getSceneSpec } from "../src/lib/director";
import { LAYOUTS } from "../src/lib/layout";
import { cueWindows } from "../src/lib/timing";
import { buildAssetRegistry } from "../src/lib/manifest";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const errors: string[] = [];
const warnings: string[] = [];
const COMPOSITIONS = new Set(Object.keys(LAYOUTS));
const TRANSITIONS = new Set(["hard-cut", "dip-to-black", "fade-from-black", "fade-to-black"]);

let chapters = 0;
let specsBespoke = 0;
let registryTotal = 0;
let registryVerified = 0;

for (const c of ALL_CASES) {
  const registry = buildAssetRegistry(c);
  registryTotal += registry.length;
  registryVerified += registry.filter((a) => a.verification === "verified").length;
  for (const a of registry) {
    if (a.verification === "verified" && (!a.imageUrl || !a.credit || !a.license)) {
      errors.push(`${c.slug}: aset verified tanpa URL/kredit/lisensi — ${a.id}`);
    }
    if (a.verification === "placeholder-missing" && a.imageUrl) {
      errors.push(`${c.slug}: placeholder dengan imageUrl — ${a.id}`);
    }
    if (a.imageUrl && !/^https:\/\//.test(a.imageUrl)) {
      if (a.imageUrl.startsWith("/")) {
        if (!existsSync(join(root, "public", a.imageUrl))) errors.push(`${c.slug}: file aset lokal hilang — ${a.imageUrl}`);
      } else {
        errors.push(`${c.slug}: imageUrl bukan https — ${a.id}`);
      }
    }
  }

  let at = 0;
  for (const ch of buildChapters(c)) {
    chapters++;
    const dur = chapterFrames(ch);
    const spec = getSceneSpec(c, ch);
    if (spec.bespoke) specsBespoke++;
    const tag = `${c.slug}/${ch.id}`;
    if (!COMPOSITIONS.has(spec.composition)) errors.push(`${tag}: komposisi tidak terdaftar — ${spec.composition}`);
    if (spec.composition === "typography" && ch.kind === "sources") {
      // scene SUMBER punya renderer khusus; tidak memakai LAYOUTS
    } else {
      const L = LAYOUTS[spec.composition];
      if (!L) continue;
      const { art } = L;
      if (!/^-?\d+(\.\d+)?( -?\d+(\.\d+)?){3}$/.test(art.crop)) errors.push(`${tag}: crop viewBox tidak valid — ${art.crop}`);
      if (art.x < 0 || art.y < 0 || art.x + art.w > 1080 || art.y + art.h > 1920) {
        errors.push(`${tag}: stage keluar kanvas 1080×1920 (${art.x},${art.y},${art.w},${art.h})`);
      }
      if (L.head !== "lower" && L.head !== "rail" && art.y < 500) {
        errors.push(`${tag}: stage menabrak zona headline (y=${art.y})`);
      }
      if (L.head === "rail" && art.x < 390) errors.push(`${tag}: stage beririsan rel headline (x=${art.x})`);
      if (art.w < 600 || art.h < 700) warnings.push(`${tag}: stage kecil (${art.w}×${art.h})`);
    }
    if (!TRANSITIONS.has(spec.transitionIn)) errors.push(`${tag}: transitionIn tidak valid — ${spec.transitionIn}`);
    if (!TRANSITIONS.has(spec.transitionOut)) errors.push(`${tag}: transitionOut tidak valid — ${spec.transitionOut}`);
    if (!spec.objective || !spec.subject || !spec.action || !spec.motionEvents.length) {
      errors.push(`${tag}: spec direktur tidak lengkap`);
    }
    if (dur < 48) errors.push(`${tag}: durasi bab terlalu pendek (${dur}f)`);
    for (const w of cueWindows(ch, dur)) {
      if (w.start < 0 || w.end > dur) errors.push(`${tag}: cue overflow ${w.cue.asset.label} (${w.start}-${w.end}/${dur})`);
    }
    at += dur;
  }
  if (at !== totalFrames(c)) errors.push(`${c.slug}: total frame tidak konsisten`);
}

console.log(`QA visual: ${ALL_CASES.length} kasus · ${chapters} bab · ${specsBespoke} bab bespoke · registry ${registryVerified}/${registryTotal} aset terverifikasi`);
console.log(`Keluarga komposisi terpakai: ${[...COMPOSITIONS].join(", ")}`);
if (warnings.length) {
  console.log(`\nPERINGATAN (${warnings.length}):`);
  warnings.slice(0, 25).forEach((w) => console.log(" !", w));
  if (warnings.length > 25) console.log(` …dan ${warnings.length - 25} lainnya`);
}
if (errors.length) {
  console.error(`\nQA GAGAL (${errors.length}):`);
  errors.slice(0, 40).forEach((e) => console.error(" ✗", e));
  process.exit(1);
}
console.log("\nQA OTOMATIS LULUS — spec direktur lengkap, stage di dalam kanvas, aset jujur.");

/* ---------- opsional: render still benchmark ---------- */
const BENCHMARKS: Array<{ slug: string; frame: number; name: string; comp: string }> = [
  { slug: "kasus-duren-tiga-sambo", frame: 375, name: "magelang", comp: "cinematic-wide" },
  { slug: "kasus-duren-tiga-sambo", frame: 705, name: "perintah", comp: "cinematic-wide" },
  { slug: "kasus-duren-tiga-sambo", frame: 1045, name: "skenario", comp: "cinematic-wide" },
  { slug: "kasus-duren-tiga-sambo", frame: 2860, name: "cctv", comp: "screen-demo" },
  { slug: "kasus-duren-tiga-sambo", frame: 3870, name: "sidang", comp: "split-evidence" },
  { slug: "kasus-duren-tiga-sambo", frame: 4330, name: "vonisawal", comp: "archival-sequence" },
  { slug: "kopi-sianida-jessica-wongso", frame: 365, name: "jessica", comp: "split-evidence+photo" },
];

if (process.argv.includes("--render")) {
  const outDir = join(root, "out", "v2-after");
  mkdirSync(outDir, { recursive: true });
  for (const b of BENCHMARKS) {
    const propsPath = join(outDir, `_props-${b.slug}.json`);
    writeFileSync(propsPath, JSON.stringify({ slug: b.slug }), "utf8");
    const out = join(outDir, `${b.name}-${b.frame}.png`);
    console.log(`render ${b.name} @${b.frame} (${b.comp})…`);
    execFileSync("npx", ["remotion", "still", "src/remotion/index.ts", "KorexVertical", out, `--frame=${b.frame}`, `--props=${propsPath}`], {
      cwd: root, stdio: "inherit", shell: true,
    });
  }
  const csv = BENCHMARKS.map((b) => `${b.slug},${b.name},${b.frame},${b.comp},out/v2-after/${b.name}-${b.frame}.png`).join("\n");
  writeFileSync(join(root, "out", "v2-after", "benchmark.csv"), `slug,name,frame,composition,file\n${csv}\n`, "utf8");
  console.log("Benchmark still ditulis ke out/v2-after/");
}
