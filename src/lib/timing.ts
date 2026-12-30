import { captionChunks, type Chapter, type ChapterCue } from "./story";
import voRegistryData from "./vo-registry.json";

/**
 * SATU-SATUNYA model timing narasi KOREX.
 *
 * Audio asli Speechify sudah ada untuk semua unit bernarasi. Durasi bab diambil
 * dari registry VO (`assets/vo/timing.json` -> `src/lib/vo-durations.json`,
 * dihubungkan di story.ts lewat `audioDurationSec`), dan waktu tampil tiap
 * chunk caption dipetakan langsung ke word-marks asli: offset karakter awal
 * chunk dicocokkan ke kata Speechify yang memuat posisi itu
 * (`src/lib/vo-registry.json`, dibangun scripts/build-vo-registry.mjs).
 * Tanpa word-marks yang cocok (mis. bab SUMBER yang tak punya VO), fallback
 * estimasi berbasis kata lama dipakai apa adanya.
 *
 * Tempo per kasus diatur lewat `pacing` di manifest.json; foto nyata
 * punya waktu tayang minimum sendiri (`photoHoldSec`) sehingga tidak ikut
 * terpotong bila narasi diucapkan cepat.
 */

export interface VoMarksEntry {
  slug: string;
  unit: string;
  len: number;
  prefix: string;
  /** String angka startMs per kata Speechify + sentinel endMs terakhir (endMs kata-i = ms[i+1]). */
  ms: string;
  /** String angka startChar per kata + sentinel endChar terakhir (endChar kata-i = cs[i+1]). */
  cs: string;
}

interface ParsedMarks {
  entry: VoMarksEntry;
  startsMs: number[];
  startsChar: number[];
}

const VO_BY_HASH = (voRegistryData as unknown as { byHash: Record<string, VoMarksEntry> }).byHash;
const voMarksCache = new Map<string, ParsedMarks | null>();

function parseMarks(entry: VoMarksEntry): ParsedMarks | null {
  if (!entry.ms || !entry.cs) return null;
  const startsMs = entry.ms.split(",").map(Number);
  const startsChar = entry.cs.split(",").map(Number);
  if (startsMs.length !== startsChar.length || startsMs.length < 2) return null;
  for (let i = 0; i < startsMs.length; i++) {
    if (!Number.isFinite(startsMs[i]) || !Number.isFinite(startsChar[i]) || startsMs[i] < 0 || startsChar[i] < 0) return null;
    if (i > 0 && (startsMs[i] < startsMs[i - 1] || startsChar[i] < startsChar[i - 1])) return null;
  }
  return { entry, startsMs, startsChar };
}

/** FNV-1a 32-bit — harus identik dengan scripts/build-vo-registry.mjs dan scripts/generate-vo.ts. */
export function fnv1a(text: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h.toString(16).padStart(8, "0");
}

function parsedMarksForLines(lines: string[]): ParsedMarks | null {
  const unitText = lines.join(" ");
  const hash = fnv1a(unitText);
  const cached = voMarksCache.get(hash);
  if (cached !== undefined) return cached;
  const entry: VoMarksEntry | undefined = VO_BY_HASH[hash];
  let parsed: ParsedMarks | null = null;
  if (entry && entry.len === unitText.length && unitText.startsWith(entry.prefix)) {
    parsed = parseMarks(entry);
  }
  voMarksCache.set(hash, parsed);
  return parsed;
}

/** Word-marks VO untuk teks unit (lines.join(" ")), terverifikasi panjang+prefiks; null bila tak ada/cocok. */
export function marksForLines(lines: string[]): VoMarksEntry | null {
  return parsedMarksForLines(lines)?.entry ?? null;
}

/** "speechify-marks" bila unit punya word-marks asli, selain itu estimasi kata. */
export function chunkTimingSource(lines: string[]): "speechify-marks" | "estimated-word-paced" {
  return marksForLines(lines) ? "speechify-marks" : "estimated-word-paced";
}

const FPS = 30;
const LEAD = 18; // frame sebelum chunk pertama (beri napas untuk headline masuk)

export const DEFAULT_PACING = {
  photoHoldSec: 1.8,
  placeholderHoldSec: 1.8,
  tailSec: 0,
} as const;

export function chunkWeight(chunk: string): number {
  const words = chunk.split(/\s+/).filter(Boolean).length;
  const pauses = (chunk.match(/[,;:]/g)?.length ?? 0) * 0.35 + (chunk.match(/[.!?]/g)?.length ?? 0) * 0.5;
  const numbers = (chunk.match(/\d[\d.,]*/g)?.length ?? 0) * 0.4;
  return Math.max(1, words + pauses + numbers);
}

/** Frame awal tiap chunk dari word-marks asli; null = tak ada marks cocok, pakai estimasi. */
function chunkStartsFromMarks(lines: string[], dur: number): number[] | null {
  const parsed = parsedMarksForLines(lines);
  if (!parsed) return null;
  const chunks = captionChunks(lines);
  // offset karakter mentah tiap token pada teks unit (lines.join(" ")):
  // chunk adalah kelompok token berurutan, jadi awal chunk = offset token pertamanya.
  const unitText = lines.join(" ");
  const tokenOffsets: number[] = [];
  for (const m of unitText.matchAll(/\S+/g)) tokenOffsets.push(m.index);
  const { startsMs, startsChar } = parsed;
  const wordCount = startsChar.length - 1; // elemen terakhir = sentinel endMs/endChar
  const starts: number[] = [];
  let tokenCursor = 0;
  let wordCursor = 0;
  for (const chunk of chunks) {
    const charStart = tokenOffsets[tokenCursor];
    if (charStart === undefined) return null;
    tokenCursor += chunk.split(/\s+/).filter(Boolean).length;
    while (wordCursor < wordCount && startsChar[wordCursor + 1] <= charStart) wordCursor++;
    if (wordCursor >= wordCount) return null;
    const wMs0 = startsMs[wordCursor];
    const wMs1 = startsMs[wordCursor + 1];
    const wCh0 = startsChar[wordCursor];
    const wCh1 = startsChar[wordCursor + 1];
    // Speechify kadang mengelompokkan beberapa kata dalam satu mark; bila batas
    // chunk jatuh di tengah mark, interpolasikan waktu menurut posisi karakter.
    const ms = charStart > wCh0 && wCh1 > wCh0
      ? wMs0 + ((charStart - wCh0) / (wCh1 - wCh0)) * (wMs1 - wMs0)
      : wMs0;
    const frame = Math.round((ms / 1000) * FPS);
    starts.push(Math.max(0, Math.min(dur - 1, Math.max(frame, starts[starts.length - 1] ?? 0))));
  }
  return starts.length === chunks.length ? starts : null;
}

/** Frame awal tiap chunk caption di dalam bab berdurasi `dur` frame.
 *  Bila word-marks VO tersedia, waktu chunk adalah waktu ucap kata pertamanya;
 *  selain itu estimasi proporsional berbasis bobot kata. */
export function chunkStarts(lines: string[], dur: number): number[] {
  const fromMarks = chunkStartsFromMarks(lines, dur);
  if (fromMarks) return fromMarks;
  const chunks = captionChunks(lines);
  const weights = chunks.map(chunkWeight);
  const total = weights.reduce((a, b) => a + b, 0) || 1;
  const usable = Math.max(1, dur - LEAD - 42);
  const starts: number[] = [];
  let acc = 0;
  for (const w of weights) {
    starts.push(LEAD + Math.round((acc / total) * usable));
    acc += w;
  }
  return starts;
}

export function chunkIndexAt(lines: string[], dur: number, frame: number): number {
  const starts = chunkStarts(lines, dur);
  let idx = 0;
  starts.forEach((s, i) => { if (frame >= s) idx = i; });
  return Math.min(idx, starts.length - 1);
}

/** Progres narasi 0..1 berbobot kata — inilah `p` yang diterima adegan SVG,
 *  sehingga event adegan jatuh pada kalimat yang benar, bukan pada tebakan linear. */
export function narrationProgress(lines: string[], dur: number, frame: number): number {
  const chunks = captionChunks(lines);
  const weights = chunks.map(chunkWeight);
  const total = weights.reduce((a, b) => a + b, 0) || 1;
  const starts = chunkStarts(lines, dur);
  const idx = chunkIndexAt(lines, dur, frame);
  const nextStart = starts[idx + 1] ?? Math.max(starts[idx] + 1, dur - 12);
  const within = Math.min(1, Math.max(0, (frame - starts[idx]) / Math.max(1, nextStart - starts[idx])));
  const before = weights.slice(0, idx).reduce((a, b) => a + b, 0);
  return Math.min(1, (before + weights[idx] * within) / total);
}

/* ---------- jendela cue foto (dipakai scenes.tsx, qc.ts, manifest — satu rumus) ---------- */
export interface CueWindow { cue: ChapterCue; start: number; end: number; }

/** Waktu tayang minimum satu cue: foto nyata dan kartu placeholder punya hold sendiri. */
export function cueHoldFrames(ch: Chapter, cue: ChapterCue): number {
  const sec = cue.asset.imageUrl
    ? (ch.pacing?.photoHoldSec ?? DEFAULT_PACING.photoHoldSec)
    : (ch.pacing?.placeholderHoldSec ?? DEFAULT_PACING.placeholderHoldSec);
  return Math.max(36, Math.round(sec * FPS));
}

export function cueStartFrame(cue: ChapterCue, starts: number[], prevStart: number): number {
  // cue dari headline mulai setelah headline masuk (±0,6 dtk), bukan menutupinya seketika
  const base = cue.fromHeadline ? 18 : (starts[cue.chunkIndex] ?? LEAD);
  // dua entitas dalam chunk yang sama tampil berurutan: momen pertama ±2 dtk
  return Math.max(base, prevStart >= 0 && base <= prevStart + 12 ? prevStart + 60 : base);
}

export function cueWindows(chapter: Chapter, dur: number): CueWindow[] {
  const starts = chunkStarts(chapter.lines, dur);
  const gap = Math.max(0, Math.round((chapter.pacing?.cueGapSec ?? 0) * FPS));
  const out: CueWindow[] = [];
  let prevStart = -999;
  let prevHold = 0;
  const placed: number[] = [];
  for (const cue of chapter.cues) {
    let s = cueStartFrame(cue, starts, prevStart);
    // cue tidak saling menimpa: cue berikutnya menunggu hold cue sebelumnya + jeda napas
    if (prevStart >= 0) s = Math.max(s, prevStart + prevHold + gap);
    // jangan mulai melewati batas aman; sisakan minimal 18 frame
    s = Math.min(s, Math.max(6, dur - 18));
    s = Math.max(0, Math.min(s, dur - 6));
    placed.push(s);
    prevStart = s;
    prevHold = cueHoldFrames(chapter, cue);
  }
  chapter.cues.forEach((cue, i) => {
    const start = placed[i];
    let end: number;
    if (i + 1 < placed.length) {
      // cue berikutnya mulai setelah hold selesai — tidak ada tumpang tindih
      end = Math.min(dur - 6, placed[i + 1]);
    } else {
      end = Math.min(dur - 6, start + cueHoldFrames(chapter, cue));
    }
    if (end < start + 18) end = Math.min(dur - 4, start + 18);
    out.push({ cue, start, end });
  });
  return out;
}

/** Frame animasi aktif untuk sebuah cue. */
export function cueActive(w: CueWindow, frame: number): boolean {
  return frame >= w.start && frame <= w.end;
}
