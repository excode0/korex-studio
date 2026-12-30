import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { ALL_CASES } from "../src/content/cases/index";
import { totalFrames } from "../src/lib/story";
import { hasYouTubeAuth, findRenderedVideo, uploadShort, videoRelPath, YouTubeError, type UploadShortResult } from "../src/lib/youtube";

interface ScheduleOptions {
  limit: number;
  times: string[];
  plan: boolean;
  includeLong: boolean;
  only: string[];
  bulk: boolean;
}

interface ScheduleStateEntry extends UploadShortResult {
  slug: string;
  uploadedAt: string;
  scheduledForWib: string;
  publishAt: string;
}

type ScheduleState = Record<string, ScheduleStateEntry>;

const WIB_OFFSET_MS = 7 * 60 * 60 * 1000;
const DEFAULT_TIMES = ["07:00", "11:30", "15:30", "18:00", "20:30"];

function parseArgs(argv: string[]): ScheduleOptions {
  const opts: ScheduleOptions = { limit: 5, times: DEFAULT_TIMES, plan: false, includeLong: false, only: [], bulk: false };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    const val = () => {
      const v = argv[++i];
      if (!v) throw new YouTubeError(`Nilai untuk ${arg} tidak ada.`, "INVALID_INPUT", 400);
      return v;
    };
    if (arg === "--") continue;
    else if (arg === "--plan" || arg === "--dry-run") opts.plan = true;
    else if (arg === "--include-long") opts.includeLong = true;
    else if (arg === "--bulk" || arg === "--all-now" || arg === "--now") opts.bulk = true;
    else if (arg.startsWith("--limit=")) opts.limit = Math.max(1, Number(arg.split("=")[1]) || 5);
    else if (arg === "--limit") opts.limit = Math.max(1, Number(val()) || 5);
    else if (arg.startsWith("--times=")) opts.times = arg.slice("--times=".length).split(",").map((s) => s.trim()).filter(Boolean);
    else if (arg === "--times") opts.times = val().split(",").map((s) => s.trim()).filter(Boolean);
    else if (arg.startsWith("--only=")) opts.only = arg.slice("--only=".length).split(",").map((s) => s.trim()).filter(Boolean);
    else if (arg === "--only") opts.only = val().split(",").map((s) => s.trim()).filter(Boolean);
    else if (arg === "--help" || arg === "-h") {
      console.log([
        "Usage: npm run youtube:schedule -- [options]",
        "",
        "Upload Shorts privat dengan publishAt terjadwal untuk audiens Indonesia (WIB).",
        "",
        "Options:",
        "  --limit <n>        Jumlah upload pada run ini (default: 5; kuota aman 5/hari)",
        "  --times <hh:mm>    Slot WIB dipisah koma (default: 07:00,11:30,15:30,18:00,20:30)",
        "  --only <a,b>       Hanya slug tertentu",
        "  --include-long     Ikutkan video > 180s (bukan Shorts)",
        "  --bulk             Upload semua sisa sekarang, publishAt disebar 5/hari",
        "  --plan             Tampilkan jadwal tanpa upload",
        "",
        "State disimpan di out/youtube/.upload-state.json; run berikutnya melanjutkan antrean.",
      ].join("\n"));
      process.exit(0);
    } else {
      throw new YouTubeError(`Argumen tidak dikenal: ${arg}`, "INVALID_INPUT", 400);
    }
  }
  if (opts.times.some((t) => !/^([01]\d|2[0-3]):[0-5]\d$/.test(t))) {
    throw new YouTubeError("Format --times harus HH:mm dipisah koma.", "INVALID_INPUT", 400);
  }
  if (opts.limit > 5 && !opts.plan) {
    console.log("Peringatan: > 5 upload/hari berisiko melewati kuota default YouTube Data API (10.000 unit/hari).");
  }
  return opts;
}

function statePath() {
  return join(process.cwd(), "out", "youtube", ".upload-state.json");
}

function readState(): ScheduleState {
  const p = statePath();
  if (!existsSync(p)) return {};
  try {
    return JSON.parse(readFileSync(p, "utf8")) as ScheduleState;
  } catch {
    throw new YouTubeError("State upload tidak bisa dibaca. Perbaiki atau hapus out/youtube/.upload-state.json.", "STATE_INVALID", 500);
  }
}

function writeState(state: ScheduleState) {
  mkdirSync(join(process.cwd(), "out", "youtube"), { recursive: true });
  writeFileSync(statePath(), `${JSON.stringify(state, null, 2)}\n`, "utf8");
}

function wibParts(date: Date) {
  const shifted = new Date(date.getTime() + WIB_OFFSET_MS);
  return {
    y: shifted.getUTCFullYear(),
    m: shifted.getUTCMonth() + 1,
    d: shifted.getUTCDate(),
    hh: String(shifted.getUTCHours()).padStart(2, "0"),
    mm: String(shifted.getUTCMinutes()).padStart(2, "0"),
  };
}

function formatWib(date: Date) {
  const p = wibParts(date);
  return `${p.y}-${String(p.m).padStart(2, "0")}-${String(p.d).padStart(2, "0")} ${p.hh}:${p.mm} WIB`;
}

function wibSlotToDate(dayOffset: number, time: string, now: Date) {
  const base = wibParts(now);
  const [hh, mm] = time.split(":").map(Number);
  const midnightWib = Date.UTC(base.y, base.m - 1, base.d, 0, 0, 0) - WIB_OFFSET_MS;
  return new Date(midnightWib + dayOffset * 24 * 60 * 60 * 1000 + hh * 60 * 60 * 1000 + mm * 60 * 1000);
}

function nextAvailableSlots(now: Date, count: number, times: string[], state: ScheduleState) {
  const occupied = new Set<number>();
  const dayCounts = new Map<string, number>();
  for (const entry of Object.values(state)) {
    if (!entry.publishAt) continue;
    const d = new Date(entry.publishAt);
    if (Number.isNaN(d.getTime())) continue;
    occupied.add(d.getTime());
    const day = formatWib(d).slice(0, 10);
    dayCounts.set(day, (dayCounts.get(day) ?? 0) + 1);
  }
  const slots: Date[] = [];
  const sorted = [...times].sort();
  for (let day = 0; day < 90 && slots.length < count; day++) {
    for (const time of sorted) {
      const slot = wibSlotToDate(day, time, now);
      if (slot.getTime() <= now.getTime() + 5 * 60 * 1000) continue;
      const dayKey = formatWib(slot).slice(0, 10);
      if ((dayCounts.get(dayKey) ?? 0) >= 5) continue;
      if (occupied.has(slot.getTime())) continue;
      slots.push(slot);
      occupied.add(slot.getTime());
      dayCounts.set(dayKey, (dayCounts.get(dayKey) ?? 0) + 1);
      if (slots.length >= count) break;
    }
  }
  return slots;
}

function log(message: string) {
  console.log(`[${new Date().toLocaleTimeString("id-ID", { hour12: false, timeZone: "Asia/Jakarta" })} WIB] ${message}`);
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const known = new Set(ALL_CASES.map((c) => c.slug));
  const unknown = opts.only.filter((s) => !known.has(s));
  if (unknown.length) throw new YouTubeError(`Slug tidak dikenal: ${unknown.join(", ")}`, "INVALID_INPUT", 400);

  const state = readState();
  const now = new Date();
  const eligible = ALL_CASES.filter((c) => {
    if (opts.only.length) return opts.only.includes(c.slug);
    if (!opts.includeLong && totalFrames(c) / 30 > 180) return false;
    return true;
  });
  const queue = eligible.filter((c) => !state[c.slug] && findRenderedVideo(c) !== null);
  const todayWib = formatWib(now).slice(0, 10);
  const uploadedToday = Object.values(state).filter((entry) => entry.uploadedAt && formatWib(new Date(entry.uploadedAt)).startsWith(todayWib)).length;
  const dailyCap = 5;
  const remainingToday = Math.max(0, Math.min(opts.limit, dailyCap) - uploadedToday);
  const batch = opts.bulk ? queue : queue.slice(0, remainingToday);
  const skippedState = eligible.length - eligible.filter((c) => !state[c.slug]).length;
  const skippedLong = opts.includeLong ? 0 : ALL_CASES.filter((c) => totalFrames(c) / 30 > 180 && !state[c.slug]).length;
  log(`Antrean konten: ${queue.length} tersisa; batch ini: ${batch.length}; sudah terupload total: ${skippedState}; hari ini (${todayWib} WIB): ${uploadedToday}/${dailyCap}; video >180s dilewati: ${skippedLong}`);
  if (!batch.length) {
    log(uploadedToday >= dailyCap && !opts.bulk ? `Kuota harian upload (${dailyCap}/hari) sudah terpakai. Coba lagi besok.` : "Tidak ada konten tersisa untuk dijadwalkan.");
    return;
  }

  const slots = nextAvailableSlots(now, batch.length, opts.times, state);
  if (slots.length < batch.length) throw new YouTubeError("Slot jadwal tidak cukup.", "INVALID_INPUT", 400);
  batch.forEach((c, i) => {
    log(`RENCANA ${i + 1}/${batch.length} ${c.slug} (${(totalFrames(c) / 30).toFixed(1)}s) -> ${formatWib(slots[i])} (${slots[i].toISOString()})`);
  });

  if (opts.plan) {
    log("Mode --plan: tidak ada upload.");
    return;
  }
  if (!hasYouTubeAuth()) {
    throw new YouTubeError("Belum terautentikasi ke YouTube. Jalankan `npm run youtube:auth` terlebih dahulu.", "AUTH_REQUIRED", 401);
  }

  const liveState = readState();
  let ok = 0;
  const failed: string[] = [];
  for (let i = 0; i < batch.length; i++) {
    const c = batch[i];
    const slot = slots[i];
    const file = findRenderedVideo(c) ?? videoRelPath(c);
    try {
      log(`[${i + 1}/${batch.length}] UPLOAD ${c.slug} -> publikasi ${formatWib(slot)} ...`);
      const result = await uploadShort({ file, slug: c.slug, privacyStatus: "private", publishAt: slot.toISOString() });
      liveState[c.slug] = {
        ...result,
        slug: c.slug,
        uploadedAt: new Date().toISOString(),
        publishAt: result.publishAt ?? slot.toISOString(),
        scheduledForWib: formatWib(slot),
      };
      writeState(liveState);
      ok++;
      log(`[${i + 1}/${batch.length}] DONE ${c.slug} -> ${result.url} (terjadwal ${formatWib(slot)})`);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      const code = error instanceof YouTubeError ? error.code : "UPLOAD_FAILED";
      log(`[${i + 1}/${batch.length}] ERROR ${c.slug} [${code}]: ${message}`);
      failed.push(c.slug);
      if (code === "AUTH_REQUIRED" || /quota|uploadLimitExceeded|youtubeSignupRequired|forbidden/i.test(message)) {
        log("Menghentikan batch karena error auth/quota/limit. Jalankan ulang besok/berikutnya untuk melanjutkan.");
        break;
      }
    }
  }
  log(`Selesai: ${ok} terjadwal; ${failed.length} gagal${failed.length ? `: ${failed.join(", ")}` : ""}`);
  if (failed.length) process.exitCode = 1;
}

main().catch((error) => {
  if (error instanceof YouTubeError) {
    console.error(`Gagal [${error.code}]: ${error.message}`);
  } else {
    console.error(error);
  }
  process.exit(1);
});
