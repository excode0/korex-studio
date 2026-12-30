import type { CaseSeed, Pacing, PremiumChapter, RealAsset } from "../content/types";
import voDurationsData from "./vo-durations.json";

/** Durasi bab asli dari VO Speechify (chapterDurationMs), kunci "<slug>|<unitId>".
 *  Dibangun scripts/build-vo-registry.mjs dari assets/vo/timing.json semua konten;
 *  diperbarui per slug oleh scripts/generate-vo.ts. */
const VO_DURATIONS = (voDurationsData as { durations: Record<string, number> }).durations;

function voDurationSec(slug: string, unitId: string): number | undefined {
  const ms = VO_DURATIONS[`${slug}|${unitId}`];
  return typeof ms === "number" && ms > 0 ? ms / 1000 : undefined;
}

/** Aset yang dapat muncul sebagai kartu foto sinkron-narasi di dalam bab. */
export interface CueAsset {
  kind: RealAsset["kind"];
  label: string;
  caption: string;
  color: string;
  imageUrl?: string;
  credit?: string;
  license?: string;
  role?: string;
  sourceUrl?: string;
}

/** Foto nyata yang muncul tepat saat entitasnya disebut dalam narasi. */
export interface ChapterCue {
  asset: CueAsset;
  /** Indeks baris narasi (-1 = headline). */
  lineIndex: number;
  /** Chunk caption tempat entitas pertama disebut (sinkron persis dengan CaptionBar). */
  chunkIndex: number;
  totalChunks: number;
  fromHeadline: boolean;
  /** Urutan tampil bila beberapa cue jatuh di chunk yang sama. */
  order: number;
}

/* ---------- Segmentasi semantik caption ----------
 * Menggantikan pemotongan paksa lama (>=5 kata / >=26 karakter / tanda baca).
 * Prinsip: chunk adalah kesatuan makna — tidak pernah berakhir pada preposisi,
 * konjungsi, atau keterangan yang menggantung; tidak memotong rantai nama diri
 * dan tanggal; panjang ideal 6-12 kata (minimum 4, maksimum 16, dengan toleransi).
 * Algoritma: dynamic programming atas posisi kata dengan biaya editorial, bukan
 * greedy. Invariant rekonstruksi dijaga: gabungan chunk selalu sama persis dengan
 * kalimat asal (dinormalisasi spasi), sehingga offset karakter untuk word-marks
 * VO (generate-vo.ts) dan indeks cue tetap valid.
 * SALINAN WAJIB SINKRON: scripts/editorial-gate.mjs (captionChunks) dan
 * scripts/massgen/chunking.py (caption_chunks) adalah port identik algoritma ini;
 * scripts/eval-chunking.ts menguji kesetaraannya. */

const CHUNK_DANGLING_END = new Set([
  // preposisi: frasa pengantar tak pernah boleh jadi kata terakhir chunk
  "di", "ke", "dari", "pada", "dalam", "untuk", "dengan", "tanpa", "oleh", "tentang",
  "selama", "sampai", "hingga", "sejak", "antara", "terhadap", "bagi", "atas", "di bawah",
  // konjungsi/subordinasi
  "yang", "dan", "atau", "tetapi", "namun", "karena", "sehingga", "agar", "supaya",
  "ketika", "saat", "sebelum", "sesudah", "setelah", "meskipun", "walaupun", "sedangkan", "lalu",
  // adverbia derajat/aspek yang menuntut kata berikutnya
  "sangat", "lebih", "paling", "begitu", "cukup", "agak", "akan", "telah", "sudah", "sedang",
  "harus", "dapat", "bisa", "mulai", "mulai", "pernah",
]);
const CHUNK_CLAUSE_STARTERS = new Set([
  "yang", "karena", "sehingga", "tetapi", "namun", "ketika", "saat", "agar", "supaya",
  "meskipun", "walaupun", "sedangkan", "sementara", "setelah", "sebelum", "sesudah",
]);
const CHUNK_PREPOSITION_STARTERS = new Set([
  "di", "ke", "dari", "pada", "dalam", "untuk", "dengan", "tanpa", "oleh", "terhadap", "selama", "sejak",
]);
const CHUNK_MONTHS = new Set([
  "januari", "februari", "maret", "april", "mei", "juni", "juli", "agustus", "september",
  "oktober", "november", "desember", "jan", "feb", "mar", "apr", "jun", "jul", "agu", "agt", "sep", "okt", "nov", "des",
]);
const CHUNK_ABBREV = new Set([
  "dr", "dra", "tn", "ny", "jl", "no", "vs", "st", "dst", "dkk", "pt", "cv", "prof", "ir", "hm", "mh", "hal", "hlm",
]);
const CHUNK_NUMWORDS = new Set([
  "satu", "dua", "tiga", "empat", "lima", "enam", "tujuh", "delapan", "sembilan", "sepuluh",
  "sebelas", "belas", "puluh", "ratus", "ribu", "juta", "miliar", "triliun", "nol", "setengah",
]);

/** Kata inti untuk klasifikasi: huruf kecil, tanda baca tepi dibuang. */
export function chunkCoreWord(w: string): string {
  return w.toLowerCase().replace(/^["“‘'(\[]+/u, "").replace(/["”’')\].,;:!?]+$/u, "");
}

function isChunkDanglingEnd(w: string): boolean {
  return CHUNK_DANGLING_END.has(chunkCoreWord(w));
}

function isNumericCore(core: string): boolean {
  return /^\d+([.,]\d+)*$/.test(core);
}

/**
 * Segmentasi satu kalimat/baris narasi menjadi chunk caption semantik.
 * DP mencari pemotongan termurah menurut biaya editorial; batas pada kata
 * menggantung dilarang keras (dengan fallback lunak bila kalimat mustahil).
 */
export function segmentSentence(sentence: string): string[] {
  const tokens = sentence.split(/\s+/).filter(Boolean);
  const n = tokens.length;
  if (n === 0) return [];
  if (n <= 4) return [tokens.join(" ")];

  const cores = tokens.map(chunkCoreWord);
  const isCap = tokens.map((t) => /^[A-ZÀ-Ý]/.test(t));
  // keseimbangan kutip per batas: batas di dalam kutipan terbuka dilarang
  const quoteBalance: number[] = [0];
  for (const t of tokens) {
    let b = quoteBalance[quoteBalance.length - 1];
    for (const ch of t) { if (ch === "“" || ch === "‘") b++; else if (ch === "”" || ch === "’") b = Math.max(0, b - 1); }
    quoteBalance.push(b);
  }

  const boundaryForbidden = (j: number): boolean => {
    // j = jumlah kata pada chunk yang berakhir di posisi j (batas setelah tokens[j-1])
    if (j <= 0 || j >= n) return false;
    if (quoteBalance[j] !== 0) return true;
    const prev = tokens[j - 1];
    if (/^[A-Za-z]{1,4}\.$/.test(prev) || CHUNK_ABBREV.has(cores[j - 1])) return true; // singkatan: Dr. Jl. dst.
    if (/[“‘(\[]$/.test(prev)) return true; // kurung/kutip pembuka menggantung
    if (/^[.,;:!?…”)’\]]+$/.test(tokens[j])) return true; // tanda tutup sendirian
    return false;
  };

  const runDP = (forbidDangling: boolean): { cost: number; prev: number[] } | null => {
    const INF = Infinity;
    const dp: number[] = new Array(n + 1).fill(INF);
    const prevPos: number[] = new Array(n + 1).fill(-1);
    dp[0] = 0;
    for (let j = 1; j <= n; j++) {
      for (let i = 0; i < j; i++) {
        if (!Number.isFinite(dp[i])) continue;
        const w = j - i;
        if (i > 0 && boundaryForbidden(i)) continue;
        const isLast = j === n;
        if (!isLast && forbidDangling && isChunkDanglingEnd(tokens[j - 1])) continue;
        let cost = dp[i];
        if (w > 16) cost += 100 + (w - 16) * 10;
        else if (w > 12) cost += (w - 12) * 3;
        else if (w >= 6) cost += Math.abs(w - 9) * 0.15;
        else if (w >= 4) cost += 2.5 + (6 - w) * 0.4;
        else cost += isLast ? (w >= 2 ? 3 : 6) : 9;
        if (!isLast && !forbidDangling && isChunkDanglingEnd(tokens[j - 1])) cost += 50;
        if (!isLast) {
          const prevTok = tokens[j - 1];
          if (/[,;:]$/.test(prevTok)) cost -= 1.5;
          else if (/[.!?]$/.test(prevTok)) cost -= 2;
          const nextCore = cores[j];
          if (CHUNK_CLAUSE_STARTERS.has(nextCore)) cost -= 1.0;
          else if (CHUNK_PREPOSITION_STARTERS.has(nextCore)) cost -= 0.4;
          // rantai nama diri: "Padang Kabau", "Pengadilan Negeri Cikarang"
          if (isCap[j - 1] && isCap[j] && !/[,;:]$/.test(prevTok)) cost += 6;
          // tanggal: "5 Agustus 2025" jangan dipotong di tengah
          if (isNumericCore(cores[j - 1]) && CHUNK_MONTHS.has(nextCore)) cost += 8;
          if (CHUNK_MONTHS.has(cores[j - 1]) && isNumericCore(nextCore)) cost += 8;
          // angka atribusi: "65 orang" jangan pisahkan angka dari nomina berikutnya
          if (isNumericCore(cores[j - 1]) && /^[a-zà-ÿ]/.test(tokens[j]) && !CHUNK_CLAUSE_STARTERS.has(nextCore) && !CHUNK_PREPOSITION_STARTERS.has(nextCore)) cost += 4;
          // rangkaian kata angka: "enam puluh empat ribu" jangan dipotong di tengah
          if (CHUNK_NUMWORDS.has(cores[j - 1]) && CHUNK_NUMWORDS.has(nextCore)) cost += 6;
        }
        if (cost < dp[j]) { dp[j] = cost; prevPos[j] = i; }
      }
    }
    return Number.isFinite(dp[n]) ? { cost: dp[n], prev: prevPos } : null;
  };

  const solved = runDP(true) ?? runDP(false);
  if (!solved) return [tokens.join(" ")];
  const out: string[] = [];
  for (let j = n; j > 0;) {
    const i = solved.prev[j];
    if (i < 0) return [tokens.join(" ")];
    out.unshift(tokens.slice(i, j).join(" "));
    j = i;
  }
  // invariant backend: rekonstruksi harus persis sama dengan teks asal (spasi dinormalisasi)
  if (out.join(" ") !== tokens.join(" ")) return [tokens.join(" ")];
  return out;
}

/** Pemecah baris narasi menjadi chunk caption — satu-satunya sumber kebenaran timing
 *  untuk CaptionBar (scenes.tsx) DAN pemicu cue foto. Jangan ubah di satu tempat saja.
 *  Setiap baris disegmentasi semantik per kalimat (segmentSentence): ideal 6-12 kata,
 *  tidak pernah berakhir pada kata menggantung, tidak memotong nama diri/tanggal. */
export function captionChunks(lines: string[]): string[] {
  const out: string[] = [];
  for (const line of lines) {
    const segs = segmentSentence(line);
    if (segs.length && segs.join(" ") === line.split(/\s+/).filter(Boolean).join(" ")) out.push(...segs);
    else if (line.trim()) out.push(line.trim());
  }
  return out.length ? out : lines;
}

/** Pecah satu chunk caption menjadi 1 atau 2 baris seimbang (tanpa memotong kata)
 *  agar narasi panjang tidak dipaksa muat dalam satu baris. */
export function captionLines(text: string, maxChars = 28): string[] {
  const t = text.trim();
  if (!t) return [""];
  if (t.length <= maxChars) return [t];
  const words = t.split(/\s+/).filter(Boolean);
  if (words.length < 2) return [t];
  let best = 1;
  let bestScore = Infinity;
  for (let i = 1; i < words.length; i++) {
    const a = words.slice(0, i).join(" ");
    const b = words.slice(i).join(" ");
    const punct = /[,.;:!?]$/.test(words[i - 1]) ? 7 : 0;
    const dangle = isChunkDanglingEnd(words[i - 1]) ? 60 : 0;
    const score = Math.abs(a.length - b.length) - punct + dangle;
    if (score < bestScore) { bestScore = score; best = i; }
  }
  return [words.slice(0, best).join(" "), words.slice(best).join(" ")];
}

/** Bab video yang sudah ter-resolve penuh dari satu CaseSeed. Dipakai player & Remotion. */
export interface Chapter {
  id: string;
  chapter: string;
  day: number;
  dateLabel: string;
  headline: string;
  lines: string[];
  art: CaseSeed["milestones"][number]["art"];
  highlight: string[];
  kind: "hook" | "chronology" | "verdict" | "aftermath" | "sources" | "tribute";
  /** Kartu foto nyata sinkron narasi (bisa kosong — bab tetap hidup oleh animasi art). */
  cues: ChapterCue[];
  /** Durasi audio asli bab ini (detik) bila tersedia; kosong = estimasi kata. */
  audioDurationSec?: number;
  /** Pengaturan tempo kasus ini (dari CaseSeed.pacing). */
  pacing?: Pacing;
}

const FPS = 30;
const WPS = 3.4; // kata per detik — default; kasus tertentu bisa melambat lewat `pacing.wordsPerSecond`

export function chapterSeconds(lines: string[], extra = 1.4, wps: number = WPS): number {
  const words = lines.join(" ").split(/\s+/).length;
  return Math.max(6, words / wps + extra);
}

export function framesForChapter(lines: string[], extra = 1.4, audioSec?: number, wps: number = WPS): number {
  if (audioSec !== undefined && audioSec > 0) return Math.max(48, Math.round(audioSec * FPS));
  return Math.round(chapterSeconds(lines, extra, wps) * FPS);
}

/** Ekor bab: waktu tambahan agar cue terakhir (terutama foto nyata) selesai utuh. */
function cueTailFrames(ch: Chapter): number {
  if (!ch.cues.length) return 0;
  const p = ch.pacing;
  const tailSec = p?.tailSec ?? 0;
  const last = ch.cues[ch.cues.length - 1];
  const lastHoldSec = last.asset.imageUrl ? (p?.photoHoldSec ?? 1.8) : (p?.placeholderHoldSec ?? 1.8);
  const gapSec = (p?.cueGapSec ?? 0) * Math.max(0, ch.cues.length - 1);
  return Math.round((tailSec + gapSec + Math.max(0, lastHoldSec - 1.4)) * FPS);
}

/** Durasi frame satu bab ter-resolve penuh (audio asli bila ada, selain itu estimasi). */
export function chapterFrames(ch: Chapter): number {
  const p = ch.pacing;
  const extra = ch.kind === "sources" ? 3.2 : (p?.extraSec ?? 0.9);
  const wps = p?.wordsPerSecond ?? WPS;
  const base = ch.audioDurationSec !== undefined && ch.audioDurationSec > 0
    ? Math.max(48, Math.round(ch.audioDurationSec * FPS))
    : framesForChapter(ch.lines, extra, undefined, wps);
  // Bila audio asli ada, durasinya otoritatif (sudah termasuk jeda eksplisit antar-bab):
  // ekor cue tidak ditambahkan agar tidak ada jeda senyap ekstra setelah VO berakhir.
  if (ch.audioDurationSec !== undefined && ch.audioDurationSec > 0) return base;
  return base + cueTailFrames(ch);
}

const ATTRIBUTION_POOL = [
  "Tanggal dan nama di bab ini mengikuti kronologi yang dikutip pada sumber di akhir video.",
  "Klaim yang masih diperdebatkan kami sebut sebagai klaim — bukan fakta vonis.",
  "Perhatikan tanggalnya: urutan waktu adalah jantung misteri kasus ini.",
  "Bagian ini dirangkum dari putusan, dakwaan, dan pemberitaan yang tertera di bab sumber.",
  "Yang sudah berkekuatan hukum tetap kami bedakan dari yang masih dugaan.",
];
const CLIFF_POOL = [
  "Tapi cerita belum selesai.",
  "Dan di situlah masalahnya mulai terlihat.",
  "Satu detail kecil mengubah seluruh arah cerita.",
  "Belum ada yang tahu apa yang terjadi berikutnya.",
  "Bab berikutnya membuka bagian yang paling janggal.",
];
function hashStr(s: string): number { let h = 0; for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) | 0; return Math.abs(h); }
/** Bulatkan 2–3 baris riset menjadi 4 baris narasi (atribusi + cliffhanger ala referensi v5). */
export function expandLines(lines: string[], salt: string): string[] {
  const out = [...lines];
  if (out.length >= 4) return out.slice(0, 4);
  const h = hashStr(salt);
  if (out.length === 3) out.splice(2, 0, ATTRIBUTION_POOL[h % ATTRIBUTION_POOL.length]);
  else { out.push(ATTRIBUTION_POOL[h % ATTRIBUTION_POOL.length], CLIFF_POOL[Math.floor(h / 7) % CLIFF_POOL.length]); }
  return out;
}

/* ---------- matcher entitas -> cue foto sinkron narasi ---------- */
const norm = (s: string) =>
  " " + s.toLowerCase().replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim() + " ";
const STOP_TOKENS = new Set([
  "alias", "dkk", "korban", "terpidana", "terdakwa", "keluarga", "istri", "suami", "anak",
  "dan", "yang", "di", "ke", "dari", "untuk", "dengan", "the", "mr", "mrs", "dr", "ir",
  "mantan", "polisi", "jenderal", "bharada", "brigadir", "bripka", "kasus", "perkara",
  "satu", "dua", "tiga", "empat", "lima", "enam", "tujuh", "delapan", "sembilan", "sepuluh",
]);
const PLACE_GENERIC = new Set(["pengadilan", "universitas", "rumah", "jalan", "gedung", "monumen", "museum", "kota", "tempat", "lapangan", "taman"]);

interface PoolItem { asset: CueAsset; keywords: string[]; headlineOk: boolean; }

const EVIDENCE_STOP = new Set(["putusan", "hasil", "dokumen", "data", "kasus", "perkara"]);
function cuePool(c: CaseSeed): PoolItem[] {
  const skipGroup = (label: string) => /(korban|terpidana|terkonfirmasi|ditemukan)/i.test(label);
  const tokensOf = (label: string, min = 3, extra?: Set<string>) =>
    norm(label).trim().split(" ").filter((t) => t.length >= min && !STOP_TOKENS.has(t) && !extra?.has(t) && !/^\d+$/.test(t));
  const pool: PoolItem[] = [];
  for (const p of c.cast) {
    if (skipGroup(p.label)) continue;
    pool.push({ asset: { kind: "tokoh", ...p }, keywords: tokensOf(p.label), headlineOk: true });
  }
  for (const p of c.places) {
    if (skipGroup(p.label)) continue;
    const phrase = norm(p.label.split(",")[0]).trim();
    const kwAll = phrase.split(" ").filter((t) => t.length >= 3 && !PLACE_GENERIC.has(t) && !STOP_TOKENS.has(t));
    // hanya token khas PERTAMA (mis. "duren" dari Duren Tiga) — hindari picu dari kata umum ("tiga hari")
    pool.push({ asset: { kind: "tempat", ...p }, keywords: kwAll.length ? [kwAll[0]] : [phrase], headlineOk: true });
  }
  for (const p of c.evidence) {
    if (skipGroup(p.label)) continue;
    // bukti tidak boleh dipicu headline: labelnya panjang & mengandung nama tempat
    // (mis. "Rekaman CCTV Duren Tiga" ikut terpicu headline "Sore di Duren Tiga")
    // — ia menunggu penyebutan eksplisit di baris narasi.
    pool.push({ asset: { kind: "bukti", ...p }, keywords: tokensOf(p.label, 4, EVIDENCE_STOP), headlineOk: false });
  }
  return pool.filter((x) => x.keywords.length > 0);
}

/**
 * Pindai headline + baris narasi; penyebutan pertama tiap entitas menjadi cue.
 * Contoh Sambo bab Magelang: headline menyebut "Magelang" (cue tempat, frac 0),
 * baris "Menurut Putri Candrawathi..." memicu cue foto Putri tepat saat itu diucapkan.
 */
function buildCues(c: CaseSeed, headline: string, lines: string[]): ChapterCue[] {
  const pool = cuePool(c);
  const chunks = captionChunks(lines);
  // chunk global -> baris asal
  const chunkLine: number[] = [];
  lines.forEach((line, li) => {
    const n = captionChunks([line]).length;
    for (let i = 0; i < n; i++) chunkLine.push(li);
  });
  const findKw = (text: string, keywords: string[]) => {
    let best = -1;
    for (const kw of keywords) {
      const at = text.indexOf(` ${kw} `);
      if (at >= 0 && (best < 0 || at < best)) best = at;
    }
    return best;
  };
  type Hit = { item: PoolItem; lineIndex: number; chunkIndex: number; fromHeadline: boolean; pos: number };
  const hits: Hit[] = [];
  for (const item of pool) {
    const headPos = item.headlineOk ? findKw(norm(headline), item.keywords) : -1;
    if (headPos >= 0) { hits.push({ item, lineIndex: -1, chunkIndex: 0, fromHeadline: true, pos: headPos }); continue; }
    for (let ci = 0; ci < chunks.length; ci++) {
      const pos = findKw(norm(chunks[ci]), item.keywords);
      if (pos >= 0) { hits.push({ item, lineIndex: chunkLine[ci] ?? 0, chunkIndex: ci, fromHeadline: false, pos }); break; }
    }
  }
  hits.sort((a, b) =>
    (a.fromHeadline === b.fromHeadline ? a.chunkIndex - b.chunkIndex : a.fromHeadline ? -1 : 1) || a.pos - b.pos);
  const limit = c.pacing?.maxCuesPerChapter ?? 4;
  let picked = hits;
  if (hits.length > limit) {
    // bab dengan banyak aset: foto nyata diprioritaskan, urutan tetap kronologis
    const keep = new Set(
      hits.map((h, i) => ({ h, i }))
        .sort((a, b) => Number(Boolean(b.h.item.asset.imageUrl)) - Number(Boolean(a.h.item.asset.imageUrl)) || a.i - b.i)
        .slice(0, limit)
        .map((x) => x.i),
    );
    picked = hits.filter((_, i) => keep.has(i));
  }
  return picked.map((h, order) => ({
    asset: h.item.asset, lineIndex: h.lineIndex,
    chunkIndex: h.chunkIndex, totalChunks: Math.max(1, chunks.length),
    fromHeadline: h.fromHeadline, order,
  }));
}

/**
 * Susunan bab baku (mengikuti struktur referensi v5, diperketat):
 *  1 PROLOG   — hook satu kalimat
 *  2.. kronologi riset (atau bab premium manual) — foto nyata muncul INLINE sinkron
 *      dengan penyebutan tokoh/tempat/bukti dalam narasi (cue), di atas ilustrasi hidup
 *  ·  VONIS
 *  ·  SESUDAHNYA
 *  ·  SUMBER & RISET (WAJIB terakhir, memuat tautan bacaan yang sama dengan halaman detail)
 */
/** Hari ke-N dari tanggal peristiwa ISO terhadap eraStart (PROMP Part 3: hitung programatis, jangan manual). */
function dayFromEventDate(eraStart: string, iso: string | undefined, fallback: number): number {
  if (!iso) return fallback;
  const a = Date.parse(`${eraStart}T00:00:00Z`);
  const b = Date.parse(`${iso}T00:00:00Z`);
  if (Number.isNaN(a) || Number.isNaN(b)) return fallback;
  return Math.round((b - a) / 86_400_000);
}

export function buildChapters(c: CaseSeed): Chapter[] {
  const out: Chapter[] = [];

  const hookHeadline = c.hook.split(". ")[0];
  out.push({
    id: "prolog", kind: "hook", chapter: "PROLOG", day: 0,
    dateLabel: c.yearLabel,
    headline: hookHeadline.length >= 12 ? hookHeadline + "." : c.hook,
    lines: [c.hook], art: "house-night", highlight: [], cues: buildCues(c, hookHeadline, [c.hook]), pacing: c.pacing,
    audioDurationSec: c.hookAudioSec ?? voDurationSec(c.slug, "prolog"),
  });

  const chrono: PremiumChapter[] = c.premiumChapters ?? c.milestones.map((m, i) => ({
    chapter: m.chapter, day: m.day, dateLabel: m.dateLabel, headline: m.headline,
    lines: expandLines(m.lines, c.slug + i), art: m.art, highlight: m.highlight, audioSec: m.audioSec, eventDate: m.eventDate,
  }));
  chrono.forEach((m, i) => {
    // Bab premium ditulis manual: baris narasi dipakai apa adanya (tanpa sisipan otomatis).
    const lines = c.premiumChapters ? [...m.lines] : expandLines(m.lines, c.slug + i);
    out.push({
      id: `bab-${i + 1}`, kind: "chronology", chapter: m.chapter, day: dayFromEventDate(c.eraStart, m.eventDate, m.day),
      dateLabel: m.dateLabel, headline: m.headline, lines, art: m.art,
      highlight: m.highlight ?? [], cues: buildCues(c, m.headline, lines),
      audioDurationSec: m.audioSec ?? voDurationSec(c.slug, `bab-${i + 1}`), pacing: c.pacing,
    });
  });

  const verdictDay = dayFromEventDate(c.eraStart, c.verdict.eventDate, chrono.at(-1)?.day ?? 0);
  out.push({
    id: "vonis", kind: "verdict", chapter: "PUTUSAN", day: verdictDay,
    dateLabel: c.verdict.dateLabel ?? "Menurut putusan pengadilan", headline: c.verdict.headline,
    lines: [...c.verdict.lines], art: c.verdict.art, highlight: c.verdict.highlight ?? ["putusan", "vonis", "menurut"],
    cues: buildCues(c, c.verdict.headline, c.verdict.lines), audioDurationSec: c.verdict.audioSec ?? voDurationSec(c.slug, "vonis"), pacing: c.pacing,
  });

  const aftermathDay = dayFromEventDate(c.eraStart, c.aftermath.eventDate, verdictDay);
  out.push({
    id: "sesudahnya", kind: "aftermath", chapter: "SESUDAHNYA", day: aftermathDay,
    dateLabel: c.aftermath.dateLabel ?? "Kabar terkini", headline: c.aftermath.headline,
    lines: [...c.aftermath.lines], art: c.aftermath.art, highlight: c.aftermath.highlight ?? [],
    cues: buildCues(c, c.aftermath.headline, c.aftermath.lines), audioDurationSec: c.aftermath.audioSec ?? voDurationSec(c.slug, "sesudahnya"), pacing: c.pacing,
  });

  // README channel (ketiga channel, revisi pemilik proyek): SUMBER wajib tampil
  // visual di akhir video. Micro-credit tetap di Chrome; daftar lengkap di story.md.
  out.push({
    id: "sumber", kind: "sources", chapter: "SUMBER & RISET",
    day: aftermathDay, dateLabel: "Cek sebelum membagikan",
    headline: "Sumber bacaan.",
    lines: [
      "Video ini dirangkum dari sumber berikut. Bacalah sebelum membagikan.",
      ...c.sources.slice(0, 3).map((s) => `${s.publisher} — ${s.label}.`),
      `Selengkapnya ${c.sources.length} sumber di deskripsi.`,
    ],
    art: "archive", highlight: ["Sumber", "sebelum membagikan"], cues: [], pacing: c.pacing,
  });

  return out;
}

export function totalFrames(c: CaseSeed): number {
  return buildChapters(c).reduce((a, ch) => a + chapterFrames(ch), 0);
}

export function formatDay(n: number): string {
  return (n < 0 ? "−" : "") + String(Math.abs(Math.round(n))).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}
