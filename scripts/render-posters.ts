#!/usr/bin/env tsx
/**
 * Render satu still poster per konten ke public/posters/<slug>.jpg
 * (frame 150 = 5 detik, komposisi sudah stabil) untuk poster preview web.
 * Bundle dibuat SEKALI; semua slug dirender berurutan dalam satu proses.
 * Dijalankan oleh workflow GitHub "Posters Preview" (commit balik ke repo),
 * bukan lokal. Slug yang posternya sudah ada dilewati.
 *
 * Pakai: npx tsx scripts/render-posters.ts [--frame=150] [--limit=N] [--force]
 */
import { existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import { ALL_CASES } from "../src/content/cases/index";

const root = process.cwd();
const frameArg = process.argv.find((a) => a.startsWith("--frame="));
const FRAME = frameArg ? Number(frameArg.slice("--frame=".length)) || 150 : 150;
const limitArg = process.argv.find((a) => a.startsWith("--limit="));
const LIMIT = limitArg ? Number(limitArg.slice("--limit=".length)) || 0 : 0;
const FORCE = process.argv.includes("--force");

async function main() {
  const outDir = join(root, "public", "posters");
  mkdirSync(outDir, { recursive: true });
  const targets = ALL_CASES.filter((c) => FORCE || !existsSync(join(outDir, `${c.slug}.jpg`)));
  const list = LIMIT > 0 ? targets.slice(0, LIMIT) : targets;
  console.log(`Poster: ${list.length} slug akan dirender (frame ${FRAME}) dari ${targets.length} yang belum ada`);
  if (!list.length) return;

  const serveUrl = await bundle({
    entryPoint: join(root, "src", "remotion", "index.ts"),
    outDir: join(root, "out", ".poster-bundle"),
  });
  console.log("Bundle selesai:", serveUrl);

  let done = 0;
  let failed = 0;
  for (const c of list) {
    const output = join(outDir, `${c.slug}.jpg`);
    try {
      const composition = await selectComposition({
        serveUrl,
        id: "KorexVertical",
        inputProps: { slug: c.slug },
        logLevel: "error",
      });
      await renderStill({
        composition,
        serveUrl,
        output,
        frame: Math.min(FRAME, composition.durationInFrames - 1),
        imageFormat: "jpeg",
        jpegQuality: 72,
        overwrite: true,
        logLevel: "error",
      });
      done++;
      if (done % 25 === 0 || done === list.length) console.log(`  ${done}/${list.length} poster selesai`);
    } catch (e) {
      failed++;
      console.log(`  GAGAL ${c.slug}: ${e instanceof Error ? e.message.split("\n")[0] : String(e)}`);
    }
  }
  console.log(`SELESAI poster: ${done} sukses, ${failed} gagal`);
  if (failed) process.exit(1);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
