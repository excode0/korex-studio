#!/usr/bin/env node
/**
 * EDITORIAL QUALITY GATE — dijalankan SEBELUM render (npm run editorial:gate).
 *
 * Validasi struktur (scripts/validate-content.mjs) menjamin video *bisa* dibuat.
 * Gate ini menilai apakah video *layak* dibuat: narasi tidak berpola,
 * caption tidak membebani, dan visual tersinkron dengan informasi yang disebut
 * (angka → data visual, nama → cue tokoh/tempat, lokasi → peta/footage).
 *
 * Skor per konten (makin besar makin buruk):
 *   FAIL  >= 30   (blokir render)
 *   WARN  >= 12
 * Pakai: node scripts/editorial-gate.mjs [slug ...]
 */
import { readdirSync, readFileSync, existsSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { createHash } from "node:crypto";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const CHANNELS = ["timenull", "korex", "excode"];
const wanted = process.argv.slice(2);

// Frasa sisipan otomatis lib/story.ts (expandLines) — tanda narasi berpola.
const FILLER = [
  "Tanggal dan nama di bab ini mengikuti kronologi",
  "Klaim yang masih diperdebatkan kami sebut sebagai klaim",
  "Perhatikan tanggalnya: urutan waktu adalah jantung misteri",
  "Bagian ini dirangkum dari putusan, dakwaan, dan pemberitaan",
  "Yang sudah berkekuatan hukum tetap kami bedakan",
  "Tapi cerita belum selesai.",
  "Dan di situlah masalahnya mulai terlihat.",
  "Satu detail kecil mengubah seluruh arah cerita.",
  "Belum ada yang tahu apa yang terjadi berikutnya.",
  "Bab berikutnya membuka bagian yang paling janggal.",
];
// Kata sambung/editorial yang bila berlebihan menandakan pola template.
const CONNECTORS = ["ternyata", "nah,", "tapi ada satu hal", "dan ternyata", "yang lebih menarik", "kalau dipikir-pikir", "di sinilah", "jadi,"];

// Segmentasi semantik — PORT IDENTIK src/lib/story.ts segmentSentence/captionChunks.
// JANGAN UBAH DI SATU TEMPAT SAJA: logika DP, set kata menggantung, dan biaya
// harus tetap sama dengan story.ts dan scripts/massgen/chunking.py.
const CHUNK_DANGLING_END = new Set([
  "di", "ke", "dari", "pada", "dalam", "untuk", "dengan", "tanpa", "oleh", "tentang",
  "selama", "sampai", "hingga", "sejak", "antara", "terhadap", "bagi", "atas", "di bawah",
  "yang", "dan", "atau", "tetapi", "namun", "karena", "sehingga", "agar", "supaya",
  "ketika", "saat", "sebelum", "sesudah", "setelah", "meskipun", "walaupun", "sedangkan", "lalu",
  "sangat", "lebih", "paling", "begitu", "cukup", "agak", "akan", "telah", "sudah", "sedang",
  "harus", "dapat", "bisa", "mulai", "pernah",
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
const chunkCoreWord = (w) => String(w).toLowerCase().replace(/^["“‘'(\[]+/u, "").replace(/["”’')\].,;:!?]+$/u, "");
const isChunkDanglingEnd = (w) => CHUNK_DANGLING_END.has(chunkCoreWord(w));
const isNumericCore = (core) => /^\d+([.,]\d+)*$/.test(core);

const segmentSentence = (sentence) => {
  const tokens = String(sentence).split(/\s+/).filter(Boolean);
  const n = tokens.length;
  if (n === 0) return [];
  if (n <= 4) return [tokens.join(" ")];
  const cores = tokens.map(chunkCoreWord);
  const isCap = tokens.map((t) => /^[A-ZÀ-Ý]/.test(t));
  const quoteBalance = [0];
  for (const t of tokens) {
    let b = quoteBalance[quoteBalance.length - 1];
    for (const ch of t) { if (ch === "“" || ch === "‘") b++; else if (ch === "”" || ch === "’") b = Math.max(0, b - 1); }
    quoteBalance.push(b);
  }
  const boundaryForbidden = (j) => {
    if (j <= 0 || j >= n) return false;
    if (quoteBalance[j] !== 0) return true;
    const prev = tokens[j - 1];
    if (/^[A-Za-z]{1,4}\.$/.test(prev) || CHUNK_ABBREV.has(cores[j - 1])) return true;
    if (/[“‘(\[]$/.test(prev)) return true;
    if (/^[.,;:!?…”)’\]]+$/.test(tokens[j])) return true;
    return false;
  };
  const runDP = (forbidDangling) => {
    const INF = Infinity;
    const dp = new Array(n + 1).fill(INF);
    const prevPos = new Array(n + 1).fill(-1);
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
          if (isCap[j - 1] && isCap[j] && !/[,;:]$/.test(prevTok)) cost += 6;
          if (isNumericCore(cores[j - 1]) && CHUNK_MONTHS.has(nextCore)) cost += 8;
          if (CHUNK_MONTHS.has(cores[j - 1]) && isNumericCore(nextCore)) cost += 8;
          if (isNumericCore(cores[j - 1]) && /^[a-zà-ÿ]/.test(tokens[j]) && !CHUNK_CLAUSE_STARTERS.has(nextCore) && !CHUNK_PREPOSITION_STARTERS.has(nextCore)) cost += 4;
          if (CHUNK_NUMWORDS.has(cores[j - 1]) && CHUNK_NUMWORDS.has(nextCore)) cost += 6;
        }
        if (cost < dp[j]) { dp[j] = cost; prevPos[j] = i; }
      }
    }
    return Number.isFinite(dp[n]) ? { cost: dp[n], prev: prevPos } : null;
  };
  const solved = runDP(true) ?? runDP(false);
  if (!solved) return [tokens.join(" ")];
  const out = [];
  for (let j = n; j > 0;) {
    const i = solved.prev[j];
    if (i < 0) return [tokens.join(" ")];
    out.unshift(tokens.slice(i, j).join(" "));
    j = i;
  }
  if (out.join(" ") !== tokens.join(" ")) return [tokens.join(" ")];
  return out;
};

const captionChunks = (lines) => {
  const out = [];
  for (const line of lines ?? []) {
    const segs = segmentSentence(String(line));
    if (segs.length && segs.join(" ") === String(line).split(/\s+/).filter(Boolean).join(" ")) out.push(...segs);
    else if (String(line).trim()) out.push(String(line).trim());
  }
  return out.length ? out : [...(lines ?? [])];
};

const norm = (s) => String(s ?? "").toLowerCase().replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
const firstWords = (s, n = 3) => norm(s).split(" ").filter(Boolean).slice(0, n).join(" ");

let failCount = 0, warnCount = 0, total = 0;
const worst = [];

for (const cat of CHANNELS) {
  const base = join(root, "src/content", cat);
  if (!existsSync(base)) continue;
  // Unlocked layout: tidak boleh ada layout identik antar-konten dalam channel.
  const layoutHashes = new Map();
  for (const d0 of readdirSync(base).sort()) {
    const lp = join(base, d0, "layout.tsx");
    if (existsSync(lp)) {
      const h = createHash("md5").update(readFileSync(lp)).digest("hex");
      layoutHashes.set(h, (layoutHashes.get(h) ?? 0) + 1);
    }
  }
  for (const id of readdirSync(base).sort()) {
    const dir = join(base, id);
    if (!statSync(dir).isDirectory() || id === "assets") continue;
    if (wanted.length && !wanted.includes(id)) continue;
    const manPath = join(dir, "lib", "manifest.json");
    if (!existsSync(manPath)) continue;
    total++;
    const c = JSON.parse(readFileSync(manPath, "utf8"));
    const issues = [];
    let score = 0;
    const add = (sev, pts, msg) => { score += pts; issues.push(`[${sev}] ${msg}`); };

    const chapters = (c.premiumChapters ?? c.milestones ?? []).map((m) => ({ headline: m.headline, lines: m.lines ?? [] }));
    const allLines = [c.hook, ...chapters.flatMap((m) => m.lines), ...(c.verdict?.lines ?? []), ...(c.aftermath?.lines ?? [])].filter(Boolean);
    const allText = allLines.join(" ");

    // 1) Narasi berpola: tanpa premiumChapters = filler otomatis menyusup.
    if (!c.premiumChapters?.length) add("FAIL", 30, "tanpa premiumChapters — expandLines() akan menyisipkan filler berpola");
    for (const f of FILLER) if (allText.includes(f)) add("FAIL", 30, `filler otomatis terdeteksi: “${f.slice(0, 42)}…”`);

    // 1b) Pembuka kalimat berulang (3 kata pertama).
    const openers = {};
    for (const l of allLines) { const k = firstWords(l); if (k) openers[k] = (openers[k] ?? 0) + 1; }
    const dupOpeners = Object.entries(openers).filter(([, n]) => n >= 3);
    const maxDup = dupOpeners.length ? Math.max(...dupOpeners.map(([, n]) => n)) : 0;
    if (maxDup >= 5) add("FAIL", 18, `pembuka 3-kata berulang ${maxDup}× (“${dupOpeners.sort((a, b) => b[1] - a[1])[0][0]}”)`);
    else if (maxDup >= 3) add("WARN", 8, `pembuka 3-kata berulang ${maxDup}× — variasikan kalimat`);

    // 1c) Kepadatan kata sambung editorial.
    const low = norm(allText);
    const connHits = CONNECTORS.reduce((a, w) => a + (low.split(w).length - 1), 0);
    const per100 = allLines.length ? (connHits / allLines.length) * 100 : 0;
    if (per100 > 45) add("WARN", 8, `kata sambung editorial padat (${connHits}× pada ${allLines.length} baris) — terasa template`);

    // 2) Beban caption: hook panjang, chunk panjang, kepadatan kata.
    if ((c.hook ?? "").length > 300) add("WARN", 8, `hook ${c.hook.length} karakter — caption prolog terlalu panjang`);
    let chunksTotal = 0, longChunks = 0;
    for (const ch of chapters) {
      const chs = captionChunks(ch.lines);
      chunksTotal += chs.length;
      // Standar segmentasi semantik (story.ts segmentSentence): ideal 6-12 kata, maks keras 16 kata.
      // Ambang lama >56 karakter diwarisi dari chunk paksa 5 kata dan kini tidak lagi dipakai.
      longChunks += chs.filter((x) => x.split(/\s+/).filter(Boolean).length > 12 || x.length > 130).length;
    }
    if (longChunks > 0) add("WARN", Math.min(12, longChunks * 2), `${longChunks} caption chunk >12 kata — pecah kalimatnya`);
    const words = allText.split(/\s+/).filter(Boolean).length;
    const secsOf = (lines) => Math.max(6, (lines ?? []).join(" ").split(/\s+/).filter(Boolean).length / 3.4 + 0.9);
    const estSec = secsOf([c.hook]) + chapters.reduce((a, ch) => a + secsOf(ch.lines), 0)
      + secsOf(c.verdict?.lines) + secsOf(c.aftermath?.lines);
    const wps = estSec ? words / estSec : 0;
    if (wps > 4.4) add("WARN", 8, `laju kata ~${wps.toFixed(1)}/dtk — caption sulit dibaca mengikuti VO`);

    // 3) Sinkronisasi visual: angka tanpa highlight, bab tanpa entitas, art monoton.
    const numChapters = chapters.filter((ch) => /\d/.test(ch.lines.join(" ")));
    const numNoHighlight = (c.premiumChapters ?? []).filter((m, i) => /\d/.test((m.lines ?? []).join(" ")) && !(m.highlight ?? []).length);
    if (numNoHighlight.length) add("WARN", Math.min(12, numNoHighlight.length * 4), `${numNoHighlight.length}/${numChapters.length} bab berangka tanpa highlight visual (angka disebut tapi tak ditampilkan sebagai data)`);
    const entityLabels = [...(c.cast ?? []), ...(c.places ?? []), ...(c.evidence ?? [])].map((e) => String(e.label ?? ""));
    const covered = chapters.filter((ch) => {
      const t = ` ${norm(`${ch.headline} ${ch.lines.join(" ")}`)} `;
      return entityLabels.some((label) => {
        const toks = norm(label).split(" ").filter((w) => w.length >= 3);
        if (!toks.length) return false;
        const acronym = (label.match(/^[A-Z][A-Z0-9-]{1,}/)?.[0] ?? "").toLowerCase();
        if (acronym.length >= 2 && new RegExp(`(^| )${acronym}( | |$)`).test(t)) return true;
        const hits = toks.filter((w) => t.includes(w)).length;
        return hits >= Math.min(2, toks.length);
      });
    });
    if (chapters.length && covered.length / chapters.length < 0.5)
      add("WARN", 10, `hanya ${covered.length}/${chapters.length} bab menyebut tokoh/tempat/bukti — visual berisiko tak sinkron`);
    const arts = (c.premiumChapters ?? c.milestones ?? []).map((m) => m.art);
    const artCount = {};
    for (const a of arts) artCount[a] = (artCount[a] ?? 0) + 1;
    const maxArt = Math.max(0, ...Object.values(artCount));
    if (arts.length >= 4 && maxArt >= 4) add("WARN", 6, `art bab dominan satu jenis (${maxArt}/${arts.length}) — visual monoton`);
    const scenesPath = join(dir, "component", "scenes.tsx");
    const BESPOKE = ["angeline-bali", "asabri", "kasus-duren-tiga-sambo"];
    if (!BESPOKE.includes(id) && existsSync(scenesPath) && !readFileSync(scenesPath, "utf8").includes("keyPoints"))
      add("WARN", 8, "tanpa keyPoints — layar akan menampilkan paragraf narasi penuh (terasa presentasi)");

    // 4) Footage: slot 5 target (prolog, bab-1, bab-2, vonis, sesudahnya).
    const slots = ["prolog", "bab-1", "bab-2", "vonis", "sesudahnya"];
    const filled = slots.filter((s) => { const p = join(dir, "assets", `${s}.mp4`); return existsSync(p) && statSync(p).size > 100000; }).length;
    if (filled < 5) add("WARN", (5 - filled) * 1, `footage ${filled}/5 slot terisi — sisanya placeholder (lihat footage-harvest.json)`);

    // 5) Engagement: hook harus punya pertaruhan (pertanyaan/angka/kontras),
    //    headline bab mengundang lanjut (pertanyaan/angka/kontras > 50%).
    const hook = c.hook ?? "";
    let hookWeak = 0;
    if (!hook.includes("?")) hookWeak += 2;
    if (!/\d/.test(hook)) hookWeak += 2;
    if (hook.length < 70) hookWeak += 2;
    if (hook.length > 300) hookWeak += 2;
    if (hookWeak >= 6) add("WARN", 6, `hook lemah (skor ${hookWeak}/8): tanpa pertanyaan/angka yang jelas — pertaruhan penonton tidak terasa 3 detik pertama`);
    else if (hookWeak >= 4) add("WARN", 3, `hook sedang (skor ${hookWeak}/8): pertimbangkan tambah pertanyaan atau angka pembuka`);
    const curious = chapters.filter((ch) => /[?]|[\d]|tapi|justru|padahal|ternyata|mengapa|kenapa|bagaimana/i.test(`${ch.headline} ${ch.lines.join(" ")}`)).length;
    if (chapters.length && curious / chapters.length < 0.5)
      add("WARN", 4, `hanya ${curious}/${chapters.length} bab ber-headline/isi penuh pertanyaan/angka/kontras — kurva penasaran lemah`);

    // 6) Kepatuhan README channel (kontrak Locked/Unlocked & aset):
    const hookFirst = String(c.hook ?? "").trim().split(/(?<=[.!?])\s+/)[0] ?? "";
    const hookFirstWords = hookFirst.split(/\s+/).filter(Boolean).length;
    if (hookFirstWords > 15) add("FAIL", 14, `kalimat pertama hook ${hookFirstWords} kata (>15) — cold-open wajib 1–3 detik`);
    const hookLow = String(c.hook ?? "").toLowerCase().trimStart();
    for (const b of ["pernah kepikiran", "tahukah kamu", "di video kali ini", "pada video kali ini"]) {
      if (hookLow.startsWith(b)) add("FAIL", 18, `pembuka terlarang channel: “${b}…”`);
    }
    const WPM = cat === "timenull" ? 140 : 145;
    const totalSec = words / (WPM / 60);
    const durLimit = 180; // README channel: durasi maksimal 3 menit
    if (totalSec > durLimit) add("WARN", 6, `estimasi ±${Math.round(totalSec)} dtk pada tempo channel ${WPM} wpm (target ≤${durLimit} dtk) — pertimbangkan pangkas beat`);
    const readmeTxt = existsSync(join(dir, "assets", "README.txt")) ? readFileSync(join(dir, "assets", "README.txt"), "utf8") : "";
    if (!readmeTxt.includes("DAFTAR FOOTAGE") || !readmeTxt.includes("Slot/Posisi"))
      add("WARN", 8, "assets/README.txt belum format wajib channel (DAFTAR FOOTAGE + Slot/Posisi)");
    const storyTxt = existsSync(join(dir, "lib", "story.md")) ? readFileSync(join(dir, "lib", "story.md"), "utf8") : "";
    if (!storyTxt.includes("Panduan Rekam VO"))
      add("WARN", 8, "lib/story.md belum punya Panduan Rekam VO (durasi per beat + tanda jeda + pelafalan)");
    const layoutPath = join(dir, "layout.tsx");
    if (existsSync(layoutPath)) {
      const lh = createHash("md5").update(readFileSync(layoutPath)).digest("hex");
      if ((layoutHashes.get(lh) ?? 0) > 1) add("FAIL", 14, "layout.tsx identik dengan konten lain — wajib variasi per konten (Unlocked)");
    }

    const level = score >= 30 ? "FAIL" : score >= 12 ? "WARN" : "OK";
    if (level === "FAIL") failCount++; else if (level === "WARN") warnCount++;
    worst.push({ slug: id, cat, score, level, issues, hookWeak, hook: hook.slice(0, 110) });
  }
}

worst.sort((a, b) => b.score - a.score);
console.log(`EDITORIAL GATE — ${total} konten · FAIL ${failCount} · WARN ${warnCount} · OK ${total - failCount - warnCount}`);
for (const w of worst.slice(0, 15)) {
  console.log(`\n${w.level} ${w.cat}/${w.slug} (skor ${w.score})`);
  for (const i of w.issues) console.log("  ", i);
}
const weakHooks = worst.filter((w) => w.hookWeak >= 4).sort((a, b) => b.hookWeak - a.hookWeak).slice(0, 15);
if (weakHooks.length) {
  console.log(`\nHOOK TERLEMAH (${weakHooks.length} ditampilkan) — tulis ulang sebelum rekam VO:`);
  for (const w of weakHooks) console.log(`  ${w.cat}/${w.slug} (${w.hookWeak}/8): “${w.hook}…”`);
}
if (failCount) { console.error(`\nGATE GAGAL — ${failCount} konten harus diperbaiki sebelum render.`); process.exit(1); }
console.log("\nGATE LULUS dari blokir (WARN = backlog editorial, perbaiki sebelum publikasi quality).");
