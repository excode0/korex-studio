#!/usr/bin/env node
/**
 * Generate preview statis murni (HTML/CSS/JS) di preview/:
 *  - preview/index.html                  galeri semua konten (cari/filter)
 *  - preview/<channel>/<slug>/index.html halaman per konten
 * Tanpa server, tanpa build, tanpa dependensi — cukup klik dua kali.
 * Konten yang belum ter-render hanya menampilkan poster + info (ringan);
 * yang sudah ter-render menampilkan <video> dari out/<channel>/<slug>.mp4.
 * Pakai: node scripts/build-static-preview.mjs
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const CHANNELS = ["timenull", "korex", "excode"];
const OUT_FOLDER = { timenull: "time-null", korex: "korex", excode: "excode" };
const EXEMPT_LONG = new Set(["kasus-duren-tiga-sambo"]);

function esc(s) {
  return String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function readJson(p, fb = null) {
  try { return JSON.parse(readFileSync(p, "utf8")); } catch { return fb; }
}
function countFiles(dir, exts) {
  if (!existsSync(dir)) return 0;
  return readdirSync(dir).filter((f) => exts.some((e) => f.toLowerCase().endsWith(e))).length;
}

const CSS = `
*{box-sizing:border-box}body{margin:0;background:#0b0e13;color:#f2efe9;font-family:system-ui,Segoe UI,Roboto,sans-serif}
a{color:inherit}.wrap{max-width:1180px;margin:0 auto;padding:24px 18px 64px}
h1{font-size:30px;margin:6px 0 4px}.sub{opacity:.72;margin:0 0 18px}
.chips{display:flex;gap:8px;flex-wrap:wrap;margin:14px 0}
.chip{padding:6px 14px;border-radius:999px;border:1px solid rgba(255,255,255,.22);background:transparent;color:#f2efe9;cursor:pointer;font-size:13px}
.chip.on{background:#f2efe9;color:#0b0e13}
input.search{width:100%;max-width:420px;padding:10px 14px;border-radius:10px;border:1px solid rgba(255,255,255,.25);background:#12161d;color:#f2efe9;font-size:14px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:16px;margin-top:18px}
.card{background:#12161d;border:1px solid rgba(255,255,255,.1);border-radius:14px;overflow:hidden;text-decoration:none;display:block}
.card img{width:100%;aspect-ratio:9/13;object-fit:cover;display:block;background:#1a2029}
.card .ph{aspect-ratio:9/13;display:grid;place-items:center;background:linear-gradient(160deg,#1b2330,#0d1117);color:#8fa3bd;font-size:12px;letter-spacing:.14em;text-align:center;padding:12px}
.card .bd{padding:10px 12px 12px}.card h3{margin:0 0 4px;font-size:14px;line-height:1.35}
.badge{display:inline-block;padding:1px 8px;border-radius:999px;font-size:11px;margin-right:5px}
.ok{background:rgba(80,200,120,.18);color:#7fe0a0}.wait{background:rgba(255,255,255,.12);color:#c8d2df}.bad{background:rgba(232,72,72,.2);color:#ff9d9d}
.meta{font-size:12px;opacity:.7}
video{width:100%;max-width:420px;border-radius:14px;background:#000;display:block}
.poster{width:100%;max-width:420px;border-radius:14px;display:block;background:#1a2029}
ol.chap li{margin:6px 0} .back{display:inline-block;margin-bottom:14px;opacity:.85}
table{width:100%;border-collapse:collapse;font-size:13px}td,th{padding:6px 8px;border-bottom:1px solid rgba(255,255,255,.08);text-align:left}
`.trim();

function collect() {
  const rows = [];
  for (const ch of CHANNELS) {
    const base = join(root, "src", "content", ch);
    for (const slug of readdirSync(base).sort()) {
      const dir = join(base, slug);
      const manifest = readJson(join(dir, "lib", "manifest.json"));
      if (!manifest) continue;
      const doc = readJson(join(dir, "lib", "chapters.json"), {});
      const narasi = readJson(join(dir, "lib", "manifest-narasi.json"), {});
      const seconds = narasi.totalFrames ? Math.round(narasi.totalFrames / 30) : null;
      const expectedVo = 1 + (doc.chapters?.length ?? 0) + 2;
      const voCount = countFiles(join(root, "public", "vo", slug), [".mp3"]);
      const photoFiles = countFiles(join(dir, "assets", "photos"), [".jpg", ".jpeg", ".png", ".webp"]);
      const items = [...(manifest.cast ?? []), ...(manifest.places ?? []), ...(manifest.evidence ?? [])];
      const photoItems = items.filter((a) => a.imageUrl).length;
      const poster = existsSync(join(root, "public", "posters", `${slug}.jpg`));
      const folder = OUT_FOLDER[ch];
      const mp4New = existsSync(join(root, "out", folder, `${slug}.mp4`));
      const mp4Legacy = existsSync(join(root, "out", "youtube", `${slug}.mp4`));
      const issues = [];
      if (voCount < expectedVo) issues.push(`VO ${voCount}/${expectedVo}`);
      if (photoFiles === 0) issues.push("foto kosong");
      if (seconds && seconds > 180 && !EXEMPT_LONG.has(slug)) issues.push(`durasi ${seconds}s`);
      rows.push({
        slug, channel: ch, folder, title: manifest.title ?? slug, subtitle: manifest.subtitle ?? "",
        seconds, voCount, expectedVo, photoItems, itemTotal: items.length, photoFiles,
        poster, rendered: mp4New || mp4Legacy, mp4Rel: mp4New ? `out/${folder}/${slug}.mp4` : mp4Legacy ? `out/youtube/${slug}.mp4` : null,
        chapters: [
          { id: "prolog", label: "PROLOG", headline: (manifest.hook ?? "").split(". ")[0] },
          ...(doc.chapters ?? []).map((c) => ({ id: c.id, label: c.chapter ?? c.id, headline: c.headline ?? "" })),
          { id: "vonis", label: "VONIS / JAWABAN", headline: doc.verdict?.headline ?? "" },
          { id: "sesudahnya", label: "SESUDAHNYA", headline: doc.aftermath?.headline ?? "" },
          { id: "sumber", label: "SUMBER & RISET", headline: `${(manifest.sources ?? []).length} sumber` },
        ],
        issues,
      });
    }
  }
  return rows;
}

function detailHtml(r) {
  const posterSrc = `../../../public/posters/${r.slug}.jpg`;
  const videoSrc = r.mp4Rel ? `../../../${r.mp4Rel}` : null;
  const badges = [
    r.rendered ? `<span class="badge ok">SUDAH RENDER</span>` : `<span class="badge wait">BELUM RENDER</span>`,
    r.seconds ? `<span class="badge">${r.seconds} detik</span>` : "",
    r.issues.length ? r.issues.map((i) => `<span class="badge bad">${esc(i)}</span>`).join("") : `<span class="badge ok">SIAP</span>`,
  ].join(" ");
  return `<!doctype html>
<html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(r.title)} — KOREX Preview</title><style>${CSS}</style></head>
<body><div class="wrap">
<a class="back" href="../../index.html">← Semua konten</a>
<h1>${esc(r.title)}</h1>
<p class="sub">${esc(r.subtitle)}<br><span class="meta">${r.channel} · ${esc(r.slug)}</span></p>
<p>${badges}</p>
<p class="meta">VO ${r.voCount}/${r.expectedVo} · Foto item ${r.photoItems}/${r.itemTotal} · Berkas foto ${r.photoFiles} · Poster ${r.poster ? "ada" : "belum"}</p>
${videoSrc
    ? `<video controls preload="metadata" playsinline src="${videoSrc}"${r.poster ? ` poster="${posterSrc}"` : ""}></video>`
    : r.poster
      ? `<img class="poster" src="${posterSrc}" alt="Poster ${esc(r.title)}">`
      : `<div class="poster" style="aspect-ratio:9/16;display:grid;place-items:center;color:#8fa3bd;letter-spacing:.14em;font-size:12px;text-align:center;padding:20px">POSTER BELUM TERSEDIA</div>`}
<h2 style="font-size:18px;margin-top:26px">Bab</h2>
<ol class="chap">${r.chapters.map((c) => `<li><b>${esc(c.label)}</b> — ${esc(c.headline)}</li>`).join("")}</ol>
<p class="meta">Belum render = wajar (render utama via GitHub Actions). File ini statis: tanpa server, tanpa JS berat.</p>
</div></body></html>
`;
}

function galleryHtml(rows) {
  const cards = rows.map((r) => {
    const href = `${r.channel}/${r.slug}/`;
    const thumb = r.poster
      ? `<img loading="lazy" src="../public/posters/${r.slug}.jpg" alt="">`
      : `<div class="ph">BELUM ADA POSTER</div>`;
    const badge = r.rendered ? `<span class="badge ok">RENDER</span>` : `<span class="badge wait">BELUM</span>`;
    const issue = r.issues.length ? `<span class="badge bad">${esc(r.issues[0])}${r.issues.length > 1 ? ` +${r.issues.length - 1}` : ""}</span>` : `<span class="badge ok">SIAP</span>`;
    return `<a class="card" href="${href}" data-ch="${r.channel}" data-rendered="${r.rendered ? 1 : 0}" data-search="${esc((r.slug + " " + r.title).toLowerCase())}">${thumb}<div class="bd"><h3>${esc(r.title)}</h3><div class="meta">${r.channel} · ${r.seconds ?? "?"}s · VO ${r.voCount}/${r.expectedVo}</div><div style="margin-top:6px">${badge}${issue}</div></div></a>`;
  }).join("\n");
  return `<!doctype html>
<html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>KOREX Studio — Preview Statis</title><style>${CSS}</style></head>
<body><div class="wrap">
<h1>Preview statis KOREX</h1>
<p class="sub">Klik kartu untuk membuka preview per konten. Halaman ini murni HTML — tanpa server, tanpa Node. Poster digenerate workflow GitHub <i>Posters Preview</i>; video hanya tampil bila sudah ter-render di folder <code>out/</code>.</p>
<input class="search" id="q" type="search" placeholder="Cari slug atau judul…" aria-label="Cari konten">
<div class="chips" id="chips">
<button type="button" class="chip on" data-f="all">Semua</button>
<button type="button" class="chip" data-f="timenull">TimeNull</button>
<button type="button" class="chip" data-f="korex">Korex</button>
<button type="button" class="chip" data-f="excode">EXCODE</button>
<button type="button" class="chip" data-f="rendered">Sudah render</button>
<button type="button" class="chip" data-f="siap">Siap</button>
</div>
<div class="grid" id="grid">${cards}</div>
<script>
let f="all";
function apply(){const q=document.getElementById("q").value.toLowerCase();document.querySelectorAll(".card").forEach(function(c){
let ok=true;
if(f==="rendered")ok=c.dataset.rendered==="1";
else if(f==="siap")ok=!c.querySelector(".bad");
else if(f!=="all")ok=c.dataset.ch===f;
if(q&&!c.dataset.search.includes(q))ok=false;
c.style.display=ok?"":"none";});}
document.getElementById("q").addEventListener("input",apply);
document.getElementById("chips").addEventListener("click",function(e){const b=e.target.closest(".chip");if(!b)return;f=b.dataset.f;document.querySelectorAll(".chip").forEach(function(x){x.classList.toggle("on",x===b)});apply();});
</script>
</div></body></html>
`;
}

function main() {
  const rows = collect();
  const outBase = join(root, "preview");
  mkdirSync(outBase, { recursive: true });
  for (const r of rows) {
    const dir = join(outBase, r.channel, r.slug);
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, "index.html"), detailHtml(r), "utf8");
  }
  writeFileSync(join(outBase, "index.html"), galleryHtml(rows), "utf8");
  const rendered = rows.filter((r) => r.rendered).length;
  const ready = rows.filter((r) => r.issues.length === 0).length;
  console.log(`preview statis: ${rows.length} konten (${rendered} sudah render, ${ready} siap) -> preview/index.html`);
}

main();
