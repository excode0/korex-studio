#!/usr/bin/env node
/**
 * Sinkronkan chapters.json (sumber VO) -> manifest.json + story.md.
 * - hook, summary, premiumChapters, milestones, verdict, aftermath mengikuti chapters.json.
 * - day & eventDate lama dipertahankan bila chapters.json tidak menyebutkannya.
 * - audioSec / hookAudioSec dihapus karena teks berubah (VO wajib dibuat ulang).
 * Pakai: node scripts/sync-chapters-to-manifest.mjs [slug ...]
 */
import { readdirSync, readFileSync, writeFileSync, existsSync, statSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const CHANNELS = ["timenull", "korex", "excode"];
const wanted = process.argv.slice(2);
const slugs = [];

for (const ch of CHANNELS) {
  const base = join(root, "src/content", ch);
  if (!existsSync(base)) continue;
  for (const d of readdirSync(base)) {
    if (d === "assets" || !statSync(join(base, d)).isDirectory()) continue;
    if (wanted.length && !wanted.includes(d)) continue;
    slugs.push({ ch, slug: d, dir: join(base, d) });
  }
}

const stripAudio = (obj) => {
  if (!obj || typeof obj !== "object") return obj;
  delete obj.audioSec;
  return obj;
};

for (const { slug, dir } of slugs) {
  const chPath = join(dir, "lib", "chapters.json");
  const manPath = join(dir, "lib", "manifest.json");
  if (!existsSync(chPath) || !existsSync(manPath)) { console.log(`SKIP ${slug}: file tidak lengkap`); continue; }
  const ch = JSON.parse(readFileSync(chPath, "utf8"));
  const m = JSON.parse(readFileSync(manPath, "utf8"));
  const oldPrem = m.premiumChapters ?? m.milestones ?? [];

  m.hook = ch.hook;
  if (ch.summary) m.summary = ch.summary;
  if (ch.statusNote) m.statusNote = ch.statusNote;
  delete m.hookAudioSec;

  const merged = ch.chapters.map((c, i) => {
    const old = oldPrem[i] ?? {};
    const item = {
      chapter: c.chapter ?? old.chapter ?? `BAB ${i + 1}`,
      day: c.day ?? old.day ?? i,
      dateLabel: c.dateLabel ?? old.dateLabel ?? "",
      headline: c.headline ?? old.headline ?? "",
      lines: c.lines,
      art: c.art ?? old.art ?? "archive",
      highlight: c.highlight ?? old.highlight ?? [],
    };
    const eventDate = c.eventDate ?? old.eventDate;
    if (eventDate) item.eventDate = eventDate;
    return item;
  });
  m.premiumChapters = merged;
  m.milestones = merged.map(({ chapter, day, dateLabel, headline, lines, art, highlight, eventDate }) => ({
    chapter, day, dateLabel, headline, lines, art, highlight, ...(eventDate ? { eventDate } : {}),
  }));

  const mv = ch.verdict ?? {};
  m.verdict = {
    ...stripAudio(m.verdict ?? {}),
    headline: mv.headline ?? m.verdict?.headline,
    lines: mv.lines ?? m.verdict?.lines,
    art: mv.art ?? m.verdict?.art ?? "court",
    highlight: mv.highlight ?? m.verdict?.highlight ?? [],
    ...(mv.dateLabel ? { dateLabel: mv.dateLabel } : {}),
    ...(mv.eventDate ? { eventDate: mv.eventDate } : {}),
  };
  const ma = ch.aftermath ?? {};
  m.aftermath = {
    ...stripAudio(m.aftermath ?? {}),
    headline: ma.headline ?? m.aftermath?.headline,
    lines: ma.lines ?? m.aftermath?.lines,
    art: ma.art ?? m.aftermath?.art ?? "archive",
    highlight: ma.highlight ?? m.aftermath?.highlight ?? [],
    ...(ma.dateLabel ? { dateLabel: ma.dateLabel } : {}),
    ...(ma.eventDate ? { eventDate: ma.eventDate } : {}),
  };

  writeFileSync(manPath, JSON.stringify(m, null, 1) + "\n", "utf8");

  const story = [
    `# ${m.title}`,
    "",
    m.summary ?? "",
    "",
    `Hook: ${ch.hook}`,
    "",
    ...merged.flatMap((c) => [`## ${c.chapter} — ${c.headline}`, "", ...c.lines, ""]),
    `## ${m.verdict.dateLabel ? "Putusan — " : "Putusan — "}${m.verdict.headline}`,
    "",
    ...m.verdict.lines,
    "",
    `## Sesudahnya — ${m.aftermath.headline}`,
    "",
    ...m.aftermath.lines,
    "",
    "## Sumber",
    "",
    ...(m.sources ?? []).map((s) => `- ${s.publisher} — ${s.label}: ${s.url}`),
    "",
  ].join("\n");
  writeFileSync(join(dir, "lib", "story.md"), story, "utf8");
  console.log(`OK ${slug}: ${merged.length} bab, hook ${ch.hook.length} char`);
}
