#!/usr/bin/env tsx
/**
 * Validator Tahap 1 (PROMPT-PRODUKSI-KRIMINAL):
 * - setiap kata naskah punya timing (stream-normalized: teks naskah == gabungan marks)
 * - tidak ada file audio kosong / bukan MP3
 * - total durasi (audio asli + jeda eksplisit) <= 180 detik
 * Pakai: npx tsx scripts/validate-vo.ts [slug]
 * Gagal dengan pesan jelas (exit 1) — ambang tidak dilonggarkan.
 */
import { existsSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

type WordMark = { text: string; startMs: number; endMs: number };
type TimingChapter = {
  id: string;
  kind: string;
  text: string;
  audioFile: string;
  durationMs: number;
  pauseAfterMs: number;
  chapterDurationMs: number;
  words: WordMark[];
};
type TimingDoc = {
  slug: string;
  voiceId: string;
  model: string;
  totalDurationMs: number;
  totalSeconds: number;
  chapters: TimingChapter[];
};

const stream = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

function isMp3(path: string): boolean {
  const buf = readFileSync(path);
  if (buf.length < 4) return false;
  if (buf.toString("ascii", 0, 3) === "ID3") return true;
  // MPEG audio frame sync: 0xFF diikuti 111xxxxx
  return buf[0] === 0xff && (buf[1] & 0xe0) === 0xe0;
}

function main() {
  const timingPath = join(process.cwd(), "data/timing.json");
  if (!existsSync(timingPath)) {
    console.error("GAGAL: data/timing.json tidak ada. Jalankan generate-vo.ts dulu.");
    process.exit(1);
  }
  const doc = JSON.parse(readFileSync(timingPath, "utf8")) as TimingDoc;
  const slugFilter = process.argv[2];
  if (slugFilter && slugFilter !== doc.slug) {
    console.error(`GAGAL: timing.json berisi slug "${doc.slug}", diminta "${slugFilter}". Generate VO untuk slug itu dulu.`);
    process.exit(1);
  }

  const errors: string[] = [];
  const infos: string[] = [];
  let totalMs = 0;

  console.log(`Validator VO — slug=${doc.slug} voice=${doc.voiceId} model=${doc.model}`);
  console.log(`${"bab".padEnd(14)}${"audio(ms)".padStart(10)}${"jeda(ms)".padStart(9)}${"kata naskah".padStart(12)}${"marks".padStart(7)}  status`);
  for (const ch of doc.chapters) {
    const audioPath = join(process.cwd(), "public", ch.audioFile);
    let status = "OK";
    if (!existsSync(audioPath)) {
      errors.push(`${ch.id}: file audio hilang (${ch.audioFile})`);
      status = "AUDIO HILANG";
    } else {
      const size = statSync(audioPath).size;
      if (size === 0) {
        errors.push(`${ch.id}: file audio kosong (0 byte)`);
        status = "AUDIO KOSONG";
      } else if (!isMp3(audioPath)) {
        errors.push(`${ch.id}: file audio bukan MP3 yang valid`);
        status = "BUKAN MP3";
      }
    }
    const scriptWords = ch.text.split(/\s+/).filter(Boolean).length;
    const marksText = ch.words.map((w) => w.text).join(" ");
    if (stream(ch.text) !== stream(marksText)) {
      errors.push(`${ch.id}: kata naskah tidak sepenuhnya punya timing (stream teks != stream marks)`);
      status = "TIMING TIDAK PENUH";
    }
    if (ch.words.length !== scriptWords) {
      infos.push(`${ch.id}: marks ${ch.words.length} vs kata naskah ${scriptWords} (chunk tanggal/frasa tergabung — stream tetap cocok)`);
    }
    let prevStart = -1;
    for (const w of ch.words) {
      if (!(w.endMs > w.startMs)) {
        errors.push(`${ch.id}: timing kata tidak valid pada "${w.text}" (${w.startMs}-${w.endMs} ms)`);
        status = "TIMING RUSAK";
        break;
      }
      if (w.startMs < prevStart) {
        errors.push(`${ch.id}: timing kata tidak monoton pada "${w.text}"`);
        status = "TIMING RUSAK";
        break;
      }
      prevStart = w.startMs;
    }
    totalMs += ch.durationMs + ch.pauseAfterMs;
    console.log(
      `${ch.id.padEnd(14)}${String(ch.durationMs).padStart(10)}${String(ch.pauseAfterMs).padStart(9)}${String(scriptWords).padStart(12)}${String(ch.words.length).padStart(7)}  ${status}`,
    );
  }

  console.log(`\nTotal durasi: ${totalMs} ms = ${(totalMs / 1000).toFixed(2)} detik (batas 180)`);
  if (totalMs > 180_000) {
    errors.push(`total durasi ${(totalMs / 1000).toFixed(2)} detik MELEBIHI batas 180 detik`);
  }
  if (Math.abs(totalMs - doc.totalDurationMs) > 1) {
    errors.push(`totalDurationMs di timing.json (${doc.totalDurationMs}) tidak cocok dengan jumlah bab (${totalMs})`);
  }

  if (infos.length) {
    console.log("\nINFO:");
    infos.forEach((m) => console.log(" -", m));
  }
  if (errors.length) {
    console.error(`\nVALIDATOR VO GAGAL (${errors.length}):`);
    errors.forEach((e) => console.error(" ✗", e));
    process.exit(1);
  }
  console.log("\nVALIDATOR VO LULUS — semua kata bertiming, audio terisi valid, total <= 180 detik.");
}

main();
