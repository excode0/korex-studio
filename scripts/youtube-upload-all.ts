import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { ALL_CASES } from "../src/content/cases/index";
import { totalFrames } from "../src/lib/story";
import { hasYouTubeAuth, findRenderedVideo, uploadShort, videoRelPath, YouTubeError, type UploadShortResult, type YouTubePrivacy } from "../src/lib/youtube";

interface BatchOptions {
  privacyStatus: YouTubePrivacy;
  limit: number;
  shortsOnly: boolean;
  dryRun: boolean;
  only: string[];
  force: boolean;
}

interface UploadStateEntry extends UploadShortResult {
  slug: string;
  uploadedAt: string;
}

type UploadState = Record<string, UploadStateEntry>;

function parseArgs(argv: string[]): BatchOptions {
  const opts: BatchOptions = { privacyStatus: "private", limit: 0, shortsOnly: false, dryRun: false, only: [], force: false };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    const val = () => {
      const v = argv[++i];
      if (!v) throw new YouTubeError(`Nilai untuk ${arg} tidak ada.`, "INVALID_INPUT", 400);
      return v;
    };
    if (arg === "--") continue;
    else if (arg === "--shorts-only") opts.shortsOnly = true;
    else if (arg === "--dry-run") opts.dryRun = true;
    else if (arg === "--force") opts.force = true;
    else if (arg.startsWith("--privacy=")) opts.privacyStatus = arg.slice("--privacy=".length) as YouTubePrivacy;
    else if (arg === "--privacy") opts.privacyStatus = val() as YouTubePrivacy;
    else if (arg.startsWith("--limit=")) opts.limit = Math.max(0, Number(arg.split("=")[1]) || 0);
    else if (arg === "--limit") opts.limit = Math.max(0, Number(val()) || 0);
    else if (arg.startsWith("--only=")) opts.only = arg.slice("--only=".length).split(",").map((s) => s.trim()).filter(Boolean);
    else if (arg === "--only") opts.only = val().split(",").map((s) => s.trim()).filter(Boolean);
    else if (arg === "--help" || arg === "-h") {
      console.log([
        "Usage: npm run youtube:upload:all -- [options]",
        "",
        "Options:",
        "  --privacy <status>  private (default) | unlisted | public",
        "  --limit <n>         Maksimal upload pada run ini (default: 0 = semua)",
        "  --shorts-only       Lewati video yang durasinya > 180 detik",
        "  --only <a,b>        Hanya slug tertentu",
        "  --force             Upload ulang walau sudah ada di state",
        "  --dry-run           Tampilkan rencana tanpa upload",
        "",
        "State disimpan di out/youtube/.upload-state.json dan dipakai untuk resume.",
      ].join("\n"));
      process.exit(0);
    } else {
      throw new YouTubeError(`Argumen tidak dikenal: ${arg}`, "INVALID_INPUT", 400);
    }
  }
  if (!["private", "unlisted", "public"].includes(opts.privacyStatus)) {
    throw new YouTubeError("privacy harus private, unlisted, atau public.", "INVALID_INPUT", 400);
  }
  return opts;
}

function statePath() {
  return join(process.cwd(), "out", "youtube", ".upload-state.json");
}

function readState(): UploadState {
  const p = statePath();
  if (!existsSync(p)) return {};
  try {
    return JSON.parse(readFileSync(p, "utf8")) as UploadState;
  } catch {
    throw new YouTubeError("State upload tidak bisa dibaca. Perbaiki atau hapus out/youtube/.upload-state.json.", "STATE_INVALID", 500);
  }
}

function writeState(state: UploadState) {
  mkdirSync(join(process.cwd(), "out", "youtube"), { recursive: true });
  writeFileSync(statePath(), `${JSON.stringify(state, null, 2)}\n`, "utf8");
}

function log(message: string) {
  console.log(`[${new Date().toLocaleTimeString("id-ID", { hour12: false })}] ${message}`);
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const known = new Set(ALL_CASES.map((c) => c.slug));
  const unknown = opts.only.filter((s) => !known.has(s));
  if (unknown.length) throw new YouTubeError(`Slug tidak dikenal: ${unknown.join(", ")}`, "INVALID_INPUT", 400);

  const state = opts.dryRun ? ({} as UploadState) : readState();
  const eligible = ALL_CASES.filter((c) => {
    if (opts.only.length && !opts.only.includes(c.slug)) return false;
    if (opts.only.length === 0 && opts.shortsOnly && totalFrames(c) / 30 > 180) return false;
    if (opts.only.length > 0 && opts.shortsOnly && totalFrames(c) / 30 > 180) return false;
    return true;
  });

  const queue = eligible.filter((c) => opts.force || !state[c.slug]);
  const planned = opts.limit > 0 ? queue.slice(0, opts.limit) : queue;
  const nonShorts = eligible.filter((c) => totalFrames(c) / 30 > 180);
  if (nonShorts.length && !opts.shortsOnly) {
    log(`Catatan: ${nonShorts.length} video > 180s ikut di queue dan bukan Shorts: ${nonShorts.map((c) => c.slug).join(", ")}`);
  }
  log(`Konten cocok: ${eligible.length}; sudah di state: ${eligible.length - queue.length}; akan diupload: ${planned.length}; privacy: ${opts.privacyStatus}`);
  if (!planned.length) {
    log("Tidak ada yang perlu diupload.");
    return;
  }
  if (opts.dryRun) {
    for (const c of planned) log(`DRY-RUN ${c.slug} ${(totalFrames(c) / 30).toFixed(1)}s`);
    log("Dry-run selesai; tidak ada upload.");
    return;
  }
  if (!hasYouTubeAuth()) {
    throw new YouTubeError("Belum terautentikasi ke YouTube. Jalankan `npm run youtube:auth` terlebih dahulu.", "AUTH_REQUIRED", 401);
  }

  let ok = 0;
  const failed: string[] = [];
  for (let i = 0; i < planned.length; i++) {
    const c = planned[i];
    const file = findRenderedVideo(c) ?? videoRelPath(c);
    if (!existsSync(join(process.cwd(), file))) {
      log(`[${i + 1}/${planned.length}] SKIP ${c.slug}: file tidak ada (${file})`);
      failed.push(c.slug);
      continue;
    }
    try {
      log(`[${i + 1}/${planned.length}] UPLOAD ${c.slug} (${(totalFrames(c) / 30).toFixed(1)}s) ...`);
      const result = await uploadShort({ file, slug: c.slug, privacyStatus: opts.privacyStatus });
      state[c.slug] = { ...result, slug: c.slug, uploadedAt: new Date().toISOString() };
      writeState(state);
      ok++;
      log(`[${i + 1}/${planned.length}] DONE ${c.slug} -> ${result.url} (${result.videoId})`);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      const code = error instanceof YouTubeError ? error.code : "UPLOAD_FAILED";
      log(`[${i + 1}/${planned.length}] ERROR ${c.slug} [${code}]: ${message}`);
      failed.push(c.slug);
      if (code === "AUTH_REQUIRED" || /quota|uploadLimitExceeded|youtubeSignupRequired|forbidden/i.test(message)) {
        log("Menghentikan batch karena error auth/quota/limit. Jalankan ulang perintah yang sama untuk melanjutkan.");
        break;
      }
    }
  }
  log(`Batch selesai: ${ok} sukses; ${failed.length} gagal/dilewati${failed.length ? `: ${failed.join(", ")}` : ""}`);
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
