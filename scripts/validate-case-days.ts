#!/usr/bin/env tsx
/**
 * Validasi hari kalender per bab (PROMP Part 3):
 *  day harus = differenceInCalendarDays(tanggal event, eraStart).
 * Tanggal dibaca dari dateLabel bab (format Indonesia). Label tanpa tanggal
 * eksplisit atau rentang ditandai — bukan dianggap benar diam-diam.
 * Pakai: npx tsx scripts/validate-case-days.ts [slug]   (default: Sambo)
 */
import { ALL_CASES } from "../src/content/cases/index";
import { buildChapters } from "../src/lib/story";

const MONTHS: Record<string, number> = {
  januari: 0, februari: 1, maret: 2, april: 3, mei: 4, juni: 5,
  juli: 6, agustus: 7, september: 8, oktober: 9, november: 10, desember: 11,
};

const MONTH_RE = "Januari|Februari|Maret|April|Mei|Juni|Juli|Agustus|September|Oktober|November|Desember";
function parseDates(label: string): Date[] {
  const out: Date[] = [];
  // rentang lintas bulan: "27 Juli – 22 Agustus 2022"
  const crossRe = new RegExp(`(?<!\\d)(\\d{1,2})\\s+(${MONTH_RE})\\s*[–-]\\s*(\\d{1,2})\\s+(${MONTH_RE})\\s+(\\d{4})`, "gi");
  for (const m of label.matchAll(crossRe)) {
    const y = +m[5];
    out.push(new Date(Date.UTC(y, MONTHS[m[2].toLowerCase()], +m[1])), new Date(Date.UTC(y, MONTHS[m[4].toLowerCase()], +m[3])));
  }
  if (out.length) return out;
  // rentang satu bulan: "13 – 15 Februari 2023" / "9 – 18 Juli 2022"
  const rangeRe = new RegExp(`(?<!\\d)(\\d{1,2})\\s*[–-]\\s*(\\d{1,2})\\s+(${MONTH_RE})\\s+(\\d{4})`, "gi");
  for (const m of label.matchAll(rangeRe)) {
    const mo = MONTHS[m[3].toLowerCase()];
    out.push(new Date(Date.UTC(+m[4], mo, +m[1])), new Date(Date.UTC(+m[4], mo, +m[2])));
  }
  if (out.length) return out;
  const re = new RegExp(`(?<!\\d)(\\d{1,2})\\s+(${MONTH_RE})\\s+(\\d{4})`, "gi");
  for (const m of label.matchAll(re)) {
    out.push(new Date(Date.UTC(+m[3], MONTHS[m[2].toLowerCase()], +m[1])));
  }
  return out;
}

const DAY_MS = 86_400_000;
const slug = process.argv[2] ?? "kasus-duren-tiga-sambo";
const cases = slug === "all" ? ALL_CASES : ALL_CASES.filter((c) => c.slug === slug);
if (!cases.length) { console.error("kasus tidak ditemukan:", slug); process.exit(1); }

let problems = 0;
for (const c of cases) {
  const era = new Date(`${c.eraStart}T00:00:00Z`);
  if (Number.isNaN(era.getTime())) { console.log(`${c.slug}: eraStart tidak valid (${c.eraStart})`); continue; }
  console.log(`\n== ${c.slug} (eraStart ${c.eraStart}) ==`);
  for (const ch of buildChapters(c)) {
    const dates = parseDates(ch.dateLabel);
    const diffs = dates.map((d) => Math.round((d.getTime() - era.getTime()) / DAY_MS));
    let verdict: string;
    if (ch.kind === "sources") {
      verdict = "SKIP (bab sumber tanpa tanggal peristiwa)";
    } else if (!dates.length) {
      verdict = "TANPA-TANGGAL (hari tidak dapat diverifikasi dari label)";
      problems++;
    } else if (diffs.includes(ch.day)) {
      verdict = diffs.length > 1 ? `OK (rentang ${diffs[0]}..${diffs[diffs.length - 1]}, hari=${ch.day})` : `OK (hari=${ch.day})`;
    } else {
      verdict = `MISMATCH — label=${dates.map((d) => d.toISOString().slice(0, 10)).join("..")} (hari seharusnya ${diffs.join("/")}), tertulis day=${ch.day}`;
      problems++;
    }
    console.log(`${ch.id.padEnd(12)} day=${String(ch.day).padStart(4)}  ${ch.dateLabel.padEnd(38)} ${verdict}`);
  }
}
console.log(`\nTOTAL bab bermasalah/tidak terverifikasi: ${problems}`);
process.exit(problems > 0 ? 2 : 0);
