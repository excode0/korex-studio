#!/usr/bin/env tsx
/**
 * Generate voice-over Speechify per konten (multi-key dengan rotasi otomatis).
 *
 * Pakai:
 *   npx tsx scripts/generate-vo.ts <slug> [--voice=senja] [--force]
 *   npx tsx scripts/generate-vo.ts --all [--channel=timenull] [--limit=30] [--offset=60]
 *
 * - Endpoint: POST https://api.speechify.ai/v1/audio/speech (model simba-3.5, language id-ID).
 * - Key: semua EX_SPEECHIFY_TOKEN[_N] / SPEECHIFY_API_KEY[_N] dari env atau .env
 *   (termasuk daftar koma dalam satu variabel). Bila key aktif terkena limit
 *   (HTTP 429/402/403/503 atau pesan rate/limit/quota), request yang sama
 *   otomatis diulang dengan key berikutnya. Token tidak pernah dicetak —
 *   log hanya menyebut indeks key (#1, #2, ...).
 * - Output utama: src/content/<channel>/<slug>/assets/vo/<unit>.mp3 + .marks.json
 *   (+ cache.json, timing.json). Salinan render yang sama ditulis ke
 *   public/vo/<slug>/ agar jalur staticFile Remotion tetap bekerja.
 * - Cache berbasis sha256(text|voice|model|language): unit yang sudah ada
 *   (di assets/vo maupun public/vo lama) tidak memanggil API ulang kecuali --force;
 *   salinan yang kurang di salah satu lokasi dilengkapi otomatis.
 * - Durasi bab = speech_marks.end_time asli + jeda eksplisit PAUSE_MS.
 * - Mode massal (--all/--channel) bersifat resumable: kegagalan satu slug
 *   dicatat dan proses lanjut ke slug berikutnya; jalankan ulang untuk
 *   melanjutkan (unit yang sudah ada menjadi cache hit).
 */
import { createHash } from "node:crypto";
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MODEL = "simba-3.5";
const LANGUAGE = "id-ID";
const API_URL = "https://api.speechify.ai/v1/audio/speech";
const CHANNELS = ["timenull", "korex", "excode"] as const;
type Channel = (typeof CHANNELS)[number];

/** Jeda setelah bab dalam milidetik — eksplisit, bagian dari durasi bab. Unit terakhir 0. */
const PAUSE_MS: Record<string, number> = {
  prolog: 600,
  chronology: 800,
  verdict: 1000,
  aftermath: 800,
};

type Unit = { id: string; kind: string; text: string };
type WordMark = { text: string; startMs: number; endMs: number; startChar?: number; endChar?: number };
type CacheEntry = {
  file: string;
  marksFile: string;
  durationMs: number;
  billableCharacters: number;
};

const TOKEN_NAME_RE = /^(EX_SPEECHIFY_TOKEN|SPEECHIFY_API_KEY)(_\d+)?$/;

function collectTokensFrom(source: Record<string, string | undefined>): string[] {
  const names = Object.keys(source)
    .filter((k) => TOKEN_NAME_RE.test(k))
    .sort((a, b) => {
      const rank = (k: string) => (/_(\d+)$/.test(k) ? Number(k.match(/_(\d+)$/)![1]) : 0);
      return rank(a) - rank(b) || a.localeCompare(b);
    });
  const out: string[] = [];
  for (const name of names) {
    const raw = source[name] ?? "";
    for (const part of raw.split(",")) {
      const tok = part.trim().replace(/^["']|["']$/g, "");
      if (tok && !out.includes(tok)) out.push(tok);
    }
  }
  return out;
}

function loadTokens(): string[] {
  const fromEnv = collectTokensFrom(process.env);
  const envPath = join(process.cwd(), ".env");
  const fileVars: Record<string, string> = {};
  if (existsSync(envPath)) {
    for (const line of readFileSync(envPath, "utf8").split(/\r?\n/)) {
      const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.+?)\s*$/);
      if (m) fileVars[m[1]] = m[2];
    }
  }
  // Gabungkan env proses + .env (env didahulukan), dedupe per nilai.
  const merged = [...fromEnv];
  for (const tok of collectTokensFrom(fileVars)) {
    if (!merged.includes(tok)) merged.push(tok);
  }
  if (merged.length) return merged;
  throw new Error(
    "Token Speechify belum diisi: tidak ada EX_SPEECHIFY_TOKEN[_N] / SPEECHIFY_API_KEY[_N] di env maupun .env. "
    + "Isi satu atau beberapa key, lalu jalankan lagi.");
}

interface TokenState {
  tokens: string[];
  index: number;
  rotations: number;
  successes: number[];
  failures: number[];
}

function hashOf(text: string, voiceId: string): string {
  return createHash("sha256").update(`${text}|${voiceId}|${MODEL}|${LANGUAGE}`, "utf8").digest("hex");
}

/** FNV-1a 32-bit — harus identik dengan src/lib/timing.ts dan scripts/build-vo-registry.mjs. */
function fnv1a(text: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h.toString(16).padStart(8, "0");
}

type VoChapterOut = {
  id: string;
  text: string;
  chapterDurationMs: number;
  words: WordMark[];
};

/** Perbarui registry sinkronisasi caption (vo-durations.json + vo-registry.json) untuk satu slug. */
function updateVoRegistries(slug: string, chapters: VoChapterOut[]): void {
  const durationsPath = join(process.cwd(), "src/lib/vo-durations.json");
  const registryPath = join(process.cwd(), "src/lib/vo-registry.json");
  let durations: Record<string, number> = {};
  let byHash: Record<string, unknown> = {};
  try {
    durations = (JSON.parse(readFileSync(durationsPath, "utf8")) as { durations?: Record<string, number> }).durations ?? {};
  } catch { /* buat baru */ }
  try {
    byHash = (JSON.parse(readFileSync(registryPath, "utf8")) as { byHash?: Record<string, unknown> }).byHash ?? {};
  } catch { /* buat baru */ }
  for (const key of Object.keys(durations)) if (key.startsWith(`${slug}|`)) delete durations[key];
  for (const [key, val] of Object.entries(byHash)) {
    if ((val as { slug?: string })?.slug === slug) delete byHash[key];
  }
  for (const ch of chapters) {
    durations[`${slug}|${ch.id}`] = ch.chapterDurationMs;
    byHash[fnv1a(ch.text)] = {
      slug,
      unit: ch.id,
      len: ch.text.length,
      prefix: ch.text.slice(0, 80),
      // String angka + sentinel akhir (endMs kata-i = ms[i+1]); lihat build-vo-registry.mjs.
      ms: ch.words.length ? [...ch.words.map((w) => w.startMs), ch.words[ch.words.length - 1].endMs].join(",") : "",
      cs: ch.words.length ? [...ch.words.map((w) => w.startChar ?? -1), ch.words[ch.words.length - 1].endChar ?? -1].join(",") : "",
    };
  }
  writeFileSync(durationsPath, JSON.stringify({ version: 1, durations }, null, 1) + "\n", "utf8");
  // Compact — file ini diimpor timing.ts ke bundle Remotion/Next.
  writeFileSync(registryPath, JSON.stringify({ version: 1, byHash }) + "\n", "utf8");
}

async function synthesizeOnce(token: string, text: string, voiceId: string) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      input: text,
      voice_id: voiceId,
      model: MODEL,
      language: LANGUAGE,
      audio_format: "mp3",
      output_format: "mp3_24000_128",
      options: { text_normalization: true, loudness_normalization: true },
    }),
  });
  if (!res.ok) {
    const body = (await res.text()).slice(0, 600);
    const err = new Error(`Speechify POST gagal HTTP ${res.status} untuk voice ${voiceId}: ${body}`) as Error & { status?: number };
    err.status = res.status;
    throw err;
  }
  return (await res.json()) as {
    audio_data: string;
    audio_format: string;
    billable_characters_count?: number;
    speech_marks?: {
      end_time?: number;
      chunks?: Array<{ start_time?: number; end_time?: number; start?: number; end?: number; value?: string }>;
    };
  };
}

const LIMIT_STATUSES = new Set([401, 402, 403, 429, 503]);

async function synthesizeRotated(state: TokenState, text: string, voiceId: string) {
  let lastErr: Error | undefined;
  const startIndex = state.index;
  for (let attempt = 0; attempt < state.tokens.length; attempt++) {
    const idx = (startIndex + attempt) % state.tokens.length;
    try {
      const resp = await synthesizeOnce(state.tokens[idx], text, voiceId);
      if (idx !== state.index) {
        console.log(`  [rotasi] key#${state.index + 1} -> key#${idx + 1} berhasil`);
        state.rotations++;
      }
      state.index = idx;
      state.successes[idx]++;
      return resp;
    } catch (e) {
      const err = e as Error & { status?: number };
      lastErr = err;
      state.failures[idx]++;
      const isLimit = LIMIT_STATUSES.has(err.status ?? 0) || /rate|limit|quota|too many/i.test(err.message);
      console.log(`  [key#${idx + 1}] gagal HTTP ${err.status ?? "?"}${isLimit ? " (limit) — rotasi ke key berikutnya" : ""}`);
      if (!isLimit) throw err;
      state.index = (idx + 1) % state.tokens.length;
    }
  }
  throw new Error(`Semua ${state.tokens.length} key Speechify gagal/limit. Terakhir: ${lastErr?.message ?? "tidak diketahui"}`);
}

interface SlugResult {
  slug: string;
  totalMs: number;
  totalSeconds: number;
  withinLimit180s: boolean;
  billable: number;
  units: number;
}

async function generateOne(slug: string, voiceId: string, force: boolean, state: TokenState): Promise<SlugResult> {
  const candidates = [
    ...CHANNELS.map((ch) => join(process.cwd(), "src/content", ch, slug)),
    join(process.cwd(), "src/content/_uploaded", slug),
  ];
  const caseDir = candidates.find((d) => existsSync(join(d, "lib", "chapters.json")) || existsSync(join(d, "chapters.json")))
    ?? candidates[candidates.length - 1];
  const chaptersPath = existsSync(join(caseDir, "lib", "chapters.json"))
    ? join(caseDir, "lib", "chapters.json")
    : join(caseDir, "chapters.json");
  const doc = JSON.parse(readFileSync(chaptersPath, "utf8")) as {
    hook: string;
    chapters: Array<{ id: string; lines: string[] }>;
    verdict: { lines: string[] };
    aftermath: { lines: string[] };
  };

  const units: Unit[] = [
    { id: "prolog", kind: "prolog", text: doc.hook },
    ...doc.chapters.map((c) => ({ id: c.id, kind: "chronology", text: c.lines.join(" ") })),
    { id: "vonis", kind: "verdict", text: doc.verdict.lines.join(" ") },
    { id: "sesudahnya", kind: "aftermath", text: doc.aftermath.lines.join(" ") },
  ];

  const assetsVoDir = join(caseDir, "assets", "vo");
  const publicVoDir = join(process.cwd(), "public/vo", slug);
  mkdirSync(assetsVoDir, { recursive: true });
  mkdirSync(publicVoDir, { recursive: true });

  const loadCache = (p: string): Record<string, CacheEntry> => {
    try {
      return existsSync(p) ? (JSON.parse(readFileSync(p, "utf8")) as Record<string, CacheEntry>) : {};
    } catch {
      return {};
    }
  };
  const assetsCachePath = join(assetsVoDir, "cache.json");
  const publicCachePath = join(publicVoDir, "cache.json");
  const cache: Record<string, CacheEntry> = {
    ...loadCache(publicCachePath),
    ...loadCache(assetsCachePath),
  };
  const saveCaches = () => {
    writeFileSync(assetsCachePath, JSON.stringify(cache, null, 1) + "\n", "utf8");
    writeFileSync(publicCachePath, JSON.stringify(cache, null, 1) + "\n", "utf8");
  };

  const chaptersOut: Array<Record<string, unknown>> = [];
  let totalMs = 0;
  let totalBillable = 0;

  for (let i = 0; i < units.length; i++) {
    const unit = units[i];
    const isLast = i === units.length - 1;
    const pauseAfterMs = isLast ? 0 : (PAUSE_MS[unit.kind] ?? 800);
    const hash = hashOf(unit.text, voiceId);
    const mp3Rel = `vo/${slug}/${unit.id}.mp3`;
    const marksRel = `vo/${slug}/${unit.id}.marks.json`;
    const assetMp3 = join(assetsVoDir, `${unit.id}.mp3`);
    const assetMarks = join(assetsVoDir, `${unit.id}.marks.json`);
    const publicMp3 = join(publicVoDir, `${unit.id}.mp3`);
    const publicMarks = join(publicVoDir, `${unit.id}.marks.json`);

    let words: WordMark[] = [];
    let durationMs = 0;
    let billable = 0;
    const hit = !force ? cache[hash] : undefined;
    const mp3Src = existsSync(assetMp3) && statSync(assetMp3).size > 0 ? assetMp3
      : existsSync(publicMp3) && statSync(publicMp3).size > 0 ? publicMp3 : null;
    const marksSrc = existsSync(assetMarks) ? assetMarks
      : existsSync(publicMarks) ? publicMarks : null;
    const hitUsable = Boolean(hit && mp3Src && marksSrc);

    if (hitUsable) {
      // Lengkapi salinan di kedua lokasi tanpa panggilan API.
      if (!existsSync(assetMp3) && mp3Src) copyFileSync(mp3Src, assetMp3);
      if (!existsSync(publicMp3) && mp3Src) copyFileSync(mp3Src, publicMp3);
      if (!existsSync(assetMarks) && marksSrc) copyFileSync(marksSrc, assetMarks);
      if (!existsSync(publicMarks) && marksSrc) copyFileSync(marksSrc, publicMarks);
      const marks = JSON.parse(readFileSync(marksSrc!, "utf8")) as { words?: WordMark[]; durationMs?: number };
      words = marks.words ?? [];
      durationMs = marks.durationMs ?? hit!.durationMs;
      console.log(`  cache  ${unit.id.padEnd(12)} ${durationMs} ms`);
    } else {
      const resp = await synthesizeRotated(state, unit.text, voiceId);
      const audio = Buffer.from(resp.audio_data, "base64");
      if (audio.length === 0) throw new Error(`Audio kosong dari Speechify untuk unit ${unit.id} (${slug}).`);
      writeFileSync(assetMp3, audio);
      copyFileSync(assetMp3, publicMp3);
      words = (resp.speech_marks?.chunks ?? []).map((c) => ({
        text: c.value ?? "",
        startMs: c.start_time ?? 0,
        endMs: c.end_time ?? 0,
        startChar: c.start,
        endChar: c.end,
      }));
      durationMs = resp.speech_marks?.end_time ?? (words.length ? words[words.length - 1].endMs : 0);
      billable = resp.billable_characters_count ?? 0;
      totalBillable += billable;
      const marksJson = JSON.stringify({ words, durationMs }, null, 1) + "\n";
      writeFileSync(assetMarks, marksJson, "utf8");
      writeFileSync(publicMarks, marksJson, "utf8");
      cache[hash] = { file: mp3Rel, marksFile: marksRel, durationMs, billableCharacters: billable };
      saveCaches();
      console.log(`  api    ${unit.id.padEnd(12)} ${durationMs} ms (${audio.length} byte, billable ${billable}, key#${state.index + 1})`);
    }

    const chapterTotalMs = durationMs + pauseAfterMs;
    totalMs += chapterTotalMs;
    chaptersOut.push({
      id: unit.id,
      kind: unit.kind,
      text: unit.text,
      audioFile: mp3Rel,
      marksFile: marksRel,
      durationMs,
      pauseAfterMs,
      chapterDurationMs: chapterTotalMs,
      wordCount: words.length,
      billableCharacters: billable,
      words,
    });
  }

  const timing = {
    slug,
    voiceId,
    model: MODEL,
    language: LANGUAGE,
    generatedAt: new Date().toISOString(),
    pausePolicyMs: PAUSE_MS,
    totalDurationMs: totalMs,
    totalSeconds: Math.round((totalMs / 1000) * 10) / 10,
    withinLimit180s: totalMs <= 180_000,
    billableCharactersThisRun: totalBillable,
    chapters: chaptersOut,
  };
  mkdirSync(join(process.cwd(), "data"), { recursive: true });
  const timingJson = JSON.stringify(timing, null, 1) + "\n";
  writeFileSync(join(process.cwd(), "data/timing.json"), timingJson, "utf8");
  writeFileSync(join(process.cwd(), "data", `timing-${slug}.json`), timingJson, "utf8");
  writeFileSync(join(publicVoDir, "timing.json"), timingJson, "utf8");
  writeFileSync(join(assetsVoDir, "timing.json"), timingJson, "utf8");
  updateVoRegistries(slug, chaptersOut as unknown as VoChapterOut[]);

  console.log(`  selesai ${slug}: total ${totalMs} ms (${(totalMs / 1000).toFixed(1)} dtk, billable run ini ${totalBillable})`);
  return {
    slug,
    totalMs,
    totalSeconds: timing.totalSeconds,
    withinLimit180s: timing.withinLimit180s,
    billable: totalBillable,
    units: units.length,
  };
}

function scanSlugs(channels: Channel[]): string[] {
  const root = process.cwd();
  const out: string[] = [];
  for (const ch of channels) {
    const base = join(root, "src/content", ch);
    if (!existsSync(base)) continue;
    for (const d of readdirSync(base).filter((x) => x !== "assets").sort()) {
      if (existsSync(join(base, d, "lib", "chapters.json")) || existsSync(join(base, d, "chapters.json"))) {
        out.push(d);
      }
    }
  }
  return out;
}

async function main() {
  const argv = process.argv.slice(2);
  // Terima kedua bentuk: --flag=nilai dan --flag nilai (shell Windows dapat memecah bentuk =)
  const VALUE_FLAGS = ["--voice", "--channel", "--limit", "--offset"];
  const flagVal = (name: string): string | undefined => {
    const eq = argv.find((a) => a.startsWith(name + "="));
    if (eq) return eq.split("=").slice(1).join("=");
    const idx = argv.indexOf(name);
    return idx >= 0 && argv[idx + 1] ? argv[idx + 1] : undefined;
  };
  const voiceId = flagVal("--voice") ?? "senja";
  const force = argv.includes("--force");
  const limit = Number(flagVal("--limit") ?? 0) || 0;
  const offset = Number(flagVal("--offset") ?? 0) || 0;
  const channelArg = flagVal("--channel");
  const positional: string[] = [];
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (VALUE_FLAGS.some((f) => a === f || a.startsWith(f + "="))) {
      if (VALUE_FLAGS.includes(a) && i + 1 < argv.length) i++; // lewati nilai flag berikutnya
      continue;
    }
    if (a.startsWith("--")) continue;
    positional.push(a);
  }
  const bulk = argv.includes("--all") || Boolean(channelArg) || positional.length > 1;

  let targets: string[];
  if (bulk) {
    const channels: Channel[] = channelArg
      ? [channelArg as Channel]
      : [...CHANNELS];
    targets = scanSlugs(channels);
    if (positional.length) {
      const wanted = new Set(positional);
      targets = targets.filter((s) => wanted.has(s));
    }
    if (offset) targets = targets.slice(offset);
    if (limit) targets = targets.slice(0, limit);
  } else {
    const slug = positional[0];
    if (!slug) {
      console.error("Pakai: npx tsx scripts/generate-vo.ts <slug> [--voice=senja] [--force]");
      console.error("   atau: npx tsx scripts/generate-vo.ts --all [--channel=timenull] [--limit=30] [--offset=60]");
      process.exit(1);
    }
    targets = [slug];
  }

  const tokens = loadTokens();
  const state: TokenState = {
    tokens,
    index: 0,
    rotations: 0,
    successes: tokens.map(() => 0),
    failures: tokens.map(() => 0),
  };
  console.log(`Token Speechify tersedia: ${tokens.length} key (rotasi otomatis bila kena limit). Target: ${targets.length} konten.`);

  const results: SlugResult[] = [];
  const failed: string[] = [];
  for (let i = 0; i < targets.length; i++) {
    const slug = targets[i];
    console.log(`\n[${i + 1}/${targets.length}] ${slug}`);
    try {
      results.push(await generateOne(slug, voiceId, force, state));
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      console.error(`  GAGAL ${slug}: ${msg}`);
      failed.push(slug);
      if (!bulk) throw e;
    }
  }

  const totalBillable = results.reduce((a, r) => a + r.billable, 0);
  console.log(`\nRINGKASAN: berhasil ${results.length}/${targets.length} konten | gagal ${failed.length}` +
    (failed.length ? ` (${failed.join(", ")})` : ""));
  console.log(`Billable run ini: ${totalBillable} karakter | rotasi key: ${state.rotations} | sukses per key: ${state.successes.join(", ")}`);
  if (failed.length) {
    console.error("Slug gagal di atas dapat dijalankan ulang (resumable — unit yang sudah ada menjadi cache hit).");
    process.exit(1);
  }
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : String(e));
  process.exit(1);
});
