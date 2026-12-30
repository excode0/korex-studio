#!/usr/bin/env node
/**
 * Lengkapi folder konten generik ke set berkas standar sambo:
 *   story.md, media.manifest.json, visual-direction.json, spec-visual.ts
 * (yang sudah ada TIDAK ditimpa). Semua isi diturunkan dari data terkurasi yang
 * sudah ada di manifest/chapters/manifest-visual/timing — tidak ada fakta,
 * sumber, atau aset baru yang dikarang di sini.
 *
 * Juga menulis src/content/premium-specs.ts (indeks SPECS semua slug generik)
 * yang diimpor registry sebagai pelengkap BESPOKE_SPECS.
 *
 * Pakai: node scripts/complete-content-folders.mjs [slug ...]
 */
import { readdirSync, readFileSync, writeFileSync, existsSync, statSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const base = join(root, "src/content/kriminal");
const BESPOKE = new Set(["kasus-duren-tiga-sambo", "angeline-bali", "asabri"]);
const slugs = process.argv.slice(2).length ? process.argv.slice(2)
  : readdirSync(base).filter((d) => statSync(join(base, d)).isDirectory()).sort();

const load = (p, fb = null) => { try { return JSON.parse(readFileSync(p, "utf8")); } catch { return fb; } };
const mmss = (s) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60) || "foto";
const esc = (s) => JSON.stringify(String(s ?? ""));
const pickFirst = (m) => {
  const withImg = [...m.places, ...m.cast, ...m.evidence].find((a) => a.imageUrl);
  return withImg ? withImg.label : (m.places[0]?.label ?? m.cast[0]?.label ?? "aset konteks");
};

const VALID_MEDIUM = new Set(["custom-illustration-bespoke", "motion-graphic", "real-photography-moments", "typography"]);
const VALID_COMP = new Set(["fullbleed-doc", "split-evidence", "typography", "cinematic-wide", "technical-visualization", "mixed-media", "close-up", "archival-sequence", "screen-demo"]);
const VALID_CAM = new Set(["static", "slow-push", "pan"]);
const VALID_TRANS = new Set(["hard-cut", "dip-to-black", "fade-from-black", "fade-to-black", "flash-cut", "push-through", "wipe"]);
const mapSpec = (d = {}) => ({
  objective: d.objective ?? "",
  subject: d.subject ?? "",
  action: d.action ?? "",
  emotion: d.emotion ?? "",
  medium: VALID_MEDIUM.has(d.medium) ? d.medium : (String(d.medium ?? "").includes("photo") ? "real-photography-moments" : "motion-graphic"),
  composition: VALID_COMP.has(d.composition) ? d.composition : "cinematic-wide",
  camera: VALID_CAM.has(d.camera) ? d.camera : "static",
  motionEvents: Array.isArray(d.motionEvents) ? d.motionEvents.map(String) : [],
  transitionIn: VALID_TRANS.has(d.transitionIn) ? d.transitionIn : "dip-to-black",
  transitionOut: VALID_TRANS.has(d.transitionOut) ? d.transitionOut : "dip-to-black",
});

const audioData = load(join(root, "src/lib/audio-data.json"), { backsound: {} });
const GENERIC_SFX = (chapterId) => {
  if (chapterId === "prolog") return ["soft impact"];
  if (chapterId === "vonis") return ["gavel x2", "stamp hit"];
  if (chapterId === "sesudahnya" || chapterId === "sumber") return [];
  const n = Number(chapterId.replace("bab-", ""));
  return Number.isFinite(n) && n % 2 === 0 ? ["paper slide"] : ["tick"];
};
const moodOf = (file = "") =>
  file.includes("Dark-Scape") ? "investigative-dark" :
  file.includes("Sad-Cinematic") ? "solemn-sad" :
  file.includes("Beautiful-Mysterious") ? "mysterious" :
  file.includes("Washed-Mystery") ? "uneasy-piano" :
  file.includes("Pads") ? "procedural-pad" : "documentary";

const specIndex = [];
for (const slug of slugs) {
  if (BESPOKE.has(slug)) continue;
  const dir = join(base, slug);
  const m = load(join(dir, "manifest.json"));
  const ch = load(join(dir, "chapters.json"));
  const vis = load(join(dir, "manifest-visual.json"), {});
  const timing = load(join(root, "public/vo", slug, "timing.json"), null);
  const footage = load(join(dir, "footage.manifest.json"), null);
  if (!m || !ch) { console.log(`SKIP ${slug}: manifest/chapters tidak lengkap`); continue; }

  const chrono = ch.chapters;
  const directors = Object.fromEntries((vis.chapters ?? []).map((c) => [c.id, c.director ?? {}]));
  const variantOf = (i) => i % 3 === 0 ? "PhotoPanelScene (foto+panel)" : i % 3 === 1 ? "DocumentScene (dokumen)" : "TimelineScene (tanggal besar + timeline)";
  const implOf = (id) => id === "prolog" ? "src/remotion/premium/scenes.tsx · HookScene (premium)"
    : id === "vonis" ? "src/remotion/premium/scenes.tsx · PremiumVerdictScene"
    : id === "sesudahnya" ? "src/remotion/premium/scenes.tsx · PremiumAftermathScene"
    : `src/remotion/premium/scenes.tsx · ${variantOf(Number(id.replace("bab-", "")) - 1)}`;
  const backsound = audioData.backsound?.[slug] ?? null;
  const mood = moodOf(backsound?.file);

  // ---- rentang waktu dari timing VO ----
  const ranges = {};
  if (timing?.chapters) {
    let acc = 0;
    for (const u of timing.chapters) { ranges[u.id] = [acc, acc + u.chapterDurationMs / 1000]; acc += u.chapterDurationMs / 1000; }
  }
  const rangeLabel = (id) => ranges[id] ? `${mmss(ranges[id][0])}–${mmss(ranges[id][1])}` : "estimasi (VO belum dihitung)";

  const allAssets = [
    ...m.cast.map((a) => ({ ...a, kind: "tokoh" })),
    ...m.places.map((a) => ({ ...a, kind: "tempat" })),
    ...m.evidence.map((a) => ({ ...a, kind: "bukti", role: "BUKTI / DOKUMEN" })),
  ];
  const noPhoto = allAssets.filter((a) => !a.imageUrl);

  // ---- story.md ----
  if (!existsSync(join(dir, "story.md"))) {
    const sceneSection = (num, id, title, dateLabel, lines, extra = "") => `### ${num}. ${title} — ${rangeLabel(id)}

**Narasi VO**

${(lines ?? []).join(" ")}

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: \`public/footage/${slug}/${id}.mp4\` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu \`npm run footage:check\`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- ${extra || "Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia."}
- Objective direktur: ${directors[id]?.objective ?? "—"}
- Aksi: ${directors[id]?.action ?? "—"}

REMOTION:
- Implementasi: \`${implOf(id)}\` (komposisi ${directors[id]?.composition ?? "cinematic-wide"}, kamera ${directors[id]?.camera ?? "static"}).
- Audio: VO utama; backsound mood \`${mood}\`; SFX bab ini: ${(GENERIC_SFX(id)).join(", ") || "— (tanpa SFX)"}.
`;
    const story = `# ${m.title.toUpperCase()}
**Vertikal 9:16 | ${timing ? `Durasi VO aktual ±${Math.round(timing.totalSeconds)} detik (voice senja)` : "Durasi mengikuti VO"} | Status: ${m.status}**

## Ringkasan editorial

${m.summary}

${m.statusNote}

Peringatan konten: ${m.contentWarning}

Pertanyaan sentral yang dijawab narasi: ${ch.chapters[0]?.headline ?? "—"} (dibuka secara bertahap per bab; klaim yang belum terbukti selalu ditulis sebagai klaim).

## Konsep visual

Standar dossier korex: footage asli peristiwa sebagai plate utama bila berkasnya sudah ditaruh
pemilik proyek di \`public/footage/${slug}/\`; sebelum itu, foto arsip nyata berlisensi dari aset
manifest (plate berpadding frame + sudut emas, kredit di layar) atau ilustrasi penjelas berlabel.
Ilustrasi SVG/HTML hanya menjelaskan hubungan, lokasi, tanggal, dan bukti — tidak pernah
merekonstruksi kejadian yang tidak terekam, dan tidak ada wajah/tindakan yang dikarang.

## Tokoh, tempat, dan bukti (dari manifest)

${allAssets.map((a) => `- **${a.label}** (${a.kind}${a.role && a.kind === "tokoh" ? ` · ${a.role}` : ""}) — ${a.caption}${a.imageUrl ? " · foto: ada" : " · foto: belum tersedia (placeholder berlabel)"}`).join("\n")}

## Naskah dan arahan visual

${sceneSection("01", "prolog", "PROLOG — HOOK", m.yearLabel, [m.hook], `Hook dibuka dengan foto arsip konteks (${pickFirst(m)}) lalu kalimat terakhir sebagai tipografi emas besar dan strip tanggal perjalanan cerita.`)}
${chrono.map((c, i) => sceneSection(String(i + 2).padStart(2, "0"), c.id, `${c.chapter} — ${c.dateLabel}`, c.dateLabel, c.lines)).join("\n")}
${sceneSection(String(chrono.length + 2).padStart(2, "0"), "vonis", `PUTUSAN — ${ch.verdict.dateLabel ?? ""}`, ch.verdict.dateLabel, ch.verdict.lines, "Kartu amar sebagai visualisasi ringkasan berlabel, stempel PUTUSAN, dan strip alur peristiwa → putusan → sesudahnya.")}
${sceneSection(String(chrono.length + 3).padStart(2, "0"), "sesudahnya", `SESUDAHNYA — ${ch.aftermath.dateLabel ?? ""}`, ch.aftermath.dateLabel, ch.aftermath.lines, "Plate foto/footage di atas, judul, lalu baris-baris sesudahnya sebagai panel bernomor.")}
### ${String(chrono.length + 4).padStart(2, "0")}. SUMBER & RISET (bab terakhir, wajib)

**Narasi VO**

${m.sources.slice(0, 3).map((s) => `${s.publisher} — ${s.label}.`).join(" ")}

**Arahan visual**

Daftar sumber bacaan sebagai penutup — tidak bisa dilewati. Pembaca diarahkan membaca sebelum membagikan.

## Sumber dan riset

${m.sources.map((s) => `- **${s.publisher}** — ${s.label} (${s.kind})${s.note ? ` · ${s.note}` : ""}\n  ${s.url}`).join("\n")}

## Catatan produksi

- Folder ini dibangun/dilengkapi 22 Des 2026 dari data manifest+chapters yang sudah terkurasi;
  tidak ada klaim atau sumber baru yang dikarang dalam proses pelengkapan ini.
- ${noPhoto.length} aset belum punya foto berlisensi — tampil sebagai placeholder berlabel ILUSTRASI
  sampai foto arsip berlisensi ditambahkan (jalankan \`python scripts/download-wiki-photos.py ${slug}\` bila Wikimedia tidak membatasi).
- Footage asli: 404-slot system — lihat \`footage.manifest.json\` dan \`public/footage/${slug}/README.txt\`.
- Status hukum dapat berubah — verifikasi ke putusan resmi sebelum publikasi.
`;
    writeFileSync(join(dir, "story.md"), story, "utf8");
    console.log(`story.md dibuat: ${slug}`);
  }

  // ---- media.manifest.json ----
  if (!existsSync(join(dir, "media.manifest.json"))) {
    const localPhotos = [];
    for (const a of allAssets) {
      if (!a.imageUrl) continue;
      for (const ext of ["jpg", "png", "webp"]) {
        const rel = `assets/photos/${slug}/${slugify(a.label)}.${ext}`;
        if (existsSync(join(root, "public", rel))) {
          localPhotos.push({
            id: slugify(a.label), file: `public/${rel}`, staticPath: rel,
            credit: a.credit ?? "Wikimedia Commons", license: a.license ?? "lihat halaman berkas",
            sourceUrl: a.sourceUrl, usageNote: `${a.caption} (plate berlabel di adegan premium)`,
          });
          break;
        }
      }
    }
    const sceneIds = ["prolog", ...chrono.map((c) => c.id), "vonis", "sesudahnya", "sumber"];
    const media = {
      slug,
      version: "media-1.0-premium",
      note: "Status aset aktual untuk renderer premium generik. Footage asli adalah placeholder yang diisi pemilik proyek (lihat footage.manifest.json); foto arsip berlisensi adalah bahan utama saat ini. Tidak ada footage/rekaman peristiwa yang dikarang.",
      globalConstraints: [
        "Jangan merekonstruksi peristiwa; tidak ada aktor yang memerankan orang nyata.",
        "Jangan membuat footage CCTV, dokumen, atau headline palsu.",
        "Footage/foto generik wajib berlabel konteks yang benar (ARSIP KONTEKS / ILUSTRASI).",
        "Foto nyata wajib berlisensi, ber-kredit, dan berkonteks tampil di layar.",
        "Martabat korban: tanpa visual grafis; foto korban memakai potret kehidupan, bukan TKP.",
        "Semua klaim memakai label atribusi konsisten (dakwaan/kesaksian/putusan).",
      ],
      localPhotos,
      scenes: sceneIds.map((id) => ({
        sceneId: id,
        storyScene: id === "prolog" ? "PROLOG — HOOK" : id === "vonis" ? "PUTUSAN" : id === "sesudahnya" ? "SESUDAHNYA" : id === "sumber" ? "SUMBER & RISET" : (chrono.find((c) => c.id === id)?.chapter ?? id),
        classification: id === "sumber" ? "TYPOGRAPHY" : "REAL_PHOTO/FOOTAGE_ASLI (placeholder) + ILUSTRASI PENJELAS + TYPOGRAPHY",
        status: id === "sumber" ? "implemented-existing" : "implemented-premium",
        currentPath: implOf(id),
        localAssets: localPhotos.map((l) => l.file.split("/").pop()),
        svgComponents: ["Board decoration", "DateStripRow", "PaperCard dot texture"],
        replacementAssetSpec: id === "sumber" ? "Tidak ada." : `Footage asli slot ${id}: public/footage/${slug}/${id}.mp4 (diunduh pemilik proyek; jalankan npm run footage:check setelah berkas ditaruh).`,
        registerRefs: m.sources.map((s) => s.note).filter(Boolean),
      })),
      knownMissingRealAssets: [
        ...(footage?.slots?.length ? [{ asset: `Footage asli untuk ${footage.slots.length} slot bab`, sceneId: "semua bab", action: "Pemilik proyek mengunduh footage asli per slot ke public/footage/" + slug + "/ lalu menjalankan npm run footage:check." }] : []),
        ...(noPhoto.length ? [{ asset: `${noPhoto.length} aset belum punya foto berlisensi: ${noPhoto.map((a) => a.label).join("; ").slice(0, 300)}`, sceneId: "semua bab terkait", action: "Tambahkan foto arsip berlisensi (Wikimedia Commons) atau jalankan scripts/download-wiki-photos.py; sampai itu tiba, tampil sebagai placeholder ILUSTRASI berlabel." }] : []),
      ],
      audio: {
        voice: "senja (Speechify simba-3.5, id-ID) via scripts/generate-vo.ts",
        voDir: `public/vo/${slug}/`,
        timingSource: "durasi audio asli + jeda eksplisit (scripts/sync-vo-timing.mjs); kosong bila VO belum digenerate",
        backsound: backsound ? { file: `public/${backsound.file}`, volume: backsound.volume, loop: true } : null,
        sfx: "public/assets/sfx/ via src/lib/audio.ts (sfxCuesFor generik per jenis bab)",
        integration: "src/remotion/scenes.tsx KorexVertical: <Audio> VO per Sequence + backsound loop fade; bab sumber tanpa VO",
      },
      footageAsliSearch: {
        date: "2026-12-22",
        status: "placeholder disiapkan untuk semua slot; pencarian footage asli per kasus belum dilakukan satu per satu dalam sesi pelengkapan ini. Sampel yang sudah dicari: bom-bali-2002 & kopi-sianida (Commons hanya foto memorial, tanpa video peristiwa berlisensi); kasus-duren-tiga-sambo (kategori Commons hanya foto).",
        action: "Pemilik proyek mengunduh footage asli sendiri ke expectedFile per slot.",
      },
    };
    writeFileSync(join(dir, "media.manifest.json"), JSON.stringify(media, null, 1) + "\n", "utf8");
    console.log(`media.manifest.json dibuat: ${slug}`);
  }

  // ---- visual-direction.json ----
  if (!existsSync(join(dir, "visual-direction.json"))) {
    const sceneOf = (id, act, primary, classification, purposeSrc) => ({
      id, act, primaryAsset: primary,
      supportingAssets: [],
      assetClassification: classification,
      purpose: purposeSrc?.objective ?? "",
      composition: purposeSrc?.composition ?? "cinematic-wide",
      camera: purposeSrc?.camera ?? "static",
      motion: (purposeSrc?.motionEvents ?? []).join(", "),
      transition: { in: purposeSrc?.transitionIn ?? "dip-to-black", out: purposeSrc?.transitionOut ?? "dip-to-black" },
      typography: "Headline serif + caption karaoke tengah (standar dossier sambo)",
      sound: { musicMood: mood, ambience: "ambience halus sesuai konteks bab (lihat story.md)", sfx: GENERIC_SFX(id) },
      sourceRefs: m.sources.map((s) => s.note).filter(Boolean),
      currentImplementation: implOf(id),
    });
    const vd = {
      slug,
      version: "direction-1.0-premium",
      note: "Storyboard per scene (PROMP Part 6.3) untuk renderer premium generik. Implementasi aktif di src/remotion/premium/scenes.tsx. Pipeline audio AKTIF (lihat field audio di media.manifest.json).",
      visualSystem: {
        name: "premium-dossier",
        palette: "ink #0A0D12, panel #121821, paper #E8E1D2, ivory #F4F0E8, slate #8993A3, gold #D9B44A, crimson #D83B4B (identik dossier sambo)",
        fonts: ["DM Serif Display", "Manrope", "Inter", "IBM Plex Mono"],
        principles: [
          "Footage asli (bila berkasnya ada) adalah plate utama; foto arsip berlisensi berikutnya; ilustrasi hanya penjelas.",
          "Semua foto berlabel konteks + kredit + lisensi di layar (PhotoPlate berpadding + sudut emas).",
          "Tidak ada rekonstruksi peristiwa, wajah, atau dokumen palsu; kartu dokumen selalu berlabel visualisasi.",
          "Kronologi bergilir tiga varian komposisi (foto+panel / dokumen / timeline) agar tidak monoton.",
          "Tidak memakai gradient; kedalaman memakai scrim solid, bayangan, garis tipis, dan grid halus.",
        ],
        transition: "prolog: fade-from-black; bab kronologi: dip-to-black; sesudahnya/sumber: fade-to-black lewat renderer.",
        audio: "VO Speechify (senja) + backsound per genre + SFX per bab terintegrasi di src/remotion/scenes.tsx via src/lib/audio.ts; timing dari audio asli.",
      },
      scenes: [
        sceneOf("prolog", "PROLOG", `Footage asli slot prolog (public/footage/${slug}/prolog.mp4) atau foto arsip konteks`, "REAL_PHOTO/FOOTAGE_ASLI + TYPOGRAPHY", directors.prolog),
        ...chrono.map((c) => sceneOf(c.id, c.chapter, `Footage asli slot ${c.id} atau foto arsip relevan bab ini`, "REAL_PHOTO/FOOTAGE_ASLI + ILUSTRASI PENJELAS", directors[c.id])),
        sceneOf("vonis", "PUTUSAN", "Kartu amar visualisasi + stempel PUTUSAN", "ARCHIVAL_DOCUMENT (visualisasi)", directors.vonis),
        sceneOf("sesudahnya", "SESUDAHNYA", `Footage asli slot sesudahnya atau foto arsip konteks`, "REAL_PHOTO/FOOTAGE_ASLI + TYPOGRAPHY", directors.sesudahnya),
        sceneOf("sumber", "SUMBER & RISET", "Daftar sumber bacaan", "TYPOGRAPHY", directors.sumber),
      ],
    };
    writeFileSync(join(dir, "visual-direction.json"), JSON.stringify(vd, null, 1) + "\n", "utf8");
    console.log(`visual-direction.json dibuat: ${slug}`);
  }

  // ---- spec-visual.ts ----
  if (!existsSync(join(dir, "spec-visual.ts"))) {
    const entries = Object.entries(directors)
      .filter(([id]) => id !== "sumber")
      .map(([id, d]) => {
        const s = mapSpec(d);
        return `  ${JSON.stringify(id)}: base({\n    objective: ${esc(s.objective)},\n    subject: ${esc(s.subject)},\n    action: ${esc(s.action)},\n    emotion: ${esc(s.emotion)},\n    medium: ${esc(s.medium)}, composition: ${esc(s.composition)}, camera: ${esc(s.camera)},\n    motionEvents: [${s.motionEvents.map(esc).join(", ")}],\n    transitionIn: ${esc(s.transitionIn)}, transitionOut: ${esc(s.transitionOut)},\n  }),`;
      });
    const ts = `import type { SceneSpec } from "../../../lib/director";\n\n/**\n * SPESIFIKASI VISUAL — ${m.title} (direction premium generik).\n * Diturunkan dari manifest-visual.json (director per bab) saat pelengkapan folder\n * 22 Des 2026; renderer aktifnya src/remotion/premium/scenes.tsx.\n */\nconst base = (s: SceneSpec): SceneSpec => s;\n\nexport const SPECS: Record<string, SceneSpec> = {\n${entries.join("\n")}\n};\n`;
    writeFileSync(join(dir, "spec-visual.ts"), ts, "utf8");
    console.log(`spec-visual.ts dibuat: ${slug}`);
  }
  if (existsSync(join(dir, "spec-visual.ts"))) specIndex.push(slug);
}

// ---- indeks premium-specs.ts ----
const lines = specIndex.map((slug, i) => `import { SPECS as SPECS_${i} } from "./kriminal/${slug}/spec-visual";`);
const body = specIndex.map((slug, i) => `  ${JSON.stringify(slug)}: SPECS_${i},`).join("\n");
writeFileSync(join(root, "src/content/premium-specs.ts"),
  `/** Indeks SPECS konten generik — digenerate scripts/complete-content-folders.mjs. Jangan edit manual. */\n${lines.join("\n")}\n\nexport const PREMIUM_SPECS = {\n${body}\n};\n`, "utf8");
console.log(`premium-specs.ts: ${specIndex.length} slug terindeks`);
