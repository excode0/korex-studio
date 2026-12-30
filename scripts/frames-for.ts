#!/usr/bin/env tsx
/** Print chapter frames + director spec for a case. Usage: tsx scripts/frames-for.ts <slug> */
import { ALL_CASES } from "../src/content/cases/index";
import { buildChapters, chapterFrames } from "../src/lib/story";
import { getSceneSpec } from "../src/lib/director";
import { cueWindows } from "../src/lib/timing";

const slug = process.argv[2];
const c = ALL_CASES.find((x) => x.slug === slug);
if (!c) { console.error("unknown slug", slug); process.exit(1); }
let at = 0;
for (const ch of buildChapters(c)) {
  const dur = chapterFrames(ch);
  const spec = getSceneSpec(c, ch);
  const wins = cueWindows(ch, dur).map((w) => `${w.cue.asset.label}@${at + w.start}-${at + w.end}${w.cue.asset.imageUrl ? " [photo]" : " [placeholder]"}`);
  console.log(`${ch.id.padEnd(10)} art=${ch.art.padEnd(14)} comp=${spec.composition.padEnd(24)} start=${at} dur=${dur} mid=${at + Math.floor(dur / 2)} cues=${wins.join("; ") || "-"}`);
  at += dur;
}
console.log("total frames", at);
