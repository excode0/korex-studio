#!/usr/bin/env tsx
/**
 * Membangun field editorial seed (manifest.json) dari chapters.json kanonis
 * (PROMP Phase 2 → Layer A). Field lain seed (cast/places/evidence/pacing/sources)
 * dipertahankan. `day` dihitung dari eventDate terhadap eraStart — jangan manual.
 * Pakai: npx tsx scripts/build-case-seed.ts <slug>
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const slug = process.argv[2];
if (!slug) {
  console.error("Pakai: npx tsx scripts/build-case-seed.ts <slug>");
  process.exit(1);
}

const dir = join(process.cwd(), "src/content/kriminal", slug);
const doc = JSON.parse(readFileSync(join(dir, "chapters.json"), "utf8")) as Record<string, unknown>;
const seed = JSON.parse(readFileSync(join(dir, "manifest.json"), "utf8")) as Record<string, unknown> & {
  eraStart: string;
};

const DAY_MS = 86_400_000;
const era = Date.parse(`${seed.eraStart}T00:00:00Z`);
const dayOf = (iso: string) => Math.round((Date.parse(`${iso}T00:00:00Z`) - era) / DAY_MS);

type Ch = {
  id: string; chapter: string; eventDate: string; dateLabel: string;
  headline: string; art: string; highlight: string[]; lines: string[];
};
const chapters = doc.chapters as Ch[];
const premium = chapters.map((c) => ({
  chapter: c.chapter,
  day: dayOf(c.eventDate),
  eventDate: c.eventDate,
  dateLabel: c.dateLabel,
  headline: c.headline,
  lines: c.lines,
  art: c.art,
  highlight: c.highlight,
}));
seed.premiumChapters = premium;
seed.milestones = premium.map((c) => ({ ...c }));
const v = doc.verdict as Ch;
const a = doc.aftermath as Ch;
seed.verdict = {
  headline: v.headline,
  lines: v.lines,
  art: v.art,
  eventDate: v.eventDate,
  dateLabel: v.dateLabel,
  highlight: v.highlight,
};
seed.aftermath = {
  headline: a.headline,
  lines: a.lines,
  art: a.art,
  eventDate: a.eventDate,
  dateLabel: a.dateLabel,
  highlight: a.highlight,
};
seed.hook = doc.hook;
seed.summary = doc.summary;
seed.statusNote = doc.statusNote;

writeFileSync(join(dir, "manifest.json"), JSON.stringify(seed, null, 1) + "\n", "utf8");
console.log(`Seed ${slug} dibangun dari chapters.json:`);
for (const c of premium) console.log(`  ${c.chapter.padEnd(28)} day=${String(c.day).padStart(5)}  ${c.eventDate}  ${c.dateLabel}`);
console.log(`  vonis        day=${String(dayOf(v.eventDate)).padStart(5)}  ${v.eventDate}`);
console.log(`  sesudahnya   day=${String(dayOf(a.eventDate)).padStart(5)}  ${a.eventDate}`);
console.log(`Sumber: ${(seed.sources as unknown[]).length} entri register.`);
