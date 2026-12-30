#!/usr/bin/env node
/**
 * Periksa footage asli per konten di 3 channel:
 * sumber = src/content/{channel}/{slug}/assets/<chapterId>.mp4
 * render = public/footage/<slug>/<chapterId>.mp4 (disalin bila belum sama)
 * Lalu perbarui lib/footage.manifest.json + src/lib/footage-registry.json.
 * Pakai setelah menaruh footage: npm run footage:check
 */
import { readdirSync, readFileSync, writeFileSync, existsSync, statSync, mkdirSync, copyFileSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const CHANNELS = ["timenull", "korex", "excode"];
const registry = {};
let total = 0, ready = 0;

for (const channel of CHANNELS) {
  const base = join(root, "src/content", channel);
  if (!existsSync(base)) continue;
  for (const slug of readdirSync(base).filter((d) => statSync(join(base, d)).isDirectory() && d !== "assets").sort()) {
    const dir = join(base, slug);
    const manPath = join(dir, "lib", "footage.manifest.json");
    if (!existsSync(manPath)) continue;
    const m = JSON.parse(readFileSync(manPath, "utf8"));
    registry[slug] = {};
    for (const s of m.slots) {
      total++;
      const asset = join(root, "src/content", channel, slug, "assets", `${s.chapterId}.mp4`);
      const publicPath = join(root, "public", s.expectedFile);
      const hasAsset = existsSync(asset) && statSync(asset).size > 0;
      if (hasAsset) {
        mkdirSync(join(root, "public/footage", slug), { recursive: true });
        copyFileSync(asset, publicPath);
      }
      // Hanya berkas di folder assets konten yang dihitung sebagai aset nyata.
      const has = hasAsset;
      s.status = has ? "available" : "placeholder-required";
      registry[slug][s.chapterId] = has ? s.expectedFile : null;
      if (has) ready++;
    }
    writeFileSync(manPath, JSON.stringify(m, null, 1) + "\n", "utf8");
  }
}

writeFileSync(join(root, "src/lib/footage-registry.json"), JSON.stringify(registry, null, 1) + "\n", "utf8");
console.log(`Footage: ${ready}/${total} slot terisi berkas asli. Registry: src/lib/footage-registry.json`);
console.log(ready === total ? "Semua slot terisi — siap render." : "Slot kosong tetap menampilkan plate placeholder di render.");
