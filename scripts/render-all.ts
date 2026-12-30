import { spawn } from "node:child_process";
import { existsSync, mkdirSync, renameSync, rmSync, statSync, unlinkSync } from "node:fs";
import { cpus } from "node:os";
import { join, resolve } from "node:path";
import { bundle } from "@remotion/bundler";
import { renderMedia, selectComposition } from "@remotion/renderer";
import { ALL_CASES } from "../src/content/cases/index";
import { channelOf } from "../src/lib/cases";
import { CHANNEL_OUT_FOLDER } from "../src/lib/youtube";
import { totalFrames } from "../src/lib/story";

interface Options {
  workers: number;
  force: boolean;
  only: string[];
  channel: string;
  slugs: string[];
  serveUrl: string | null;
  workerId: string;
  gl: "angle-egl" | "angle" | "egl" | "swangle" | "swiftshader" | "vulkan";
  concurrency: number;
}

function parseArgs(argv: string[]): Options {
  // Default RAM-friendly di laptop: SATU worker (satu Chromium) dengan frame
  // diparalelkan di dalam browser (concurrency otomatis maks 4 tab). Tiga
  // worker lama = tiga Chromium -> swapping di RAM 8GB dan terasa lag.
  // Pakai --workers=N / --concurrency=N untuk menyesuaikan mesin masing-masing.
  const opts: Options = { workers: 1, force: false, only: [], channel: "", slugs: [], serveUrl: null, workerId: "", gl: "angle-egl", concurrency: 0 };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    const val = () => {
      const v = argv[++i];
      if (!v) throw new Error(`Nilai untuk ${arg} tidak ada`);
      return v;
    };
    if (arg.startsWith("--workers=")) opts.workers = Math.max(1, Number(arg.split("=")[1]) || 2);
    else if (arg === "--workers") opts.workers = Math.max(1, Number(val()) || 2);
    else if (arg === "--force") opts.force = true;
    else if (arg.startsWith("--only=")) opts.only = arg.slice("--only=".length).split(",").map((s) => s.trim()).filter(Boolean);
    else if (arg === "--only") opts.only = val().split(",").map((s) => s.trim()).filter(Boolean);
    else if (arg.startsWith("--channel=")) opts.channel = arg.slice("--channel=".length).trim();
    else if (arg === "--channel") opts.channel = val().trim();
    else if (arg.startsWith("--slugs=")) opts.slugs = arg.slice("--slugs=".length).split(",").filter(Boolean);
    else if (arg === "--slugs") opts.slugs = val().split(",").filter(Boolean);
    else if (arg.startsWith("--serve-url=")) opts.serveUrl = arg.slice("--serve-url=".length);
    else if (arg === "--serve-url") opts.serveUrl = val();
    else if (arg.startsWith("--gl=")) opts.gl = arg.slice("--gl=".length) as Options["gl"];
    else if (arg === "--gl") opts.gl = val() as Options["gl"];
    else if (arg.startsWith("--concurrency=")) opts.concurrency = Math.max(1, Number(arg.split("=")[1]) || 1);
    else if (arg === "--concurrency") opts.concurrency = Math.max(1, Number(val()) || 1);
    else if (arg.startsWith("--worker=")) opts.workerId = arg.slice("--worker=".length);
    else throw new Error(`Argumen tidak dikenal: ${arg}`);
  }
  if (!opts.concurrency) opts.concurrency = Math.max(1, Math.min(4, cpus().length));
  return opts;
}

function log(message: string) {
  console.log(`[${new Date().toLocaleTimeString("id-ID", { hour12: false })}] ${message}`);
}

const CASE_BY_SLUG = new Map(ALL_CASES.map((c) => [c.slug, c]));

function folderOf(slug: string): string {
  const c = CASE_BY_SLUG.get(slug);
  return CHANNEL_OUT_FOLDER[c ? channelOf(c) : "timenull"] ?? "time-null";
}

function finalPath(slug: string) {
  return join(process.cwd(), "out", folderOf(slug), `${slug}.mp4`);
}

function legacyPath(slug: string) {
  return join(process.cwd(), "out", "youtube", `${slug}.mp4`);
}

function tempPath(slug: string) {
  return join(process.cwd(), "out", folderOf(slug), `.${slug}.rendering.mp4`);
}

function goodExisting(slug: string): boolean {
  for (const p of [finalPath(slug), legacyPath(slug)]) {
    if (existsSync(p) && statSync(p).size > 100_000) return true;
  }
  return false;
}

/** Pindahkan render lama dari out/youtube/ ke folder channel-nya (sekali jalan). */
function migrateLegacy(selected: typeof ALL_CASES): number {
  let moved = 0;
  for (const c of selected) {
    const from = legacyPath(c.slug);
    const to = finalPath(c.slug);
    if (existsSync(from) && !existsSync(to) && statSync(from).size > 100_000) {
      mkdirSync(join(process.cwd(), "out", folderOf(c.slug)), { recursive: true });
      renameSync(from, to);
      moved++;
      log(`MIGRASI ${c.slug} -> out/${folderOf(c.slug)}/${c.slug}.mp4`);
    }
  }
  return moved;
}

function assignBalanced(cases: typeof ALL_CASES): string[][] {
  const sorted = [...cases].sort((a, b) => totalFrames(b) - totalFrames(a));
  const buckets = Array.from({ length: opts.workers }, () => ({ load: 0, items: [] as string[] }));
  for (const c of sorted) {
    let best = 0;
    for (let i = 1; i < buckets.length; i++) if (buckets[i].load < buckets[best].load) best = i;
    buckets[best].items.push(c.slug);
    buckets[best].load += totalFrames(c);
  }
  return buckets.map((b) => b.items);
}

const opts = parseArgs(process.argv.slice(2));
const root = process.cwd();
const outDir = join(root, "out", "youtube");
const bundleDir = join(root, "out", ".render-bundle");
mkdirSync(outDir, { recursive: true });

async function renderOne(slug: string, serveUrl: string, workerId: string): Promise<boolean> {
  if (!opts.force && goodExisting(slug)) {
    log(`[w${workerId}] SKIP ${slug} (sudah ada)`);
    return true;
  }
  const target = finalPath(slug);
  const temp = tempPath(slug);
  mkdirSync(join(process.cwd(), "out", folderOf(slug)), { recursive: true });
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      if (existsSync(temp)) unlinkSync(temp);
      const inputProps = { slug };
      const started = Date.now();
      log(`[w${workerId}] START ${slug} (attempt ${attempt})`);
      const composition = await selectComposition({
        serveUrl,
        id: "KorexVertical",
        inputProps,
        chromiumOptions: { gl: opts.gl },
        logLevel: "error",
      });
      let lastPct = -1;
      await renderMedia({
        composition,
        serveUrl,
        codec: "h264",
        outputLocation: temp,
        inputProps,
        concurrency: opts.concurrency,
        chromiumOptions: { gl: opts.gl },
        overwrite: true,
        logLevel: "error",
        imageFormat: "jpeg",
        onProgress: ({ progress }) => {
          const pct = Math.round(progress * 100);
          if (pct >= lastPct + 10) {
            lastPct = pct;
            log(`[w${workerId}] ${slug} ${pct}% (${Math.round((Date.now() - started) / 1000)}s)`);
          }
        },
      });
      if (!existsSync(temp) || statSync(temp).size < 100_000) throw new Error("Output kosong/tidak lengkap");
      if (existsSync(target)) unlinkSync(target);
      renameSync(temp, target);
      const mb = (statSync(target).size / (1024 * 1024)).toFixed(1);
      log(`[w${workerId}] DONE ${slug} ${mb} MB dalam ${Math.round((Date.now() - started) / 1000)}s`);
      return true;
    } catch (error) {
      log(`[w${workerId}] ERROR ${slug} attempt ${attempt}: ${error instanceof Error ? error.message.split("\n")[0] : String(error)}`);
      if (existsSync(temp)) {
        try { unlinkSync(temp); } catch { /* ignore */ }
      }
      if (attempt < 3) await new Promise((r) => setTimeout(r, 3000));
    }
  }
  log(`[w${workerId}] FAILED ${slug}`);
  return false;
}

async function runWorker() {
  if (!opts.serveUrl) throw new Error("Worker butuh --serve-url");
  const serveUrl = resolve(root, opts.serveUrl);
  log(`[w${opts.workerId}] mulai ${opts.slugs.length} konten`);
  let ok = 0;
  const failed: string[] = [];
  for (const slug of opts.slugs) {
    const success = await renderOne(slug, serveUrl, opts.workerId);
    if (success) ok++;
    else failed.push(slug);
  }
  log(`[w${opts.workerId}] selesai: ${ok}/${opts.slugs.length} sukses${failed.length ? `; gagal: ${failed.join(", ")}` : ""}`);
  if (failed.length) process.exit(1);
}

async function runParent() {
  const selected = opts.only.length
    ? ALL_CASES.filter((c) => opts.only.includes(c.slug))
    : opts.channel
      ? ALL_CASES.filter((c) => channelOf(c) === opts.channel)
      : [...ALL_CASES];
  if (opts.channel && !opts.only.length && !selected.length) {
    throw new Error(`Channel tidak dikenal: ${opts.channel} (pakai timenull|korex|excode)`);
  }
  if (opts.only.length && selected.length !== opts.only.length) {
    const known = new Set(ALL_CASES.map((c) => c.slug));
    const unknown = opts.only.filter((s) => !known.has(s));
    throw new Error(`Slug tidak dikenal: ${unknown.join(", ")}`);
  }
  if (!opts.force) migrateLegacy(selected);
  const pending = opts.force ? selected : selected.filter((c) => !goodExisting(c.slug));
  const already = selected.length - pending.length;
  log(`Konten terpilih: ${selected.length}; sudah ada: ${already}; akan dirender: ${pending.length} (workers=${opts.workers}, concurrency=${opts.concurrency})`);
  if (!pending.length) {
    log("Semua video sudah tersedia. Pakai --force untuk render ulang.");
    return;
  }
  const workerCount = Math.min(opts.workers, pending.length);
  const pendingCases = pending;
  const prevWorkers = opts.workers;
  opts.workers = workerCount;
  const buckets = assignBalanced(pendingCases);
  opts.workers = prevWorkers;

  log(`Membuat bundle Remotion di ${bundleDir} ...`);
  rmSync(bundleDir, { recursive: true, force: true });
  let lastBundlePct = -1;
  const serveUrl = await bundle({
    entryPoint: join(root, "src", "remotion", "index.ts"),
    outDir: bundleDir,
    onProgress: (pct) => {
      if (pct >= lastBundlePct + 25) {
        lastBundlePct = pct;
        log(`Bundle ${pct}%`);
      }
    },
  });
  log(`Bundle selesai: ${serveUrl}`);

  const script = join(root, "scripts", "render-all.ts");
  const tsxCli = join(root, "node_modules", "tsx", "dist", "cli.mjs");
  log(`Menjalankan ${workerCount} worker paralel...`);
  const exits = await Promise.all(
    buckets.map((slugs, i) => new Promise<number>((resolvePromise) => {
      const workerId = String(i + 1);
      const args = [
        tsxCli,
        script,
        `--worker=${workerId}`,
        `--serve-url=${serveUrl}`,
        `--slugs=${slugs.join(",")}`,
        `--gl=${opts.gl}`,
        `--concurrency=${opts.concurrency}`,
        ...(opts.force ? ["--force"] : []),
      ];
      const child = spawn(process.execPath, args, { cwd: root, env: { ...process.env }, stdio: "inherit" });
      child.on("close", (code) => resolvePromise(code ?? 1));
      child.on("error", (error) => {
        log(`[w${workerId}] gagal spawn: ${error.message}`);
        resolvePromise(1);
      });
    })),
  );
  if (exits.some((code) => code !== 0)) {
    log(`SELESAI DENGAN KEGAGALAN (exit ${exits.join(",")}). Jalankan ulang perintah yang sama untuk meresume yang belum jadi.`);
    process.exit(1);
  }
  log("SEMUA RENDER SELESAI");
}

if (opts.slugs.length) {
  runWorker().catch((error) => {
    console.error(error);
    process.exit(1);
  });
} else {
  runParent().catch((error) => {
    console.error(error);
    process.exit(1);
  });
}
