#!/usr/bin/env tsx
/**
 * Generate src/content/kit-data.ts: peta slug->channel + keyPoints sinkron
 * per konten (diambil dari CASE_KIT tiap konten). Dipakai registry lazy
 * (case-diagram-registry.ts) agar keyPoints tetap sinkron tanpa menarik
 * seluruh modul komponen ke bundle awal.
 * Pakai: NODE_OPTIONS="--require ./scripts/_asset_stub.cjs" npx tsx scripts/build-kit-data.ts
 * (stub diperlukan karena modul komponen mengimpor .jpg)
 */
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { ALL_CASES } from "../src/content/cases/index";
import { channelOf } from "../src/lib/cases";

async function main() {
  const channel: Record<string, string> = {};
  const keypoints: Record<string, Record<string, string[]>> = {};
  let withKp = 0;
  for (const c of ALL_CASES) {
    channel[c.slug] = channelOf(c);
  }
  for (const c of ALL_CASES) {
    try {
      const mod = (await import(`../src/content/${channel[c.slug]}/${c.slug}/component`)) as {
        CASE_KIT?: { keyPoints?: Record<string, string[]> };
      };
      const kp = mod.CASE_KIT?.keyPoints;
      if (kp && Object.keys(kp).length) {
        keypoints[c.slug] = kp;
        withKp++;
      }
    } catch {
      /* konten tanpa kit dimuat sebagai undefined — registry lazy menangani */
    }
  }
  const body =
    "/** DIGENERATE oleh scripts/build-kit-data.ts — jangan edit manual.\n" +
    " *  Regenerasi setelah register massgen: NODE_OPTIONS=\"--require ./scripts/_asset_stub.cjs\" npx tsx scripts/build-kit-data.ts */\n" +
    `export const KIT_CHANNEL: Record<string, string> = ${JSON.stringify(channel)};\n\n` +
    `export const KEYPOINTS: Record<string, Record<string, string[]>> = ${JSON.stringify(keypoints)};\n`;
  writeFileSync(join(process.cwd(), "src", "content", "kit-data.ts"), body, "utf8");
  console.log(`kit-data.ts: ${Object.keys(channel).length} channel, ${withKp} konten ber-keyPoints`);
}

main();
